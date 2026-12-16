import type { ProductData } from './useProducts'

export interface CartItem {
  productId: string
  quantity: number
}

const STORAGE_KEY = 'fonocaroh_cart'

// Singleton state
const items = ref<CartItem[]>([])
const initialized = ref(false)

export const useCart = () => {
  const { getProductById } = useProducts()

  // Load from localStorage (SSR-safe)
  const initCart = () => {
    if (initialized.value) return
    if (import.meta.server) return
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        items.value = JSON.parse(saved)
      }
    } catch {}
    initialized.value = true
  }

  const saveCart = () => {
    if (import.meta.server) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    } catch {}
  }

  const addToCart = (productId: string, quantity = 1) => {
    const existing = items.value.find(i => i.productId === productId)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ productId, quantity })
    }
    saveCart()
  }

  const removeFromCart = (productId: string) => {
    items.value = items.value.filter(i => i.productId !== productId)
    saveCart()
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    const existing = items.value.find(i => i.productId === productId)
    if (existing) {
      existing.quantity = quantity
      saveCart()
    }
  }

  const clearCart = () => {
    items.value = []
    saveCart()
  }

  const isInCart = (productId: string): boolean => {
    return items.value.some(i => i.productId === productId)
  }

  const itemCount = computed(() => {
    return items.value.reduce((sum, i) => sum + i.quantity, 0)
  })

  const getCartItemsWithDetails = async (): Promise<(CartItem & { product: ProductData })[]> => {
    const results: (CartItem & { product: ProductData })[] = []
    for (const item of items.value) {
      const product = await getProductById(item.productId)
      if (product) {
        results.push({ ...item, product })
      }
    }
    return results
  }

  const cartTotal = ref(0)

  const refreshCartTotal = async () => {
    const detailed = await getCartItemsWithDetails()
    cartTotal.value = detailed.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }

  // Init on first use
  initCart()

  return {
    items,
    itemCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItemsWithDetails,
    refreshCartTotal
  }
}
