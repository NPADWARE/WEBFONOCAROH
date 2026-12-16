export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const orderId = query.order_id as string

  if (!orderId) {
    throw createError({ statusCode: 400, message: 'order_id is required' })
  }

  const app = getAdminApp()
  if (!app) {
    throw createError({ statusCode: 500, message: 'Firebase admin not available' })
  }

  const db = getAdminFirestore()
  const orderDoc = await db.collection('orders').doc(orderId).get()

  if (!orderDoc.exists) {
    throw createError({ statusCode: 404, message: 'Order not found' })
  }

  const data = orderDoc.data()!

  // Return only safe fields (no internal data)
  return {
    id: orderDoc.id,
    orderNumber: data.orderNumber,
    status: data.status,
    paymentStatus: data.paymentStatus || null,
    customer: {
      name: data.customer?.name || '',
      email: data.customer?.email || ''
    },
    items: (data.items || []).map((item: any) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price
    })),
    totals: data.totals || {},
    paymentMethod: data.paymentMethod
  }
})
