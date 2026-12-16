export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return

  const { auth, isAvailable } = useFirebase()
  if (!isAvailable) return navigateTo(`/auth/login?redirect=${encodeURIComponent(to.fullPath)}`)

  const user = await new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe()
      resolve(user)
    })
  })

  if (!user) {
    return navigateTo(`/auth/login?redirect=${encodeURIComponent(to.fullPath)}`)
  }
})
