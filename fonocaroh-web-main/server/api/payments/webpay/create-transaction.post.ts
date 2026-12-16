export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)

  const { orderId } = body

  if (!orderId) {
    throw createError({ statusCode: 400, message: 'Missing required field: orderId' })
  }

  // Read order from Firestore (server-side truth)
  const app = getAdminApp()
  if (!app) {
    throw createError({ statusCode: 500, message: 'Firebase admin not available' })
  }

  const db = getAdminFirestore()
  const orderDoc = await db.collection('orders').doc(orderId).get()

  if (!orderDoc.exists) {
    throw createError({ statusCode: 400, message: 'Orden no encontrada' })
  }

  const orderData = orderDoc.data()!

  if (orderData.status !== 'pendiente') {
    throw createError({ statusCode: 400, message: 'Esta orden ya fue procesada' })
  }

  const serverTotal = orderData.totals?.total || 0
  if (serverTotal <= 0) {
    throw createError({ statusCode: 400, message: 'Orden sin total valido' })
  }

  const commerceCode = config.webpayCommerceCode
  const apiKey = config.webpayApiKey
  const environment = config.webpayEnvironment || 'integration'

  if (!commerceCode || !apiKey) {
    throw createError({ statusCode: 500, message: 'Webpay credentials not configured' })
  }

  try {
    const { WebpayPlus, Environment, Options } = await import('transbank-sdk')

    const env = environment === 'production' ? Environment.Production : Environment.Integration
    const tx = new WebpayPlus.Transaction(new Options(commerceCode as string, apiKey as string, env))

    const baseUrl = config.public.baseUrl || 'https://fonocaroh.com'
    const buyOrder = orderData.orderNumber || orderId
    const sessionId = `session-${orderId}`
    const returnUrl = `${baseUrl}/api/payments/webpay/confirm`

    const response = await tx.create(buyOrder, sessionId, Math.round(serverTotal), returnUrl)

    return {
      token: response.token,
      url: response.url
    }
  } catch (err: any) {
    console.error('Webpay error:', err)
    throw createError({ statusCode: 500, message: 'Error creating Webpay transaction' })
  }
})
