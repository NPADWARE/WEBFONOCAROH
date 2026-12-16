export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { items, customer, shipping, paymentMethod, userId } = body

  // Validate required fields
  if (!items?.length) {
    throw createError({ statusCode: 400, message: 'No items provided' })
  }
  if (!customer?.name || !customer?.email) {
    throw createError({ statusCode: 400, message: 'Customer name and email are required' })
  }
  if (!shipping?.address || !shipping?.city || !shipping?.region) {
    throw createError({ statusCode: 400, message: 'Shipping address, city and region are required' })
  }
  const ALLOWED_PAYMENT_METHODS = ['mercadopago', 'webpay']
  if (!paymentMethod || !ALLOWED_PAYMENT_METHODS.includes(paymentMethod)) {
    throw createError({ statusCode: 400, message: `Metodo de pago invalido. Permitidos: ${ALLOWED_PAYMENT_METHODS.join(', ')}` })
  }

  const app = getAdminApp()
  if (!app) {
    throw createError({ statusCode: 500, message: 'Firebase admin not available' })
  }

  const db = getAdminFirestore()
  const FV = getFieldValue()

  // Expire abandoned pending orders (older than 30 min) to free reserved stock
  try {
    const cutoff = new Date(Date.now() - 30 * 60 * 1000)
    const expiredOrders = await db.collection('orders')
      .where('status', '==', 'pendiente')
      .where('createdAt', '<=', cutoff)
      .limit(10)
      .get()

    for (const expiredDoc of expiredOrders.docs) {
      await db.runTransaction(async (tx: any) => {
        const fresh = await tx.get(expiredDoc.ref)
        if (!fresh.exists || fresh.data()!.status !== 'pendiente') return

        tx.update(expiredDoc.ref, {
          status: 'cancelado',
          paymentStatus: 'expired',
          updatedAt: FV.serverTimestamp()
        })

        for (const item of fresh.data()!.items || []) {
          const productRef = db.collection('products').doc(item.productId)
          const productDoc = await tx.get(productRef)
          if (productDoc.exists) {
            tx.update(productRef, {
              stockReserved: FV.increment(-item.quantity)
            })
          }
        }
      })
    }
  } catch (err) {
    console.error('Error expiring old pending orders:', err)
  }

  // Generate unique order number (6-digit random for ~900k combinations/day)
  const now = new Date()
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '')

  let finalOrderNumber = ''
  for (let attempt = 0; attempt < 3; attempt++) {
    const rand = Math.floor(100000 + Math.random() * 900000)
    const candidate = `FON-${dateStr}-${rand}`
    const existing = await db.collection('orders')
      .where('orderNumber', '==', candidate)
      .limit(1)
      .get()
    if (existing.empty) {
      finalOrderNumber = candidate
      break
    }
  }

  if (!finalOrderNumber) {
    throw createError({ statusCode: 500, message: 'Error generando numero de orden, intenta nuevamente' })
  }

  // Use a transaction to validate products, reserve stock, and create order atomically
  const result = await db.runTransaction(async (transaction: any) => {
    const validatedItems: {
      productId: string
      name: string
      price: number
      quantity: number
      imageUrl: string
    }[] = []

    const productRefs: { ref: any; quantity: number }[] = []

    // First: read all products (Firestore requires reads before writes in transactions)
    for (const item of items) {
      if (!item.productId || !item.quantity || item.quantity < 1) {
        throw createError({ statusCode: 400, message: `Item invalido: ${item.productId || 'desconocido'}` })
      }

      const productRef = db.collection('products').doc(item.productId)
      const productDoc = await transaction.get(productRef)

      if (!productDoc.exists) {
        throw createError({ statusCode: 400, message: `Producto "${item.productId}" no encontrado` })
      }

      const product = productDoc.data()!

      if (product.active === false) {
        throw createError({ statusCode: 400, message: `"${product.name}" ya no esta disponible` })
      }

      if (typeof product.price !== 'number' || product.price <= 0) {
        throw createError({ statusCode: 400, message: `"${product.name}" no tiene un precio valido` })
      }

      const stock = typeof product.stock === 'number' ? product.stock : 0
      const reserved = typeof product.stockReserved === 'number' ? product.stockReserved : 0
      const available = stock - reserved

      if (available < item.quantity) {
        if (available <= 0) {
          throw createError({ statusCode: 400, message: `"${product.name}" esta agotado` })
        }
        throw createError({ statusCode: 400, message: `"${product.name}" solo tiene ${available} unidad(es) disponible(s)` })
      }

      validatedItems.push({
        productId: item.productId,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        imageUrl: product.imageUrl || product.image || ''
      })

      productRefs.push({ ref: productRef, quantity: item.quantity })
    }

    const subtotal = validatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

    // Second: write - reserve stock on each product
    for (const { ref, quantity } of productRefs) {
      transaction.update(ref, {
        stockReserved: FV.increment(quantity)
      })
    }

    // Third: create the order document
    const orderRef = db.collection('orders').doc()
    const orderData = {
      orderNumber: finalOrderNumber,
      status: 'pendiente',
      customer: {
        name: String(customer.name).slice(0, 200),
        email: String(customer.email).slice(0, 200),
        phone: customer.phone ? String(customer.phone).slice(0, 50) : '',
        rut: customer.rut ? String(customer.rut).slice(0, 20) : ''
      },
      shipping: {
        address: String(shipping.address).slice(0, 500),
        city: String(shipping.city).slice(0, 100),
        region: String(shipping.region).slice(0, 100),
        comments: shipping.comments ? String(shipping.comments).slice(0, 500) : ''
      },
      items: validatedItems,
      totals: {
        subtotal,
        discount: 0,
        shipping: 0,
        total: subtotal
      },
      paymentMethod: String(paymentMethod),
      userId: userId ? String(userId) : null,
      createdAt: FV.serverTimestamp(),
      updatedAt: FV.serverTimestamp()
    }

    transaction.set(orderRef, orderData)

    return {
      id: orderRef.id,
      ...orderData
    }
  })

  return result
})
