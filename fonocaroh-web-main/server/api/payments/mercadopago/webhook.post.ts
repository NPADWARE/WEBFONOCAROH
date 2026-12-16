import { createHmac } from 'node:crypto'

function verifyWebhookSignature(
  xSignature: string | undefined,
  xRequestId: string | undefined,
  dataId: string,
  secret: string
): boolean {
  if (!xSignature || !xRequestId || !secret) return false

  // Parse x-signature header: "ts=...,v1=..."
  const parts: Record<string, string> = {}
  for (const part of xSignature.split(',')) {
    const [key, value] = part.split('=', 2)
    if (key && value) parts[key.trim()] = value.trim()
  }

  const ts = parts.ts
  const hash = parts.v1
  if (!ts || !hash) return false

  // Build the manifest string as MercadoPago specifies
  const manifest = `id:${dataId};request-id:${xRequestId};ts:${ts};`
  const expectedHash = createHmac('sha256', secret).update(manifest).digest('hex')

  return hash === expectedHash
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)

  if (!body?.type || !body?.data?.id) {
    return { received: true }
  }

  // Only process payment notifications
  if (body.type !== 'payment') {
    return { received: true }
  }

  // Verify webhook signature (mandatory)
  if (!config.mpWebhookSecret) {
    console.error('CRITICAL: MP webhook secret not configured - rejecting webhook for security')
    throw createError({ statusCode: 500, message: 'Webhook secret not configured' })
  }

  const xSignature = getHeader(event, 'x-signature')
  const xRequestId = getHeader(event, 'x-request-id')

  const isValid = verifyWebhookSignature(
    xSignature,
    xRequestId,
    String(body.data.id),
    config.mpWebhookSecret as string
  )
  if (!isValid) {
    console.error('Invalid webhook signature', { xSignature, xRequestId, dataId: body.data.id })
    throw createError({ statusCode: 401, message: 'Invalid webhook signature' })
  }

  try {
    const { MercadoPagoConfig, Payment } = getMercadoPago()
    const client = new MercadoPagoConfig({ accessToken: config.mpAccessToken as string })
    const paymentApi = new Payment(client)
    const payment = await paymentApi.get({ id: body.data.id })

    if (!payment || !payment.external_reference) {
      return { received: true }
    }

    const orderId = payment.external_reference
    const paymentStatus = payment.status // approved, rejected, pending, etc.

    // Update order in Firestore via firebase-admin
    const app = getAdminApp()
    if (!app) {
      console.error('Firebase admin not available for webhook processing')
      return { received: true, error: 'admin not available' }
    }

    const adminDb = getAdminFirestore()
    const FV = getFieldValue()

    const orderRef = adminDb.collection('orders').doc(orderId)

    if (paymentStatus === 'approved') {
      // Use a transaction to update order and release reserved stock
      await adminDb.runTransaction(async (transaction: any) => {
        const orderDoc = await transaction.get(orderRef)
        if (!orderDoc.exists) return

        const orderData = orderDoc.data()!

        // Skip if already processed (idempotency)
        if (orderData.paymentStatus === 'approved') return

        // Update order status
        transaction.update(orderRef, {
          status: 'pagado',
          paymentId: String(payment.id),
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
        const orderDoc = await orderRef.get()
        if (orderDoc.exists) {
          const orderData = orderDoc.data()!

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
        }
      } catch (emailErr) {
        console.error('Error sending confirmation emails:', emailErr)
      }
    } else {
      // For rejected payments, restore the reserved stock
      if (paymentStatus === 'rejected') {
        await adminDb.runTransaction(async (transaction: any) => {
          const orderDoc = await transaction.get(orderRef)
          if (!orderDoc.exists) return

          const orderData = orderDoc.data()!
          if (orderData.status === 'cancelado') return // Already handled

          transaction.update(orderRef, {
            paymentId: String(payment.id),
            paymentStatus,
            status: 'cancelado',
            updatedAt: FV.serverTimestamp()
          })

          // Release reserved stock (only decrement stockReserved, stock was never decremented)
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
      } else {
        // pending or other statuses
        await orderRef.update({
          paymentId: String(payment.id),
          paymentStatus,
          updatedAt: FV.serverTimestamp()
        })
      }
    }

    return { received: true, processed: true }
  } catch (err: any) {
    console.error('Webhook processing error:', err)
    throw createError({ statusCode: 500, message: 'Webhook processing failed' })
  }
})
