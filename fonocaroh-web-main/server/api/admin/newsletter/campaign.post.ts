export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { subject, content, productIds } = body || {}

  if (!subject || !content) {
    throw createError({ statusCode: 400, statusMessage: 'Se requiere subject y content' })
  }

  // Optionally fetch products if IDs provided
  let products: any[] = []
  if (productIds && productIds.length > 0) {
    const app = await getAdminApp()
    if (app) {
      const db = await getAdminFirestore()
      for (const id of productIds) {
        const doc = await db.collection('products').doc(id).get()
        if (doc.exists) {
          const data = doc.data()!
          products.push({
            name: data.name,
            description: data.description || '',
            price: data.price,
            imageUrl: data.imageUrl,
            slug: data.slug
          })
        }
      }
    }
  }

  const html = buildCampaignEmailHtml(subject, content, products.length > 0 ? products : undefined)

  const totalSent = await sendBatchToAudience(
    subject,
    (email: string) => html.replace('{{email}}', encodeURIComponent(email))
  )

  return { success: true, emailsSent: totalSent }
})
