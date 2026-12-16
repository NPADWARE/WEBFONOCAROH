import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { orderId, status, type } = body || {}

  if (!orderId) {
    throw createError({ statusCode: 400, statusMessage: 'Se requiere orderId' })
  }

  const config = useRuntimeConfig()
  if (!config.resendApiKey) {
    throw createError({ statusCode: 500, statusMessage: 'Resend API key no configurada' })
  }

  const app = await getAdminApp()
  if (!app) {
    throw createError({ statusCode: 500, statusMessage: 'Firebase Admin no disponible' })
  }

  const db = await getAdminFirestore()

  const orderDoc = await db.collection('orders').doc(orderId).get()
  if (!orderDoc.exists) {
    throw createError({ statusCode: 404, statusMessage: 'Pedido no encontrado' })
  }

  const order = orderDoc.data()!
  const orderData = {
    orderNumber: order.orderNumber,
    customer: order.customer,
    shipping: order.shipping,
    items: order.items,
    totals: order.totals,
    paymentMethod: order.paymentMethod
  }

  const resend = new Resend(config.resendApiKey as string)
  let subject: string
  let html: string

  if (type === 'follow-up') {
    subject = `¿Como te fue con tu compra? - FONOCAROH`
    html = buildFollowUpEmailHtml(orderData)
  } else {
    const effectiveStatus = status || order.status
    subject = `Actualizacion de tu pedido #${order.orderNumber} - FONOCAROH`
    html = buildShippingUpdateEmailHtml(orderData, effectiveStatus)
  }

  await resend.emails.send({
    from: 'FONOCAROH <pedidos@fonocaroh.com>',
    to: order.customer.email,
    subject,
    html
  })

  return { success: true }
})
