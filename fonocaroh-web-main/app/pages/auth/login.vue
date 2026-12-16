<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-block mb-6">
          <img src="/img/logos/fonocaroh.jpg" alt="FONOCAROH" class="h-16 w-auto mx-auto rounded-xl shadow-md" />
        </NuxtLink>
        <h1 class="text-3xl font-bold text-gray-900">Iniciar Sesion</h1>
        <p class="text-gray-600 mt-2">Ingresa a tu cuenta FONOCAROH</p>
      </div>

      <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              v-model="email"
              type="email"
              required
              autocomplete="email"
              placeholder="tu@email.com"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Contrasena</label>
            <input
              v-model="password"
              type="password"
              required
              autocomplete="current-password"
              placeholder="Tu contrasena"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div v-if="errorMsg" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
            {{ errorMsg }}
          </div>

          <button
            type="submit"
            :disabled="authLoading"
            class="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="authLoading">Ingresando...</span>
            <span v-else>Iniciar Sesion</span>
          </button>
        </form>

        <div class="mt-6 text-center space-y-3">
          <NuxtLink
            to="/auth/recuperar-password"
            class="text-sm text-purple-600 hover:text-purple-800 font-medium"
          >
            Olvidaste tu contrasena?
          </NuxtLink>
          <p class="text-sm text-gray-600">
            No tienes cuenta?
            <NuxtLink
              :to="registerLink"
              class="text-purple-600 hover:text-purple-800 font-semibold"
            >
              Registrate aqui
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()
const { login, authLoading } = useAuth()

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Iniciar Sesion | FONOCAROH',
  robots: 'noindex, nofollow'
})

const email = ref('')
const password = ref('')
const errorMsg = ref('')

const redirectTo = computed(() => route.query.redirect || '/')
const registerLink = computed(() => {
  const base = '/auth/register'
  return route.query.redirect ? `${base}?redirect=${encodeURIComponent(route.query.redirect)}` : base
})

const firebaseErrorMap = {
  'auth/wrong-password': 'Contrasena incorrecta.',
  'auth/user-not-found': 'No existe una cuenta con este email.',
  'auth/invalid-email': 'El email ingresado no es valido.',
  'auth/too-many-requests': 'Demasiados intentos. Intenta mas tarde.',
  'auth/invalid-credential': 'Credenciales invalidas. Verifica tu email y contrasena.',
  'auth/user-disabled': 'Esta cuenta ha sido deshabilitada.'
}

const handleLogin = async () => {
  errorMsg.value = ''
  try {
    await login(email.value, password.value)
    router.push(redirectTo.value)
  } catch (err) {
    const code = err?.code || ''
    errorMsg.value = firebaseErrorMap[code] || 'Error al iniciar sesion. Intenta nuevamente.'
  }
}
</script>
