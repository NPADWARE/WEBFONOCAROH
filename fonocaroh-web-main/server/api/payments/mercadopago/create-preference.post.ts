export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)

  if (!config.mpAccessToken) {
    throw createError({ statusCode: 500, message: 'MercadoPago access token not configured' })
  }

  const { orderId, orderNumber, items, customer, total } = body

  if (!orderId || !items?.length || !total) {
    throw createError({ statusCode: 400, message: 'Missing required fields: orderId, items, total' })
  }

  // Verify order exists in Firestore and matches the provided data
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

  // Use server-side order data (not client-provided) for the preference
  const serverItems = orderData.items || []
  const serverTotal = orderData.totals?.total || 0

  if (serverTotal <= 0 || serverItems.length === 0) {
    throw createError({ statusCode: 400, message: 'Orden sin items validos' })
  }

  const { MercadoPagoConfig, Preference } = getMercadoPago()
  const client = new MercadoPagoConfig({ accessToken: config.mpAccessToken as string })
  const preference = new Preference(client)

  const baseUrl = config.public.baseUrl || 'https://fonocaroh.com'
  const isLocalhost = baseUrl.includes('localhost') || baseUrl.includes('127.0.0.1')

  const preferenceData: Record<string, any> = {
    items: serverItems.map((item: any) => ({
      id: item.productId,
      title: item.name,
      quantity: item.quantity,
      unit_price: item.price,
      currency_id: 'CLP'
    })),
    payer: {
      name: orderData.customer?.name || '',
      email: orderData.customer?.email || ''
    },
    external_reference: orderId,
    statement_descriptor: 'FONOCAROH',
    metadata: {
      order_id: orderId,
      order_number: orderData.orderNumber
    }
  }

  // MercadoPago requires valid public URLs for back_urls and auto_return
  if (!isLocalhost) {
    preferenceData.back_urls = {
      success: `${baseUrl}/pago/exitoso?order_id=${orderId}`,
      failure: `${baseUrl}/pago/fallido?order_id=${orderId}`,
      pending: `${baseUrl}/pago/exitoso?order_id=${orderId}&status=pending`
    }
    preferenceData.auto_return = 'approved'
    preferenceData.notification_url = `${baseUrl}/api/payments/mercadopago/webhook`
  }

  try {
    const result = await preference.create({ body: preferenceData })

    return {
      preferenceId: result.id,
      initPoint: result.init_point,
      sandboxInitPoint: result.sandbox_init_point
    }
  } catch (err: any) {
    console.error('MercadoPago error:', err)
    throw createError({ statusCode: 500, message: 'Error creating MercadoPago preference' })
  }
})
