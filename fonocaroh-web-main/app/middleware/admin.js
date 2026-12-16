import { doc, getDoc } from 'firebase/firestore'

export default defineNuxtRouteMiddleware(async (to) => {
  // No aplicar en la página de login
  if (to.path === '/admin/login') return

  // Firebase Auth es client-only, no verificar en SSR
  if (import.meta.server) return

  const { auth, db, isAvailable } = useFirebase()
  if (!isAvailable) return navigateTo('/admin/login')

  // Esperar a que Firebase resuelva el estado de auth
  const user = await new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe()
      resolve(user)
    })
  })

  if (!user) return navigateTo('/admin/login')

  // Verify user is admin by checking admins collection
  try {
    const adminDoc = await getDoc(doc(db, 'admins', user.uid))
    if (!adminDoc.exists()) {
      return navigateTo('/admin/login')
    }
  } catch (err) {
    console.error('Error checking admin status:', err)
    return navigateTo('/admin/login')
  }
})
