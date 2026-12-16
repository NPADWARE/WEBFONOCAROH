import {
  collection,
  query,
  orderBy,
  where,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp
} from 'firebase/firestore'

export interface ProductData {
  id?: string
  slug: string
  name: string
  description: string
  longDescription: string
  price: number
  originalPrice: number
  currency: 'CLP'
  category: string
  stock: number
  weight?: number
  dimensions?: string
  images: string[]
  imageUrl: string
  imageStoragePath: string
  features: string[]
  badge?: string
  badgeColor?: string
  featured: boolean
  active: boolean
  sortOrder: number
  seo?: {
    metaTitle: string
    metaDescription: string
  }
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export const useProducts = () => {
  const { db, isAvailable } = useFirebase()
  const { uploadImage } = useImageUpload()

  const products = ref<ProductData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const COLLECTION = 'products'

  const loadProducts = async (filters?: { active?: boolean; category?: string }) => {
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      const q = query(collection(db, COLLECTION), orderBy('sortOrder', 'asc'))
      const snapshot = await getDocs(q)

      let results = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as ProductData[]

      if (filters?.active !== undefined) {
        results = results.filter(p => p.active === filters.active)
      }
      if (filters?.category) {
        results = results.filter(p => p.category === filters.category)
      }

      products.value = results
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading products:', err)
    } finally {
      loading.value = false
    }
  }

  const getProductBySlug = async (slug: string): Promise<ProductData | null> => {
    if (!isAvailable || import.meta.server) return null
    try {
      const q = query(
        collection(db, COLLECTION),
        where('slug', '==', slug)
      )
      const snapshot = await getDocs(q)
      if (snapshot.empty) return null
      const d = snapshot.docs[0]!
      return { id: d.id, ...d.data() } as ProductData
    } catch (err: any) {
      console.error('Error getting product by slug:', err)
      return null
    }
  }

  const getProductById = async (productId: string): Promise<ProductData | null> => {
    if (!isAvailable || import.meta.server) return null
    try {
      const docSnap = await getDoc(doc(db, COLLECTION, productId))
      if (!docSnap.exists()) return null
      return { id: docSnap.id, ...docSnap.data() } as ProductData
    } catch (err: any) {
      console.error('Error getting product by id:', err)
      return null
    }
  }

  const createProduct = async (data: Omit<ProductData, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = Timestamp.now()
    const productData = {
      ...data,
      createdAt: now,
      updatedAt: now
    }
    const docRef = await addDoc(collection(db, COLLECTION), productData)
    return docRef.id
  }

  const updateProduct = async (id: string, data: Partial<ProductData>) => {
    const updateData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    delete updateData.id
    await updateDoc(doc(db, COLLECTION, id), updateData)
  }

  const deleteProduct = async (id: string) => {
    await deleteDoc(doc(db, COLLECTION, id))
  }

  const uploadProductImage = async (file: File, productId: string) => {
    return await uploadImage(file, `products/${productId}`)
  }

  const activeProducts = computed(() => {
    return products.value.filter(p => p.active && (p.stock ?? 0) > 0)
  })

  const productsByCategory = computed(() => {
    const sorted = [...products.value].sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
    const grouped: Record<string, ProductData[]> = {}
    for (const product of sorted) {
      const cat = product.category || 'general'
      if (!grouped[cat]) grouped[cat] = []
      grouped[cat].push(product)
    }
    return grouped
  })

  const featuredProducts = computed(() => {
    return products.value.filter(p => p.featured && p.active)
  })

  const formatProductPrice = (product: ProductData): string => {
    if (!product.price) return 'Consultar precio'
    const formatted = new Intl.NumberFormat('es-CL', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(product.price)
    return `$${formatted} ${product.currency || 'CLP'}`
  }

  return {
    products,
    loading,
    error,
    loadProducts,
    getProductBySlug,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    uploadProductImage,
    activeProducts,
    productsByCategory,
    featuredProducts,
    formatProductPrice
  }
}
