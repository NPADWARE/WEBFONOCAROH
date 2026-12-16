export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { items } = body

  if (!items?.length) {
    throw createError({ statusCode: 400, message: 'No items provided' })
  }

  const app = getAdminApp()

  if (!app) {
    throw createError({ statusCode: 500, message: 'Firebase admin not available' })
  }

  const db = getAdminFirestore()

  const errors: string[] = []
  const validatedItems: {
    productId: string
    name: string
    price: number
    stock: number
    quantity: number
    imageUrl: string
  }[] = []

  for (const item of items) {
    const { productId, quantity } = item

    if (!productId || !quantity || quantity < 1) {
      errors.push(`Item inválido: producto ${productId || 'desconocido'}`)
      continue
    }

    const productDoc = await db.collection('products').doc(productId).get()

    if (!productDoc.exists) {
      errors.push(`Producto "${productId}" no encontrado`)
      continue
    }

    const product = productDoc.data()!

    if (product.active === false) {
      errors.push(`"${product.name}" ya no está disponible`)
      continue
    }

    if (typeof product.price !== 'number' || product.price <= 0) {
      errors.push(`"${product.name}" no tiene un precio válido`)
      continue
    }

    const stock = typeof product.stock === 'number' ? product.stock : 0
    const reserved = typeof product.stockReserved === 'number' ? product.stockReserved : 0
    const available = stock - reserved
    if (available < quantity) {
      if (available <= 0) {
        errors.push(`"${product.name}" está agotado`)
      } else {
        errors.push(`"${product.name}" solo tiene ${available} unidad(es) disponible(s)`)
      }
      continue
    }

    validatedItems.push({
      productId,
      name: product.name,
      price: product.price,
      stock: available,
      quantity,
      imageUrl: product.imageUrl || product.image || ''
    })
  }

  if (errors.length > 0) {
    return {
      valid: false,
      errors,
      items: validatedItems
    }
  }

  const subtotal = validatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return {
    valid: true,
    items: validatedItems,
    totals: {
      subtotal,
      total: subtotal
    }
  }
})
