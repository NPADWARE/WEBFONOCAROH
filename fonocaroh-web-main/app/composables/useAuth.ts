import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  type User
} from 'firebase/auth'
import type { UserProfile } from './useUserProfile'

// Module-level singleton state
const currentUser = ref<User | null>(null)
const userProfile = ref<UserProfile | null>(null)
const authReady = ref(false)
const authLoading = ref(false)

let _initPromise: Promise<void> | null = null

export const useAuth = () => {
  const { auth, isAvailable } = useFirebase()
  const { getProfile, createProfile } = useUserProfile()

  const isAuthenticated = computed(() => !!currentUser.value)

  const initAuth = (): Promise<void> => {
    if (_initPromise) return _initPromise
    if (!isAvailable || import.meta.server) {
      authReady.value = true
      return Promise.resolve()
    }

    _initPromise = new Promise<void>((resolve) => {
      onAuthStateChanged(auth, async (user) => {
        currentUser.value = user
        if (user) {
          userProfile.value = await getProfile(user.uid)
        } else {
          userProfile.value = null
        }
        authReady.value = true
        resolve()
      })
    })

    return _initPromise
  }

  const register = async (email: string, password: string, name: string, phone: string) => {
    if (!isAvailable) throw new Error('Firebase no disponible')
    authLoading.value = true
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password)
      await createProfile(credential.user.uid, { name, email, phone })
      userProfile.value = await getProfile(credential.user.uid)
      return credential.user
    } finally {
      authLoading.value = false
    }
  }

  const login = async (email: string, password: string) => {
    if (!isAvailable) throw new Error('Firebase no disponible')
    authLoading.value = true
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password)
      userProfile.value = await getProfile(credential.user.uid)
      return credential.user
    } finally {
      authLoading.value = false
    }
  }

  const logout = async () => {
    if (!isAvailable) return
    authLoading.value = true
    try {
      await signOut(auth)
      currentUser.value = null
      userProfile.value = null
    } finally {
      authLoading.value = false
    }
  }

  const resetPassword = async (email: string) => {
    if (!isAvailable) throw new Error('Firebase no disponible')
    await sendPasswordResetEmail(auth, email)
  }

  return {
    currentUser,
    userProfile,
    authReady,
    authLoading,
    isAuthenticated,
    initAuth,
    register,
    login,
    logout,
    resetPassword
  }
}
