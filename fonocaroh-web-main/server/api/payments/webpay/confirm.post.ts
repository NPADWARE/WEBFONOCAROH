export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)

  const tokenWs = body.token_ws
  const tbkToken = body.TBK_TOKEN
  const tbkOrderId = body.TBK_ORDEN_COMPRA
  const tbkSessionId = body.TBK_ID_SESION

  // User aborted the transaction
  if (tbkToken && !tokenWs) {
    // Restore reserved stock for the aborted order
    const orderId = tbkSessionId?.replace('session-', '')
    if (orderId) {
      await restoreReservedStock(orderId)
    }
    return sendRedirect(event, `/pago/fallido?reason=cancelled&order_id=${orderId || ''}`, 302)
  }

  // Timeout: both token_ws and TBK_TOKEN present
  if (tbkToken && tokenWs) {
    const orderId = tbkSessionId?.replace('session-', '')
    if (orderId) {
      await restoreReservedStock(orderId)
    }
    return sendRedirect(event, `/pago/fallido?reason=timeout&order_id=${orderId || ''}`, 302)
  }

  // No token at all
  if (!tokenWs) {
    return sendRedirect(event, '/pago/fallido?reason=cancelled', 302)
  }

  const commerceCode = config.webpayCommerceCode
  const apiKey = config.webpayApiKey
  const environment = config.webpayEnvironment || 'integration'

  try {
    const { WebpayPlus, Environment, Options } = await import('transbank-sdk')

    const env = environment === 'production' ? Environment.Production : Environment.Integration
    const tx = new WebpayPlus.Transaction(new Options(commerceCode as string, apiKey as string, env))

    const response = await tx.commit(tokenWs)

    const buyOrder = response.buy_order
    const approved = response.response_code === 0

    const app = getAdminApp()
    if (!app) {
      return sendRedirect(event, approved ? '/pago/exitoso' : '/pago/fallido?reason=error', 302)
    }

    const adminDb = getAdminFirestore()
    const FV = getFieldValue()

    // Find order by orderNumber (buyOrder)
    const ordersQuery = await adminDb.collection('orders')
      .where('orderNumber', '==', buyOrder)
      .limit(1)
      .get()

    if (approved) {
      if (!ordersQuery.empty) {
        const orderDoc = ordersQuery.docs[0]
        const orderData = orderDoc.data()

        await adminDb.runTransaction(async (transaction: any) => {
          // Re-read inside transaction
          const freshDoc = await transaction.get(orderDoc.ref)
          if (!freshDoc.exists || freshDoc.data()!.paymentStatus === 'approved') return

          transaction.update(orderDoc.ref, {
            status: 'pagado',
            paymentId: String(response.authorization_code),
            paymentStatus: 'approved',
            updatedAt: FV.serverTimestamp()
          })

          // Sale confirmed: permanently deduct from stock and release the reservation.
          for (const item of orderData.items || []) {
            const productRef = adminDb.collection('products').doc(item.productId)
            const productDoc = await transaction.get(productRef)
            if (productDoc.exists) {
              transaction.update(productRef, {
                stock: FV.increment(-item.quantity),
                stockReserved: FV.increment(-item.quantity)
              })
            }
          }
        })

        // Send confirmation emails (non-blocking)
        try {
          const emailData = {
            orderNumber: orderData.orderNumber,
            customer: orderData.customer,
            shipping: orderData.shipping,
            items: orderData.items,
            totals: orderData.totals,
            paymentMethod: orderData.paymentMethod
          }

          await Promise.allSettled([
            sendOrderConfirmation(emailData),
            sendOrderNotificationToAdmin(emailData)
          ])
        } catch (emailErr) {
          console.error('Error sending confirmation emails:', emailErr)
        }

        return sendRedirect(event, `/pago/exitoso?order_id=${orderDoc.id}`, 302)
      }

      return sendRedirect(event, '/pago/exitoso', 302)
    } else {
      // Payment rejected - restore reserved stock
      if (!ordersQuery.empty) {
        const orderDoc = ordersQuery.docs[0]
        await restoreReservedStock(orderDoc.id)
      }
      return sendRedirect(event, `/pago/fallido?reason=rejected&code=${response.response_code}`, 302)
    }
  } catch (err: any) {
    console.error('Webpay confirm error:', err)
    return sendRedirect(event, '/pago/fallido?reason=error', 302)
  }
})

async function restoreReservedStock(orderId: string) {
  try {
    const adminDb = getAdminFirestore()
    const FV = getFieldValue()
    const orderRef = adminDb.collection('orders').doc(orderId)

    await adminDb.runTransaction(async (transaction: any) => {
      const orderDoc = await transaction.get(orderRef)
      if (!orderDoc.exists) return

      const orderData = orderDoc.data()!
      if (orderData.status === 'cancelado') return // Already handled

      transaction.update(orderRef, {
        status: 'cancelado',
        paymentStatus: 'cancelled',
        updatedAt: FV.serverTimestamp()
      })

      for (const item of orderData.items || []) {
        const productRef = adminDb.collection('products').doc(item.productId)
        const productDoc = await transaction.get(productRef)
        if (productDoc.exists) {
          transaction.update(productRef, {
            stockReserved: FV.increment(-item.quantity)
          })
        }
      }
    })
  } catch (err) {
    console.error('Error restoring reserved stock:', err)
  }
}
