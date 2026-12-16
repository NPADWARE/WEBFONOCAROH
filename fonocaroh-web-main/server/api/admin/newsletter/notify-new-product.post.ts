export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { productId } = body || {}

  if (!productId) {
    throw createError({ statusCode: 400, statusMessage: 'Se requiere productId' })
  }

  const app = await getAdminApp()
  if (!app) {
    throw createError({ statusCode: 500, statusMessage: 'Firebase Admin no disponible' })
  }

  const db = await getAdminFirestore()

  const productDoc = await db.collection('products').doc(productId).get()
  if (!productDoc.exists) {
    throw createError({ statusCode: 404, statusMessage: 'Producto no encontrado' })
  }

  const product = productDoc.data()!
  const productData = {
    name: product.name,
    description: product.description || '',
    price: product.price,
    originalPrice: product.originalPrice,
    imageUrl: product.imageUrl,
    slug: product.slug
  }

  const html = buildNewProductEmailHtml(productData)
  const totalSent = await sendBatchToAudience(
    `Nuevo producto: ${product.name} - FONOCAROH`,
    (email: string) => html.replace('{{email}}', encodeURIComponent(email))
  )

  return { success: true, emailsSent: totalSent }
})
