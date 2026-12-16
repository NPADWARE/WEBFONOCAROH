import {
  collection,
  query,
  orderBy,
  where,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  doc,
  Timestamp
} from 'firebase/firestore'

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
}

export interface OrderData {
  id?: string
  orderNumber: string
  status: 'pendiente' | 'pagado' | 'procesando' | 'enviado' | 'entregado' | 'cancelado'
  customer: {
    name: string
    email: string
    phone?: string
    rut?: string
  }
  shipping: {
    address: string
    city: string
    region: string
    comments?: string
  }
  items: OrderItem[]
  totals: {
    subtotal: number
    discount: number
    shipping: number
    total: number
  }
  paymentMethod: string
  paymentId?: string
  paymentStatus?: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

const generateOrderNumber = (): string => {
  const now = new Date()
  const date = now.toISOString().slice(0, 10).replace(/-/g, '')
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `FON-${date}-${rand}`
}

export const useOrders = () => {
  const { db, isAvailable } = useFirebase()

  const orders = ref<OrderData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const COLLECTION = 'orders'

  const createOrder = async (data: Omit<OrderData, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Promise<OrderData> => {
    const now = Timestamp.now()
    const orderData = {
      ...data,
      orderNumber: generateOrderNumber(),
      createdAt: now,
      updatedAt: now
    }
    const docRef = await addDoc(collection(db, COLLECTION), orderData)
    return { id: docRef.id, ...orderData }
  }

  const getOrderById = async (orderId: string): Promise<OrderData | null> => {
    if (!isAvailable || import.meta.server) return null
    try {
      const docSnap = await getDoc(doc(db, COLLECTION, orderId))
      if (!docSnap.exists()) return null
      return { id: docSnap.id, ...docSnap.data() } as OrderData
    } catch (err: any) {
      console.error('Error getting order:', err)
      return null
    }
  }

  const getOrderByNumber = async (orderNumber: string): Promise<OrderData | null> => {
    if (!isAvailable || import.meta.server) return null
    try {
      const q = query(
        collection(db, COLLECTION),
        where('orderNumber', '==', orderNumber)
      )
      const snapshot = await getDocs(q)
      if (snapshot.empty) return null
      const d = snapshot.docs[0]!
      return { id: d.id, ...d.data() } as OrderData
    } catch (err: any) {
      console.error('Error getting order by number:', err)
      return null
    }
  }

  const loadOrders = async (filters?: { status?: string }) => {
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)

      let results = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as OrderData[]

      if (filters?.status) {
        results = results.filter(o => o.status === filters.status)
      }

      orders.value = results
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading orders:', err)
    } finally {
      loading.value = false
    }
  }

  const loadOrdersByUser = async (userId: string) => {
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      const q = query(
        collection(db, COLLECTION),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      )
      const snapshot = await getDocs(q)
      orders.value = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as OrderData[]
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading user orders:', err)
    } finally {
      loading.value = false
    }
  }

  const updateOrderStatus = async (id: string, status: OrderData['status']) => {
    await updateDoc(doc(db, COLLECTION, id), {
      status,
      updatedAt: Timestamp.now()
    })
  }

  return {
    orders,
    loading,
    error,
    createOrder,
    getOrderById,
    getOrderByNumber,
    loadOrders,
    loadOrdersByUser,
    updateOrderStatus
  }
}
