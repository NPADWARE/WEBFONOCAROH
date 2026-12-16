import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  Timestamp
} from 'firebase/firestore'

export interface UserProfile {
  uid: string
  name: string
  email: string
  phone: string
  rut: string
  shippingAddress: {
    address: string
    city: string
    region: string
    comments: string
  }
  createdAt: Timestamp
  updatedAt: Timestamp
}

const COLLECTION = 'users'

export const useUserProfile = () => {
  const { db, isAvailable } = useFirebase()

  const getProfile = async (uid: string): Promise<UserProfile | null> => {
    if (!isAvailable || import.meta.server) return null
    try {
      const docSnap = await getDoc(doc(db, COLLECTION, uid))
      if (!docSnap.exists()) return null
      return { uid: docSnap.id, ...docSnap.data() } as UserProfile
    } catch (err) {
      console.error('Error getting user profile:', err)
      return null
    }
  }

  const createProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
    if (!isAvailable) return
    const now = Timestamp.now()
    await setDoc(doc(db, COLLECTION, uid), {
      uid,
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      rut: '',
      shippingAddress: {
        address: '',
        city: '',
        region: '',
        comments: ''
      },
      createdAt: now,
      updatedAt: now
    })
  }

  const updateProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
    if (!isAvailable) return
    await updateDoc(doc(db, COLLECTION, uid), {
      ...data,
      updatedAt: Timestamp.now()
    })
  }

  return {
    getProfile,
    createProfile,
    updateProfile
  }
}
