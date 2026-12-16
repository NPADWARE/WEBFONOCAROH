<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-block mb-6">
          <img src="/img/logos/fonocaroh.jpg" alt="FONOCAROH" class="h-16 w-auto mx-auto rounded-xl shadow-md" />
        </NuxtLink>
        <h1 class="text-3xl font-bold text-gray-900">Crear Cuenta</h1>
        <p class="text-gray-600 mt-2">Registrate para comprar en FONOCAROH</p>
      </div>

      <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <form @submit.prevent="handleRegister" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo *</label>
            <input
              v-model="name"
              type="text"
              required
              autocomplete="name"
              placeholder="Ej: Maria Gonzalez"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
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
            <label class="block text-sm font-semibold text-gray-700 mb-2">Telefono</label>
            <input
              v-model="phone"
              type="tel"
              autocomplete="tel"
              placeholder="+56 9 1234 5678"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Contrasena *</label>
            <input
              v-model="password"
              type="password"
              required
              autocomplete="new-password"
              placeholder="Minimo 6 caracteres"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Confirmar Contrasena *</label>
            <input
              v-model="confirmPassword"
              type="password"
              required
              autocomplete="new-password"
              placeholder="Repite tu contrasena"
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
            <span v-if="authLoading">Creando cuenta...</span>
            <span v-else>Crear Cuenta</span>
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            Ya tienes cuenta?
            <NuxtLink
              :to="loginLink"
              class="text-purple-600 hover:text-purple-800 font-semibold"
            >
              Inicia sesion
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
const { register, authLoading } = useAuth()

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Crear Cuenta | FONOCAROH',
  robots: 'noindex, nofollow'
})

const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMsg = ref('')

const redirectTo = computed(() => route.query.redirect || '/cuenta/perfil')
const loginLink = computed(() => {
  const base = '/auth/login'
  return route.query.redirect ? `${base}?redirect=${encodeURIComponent(route.query.redirect)}` : base
})

const firebaseErrorMap = {
  'auth/email-already-in-use': 'Ya existe una cuenta con este email.',
  'auth/invalid-email': 'El email ingresado no es valido.',
  'auth/weak-password': 'La contrasena debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Intenta mas tarde.'
}

const handleRegister = async () => {
  errorMsg.value = ''

  if (password.value.length < 6) {
    errorMsg.value = 'La contrasena debe tener al menos 6 caracteres.'
    return
  }
  if (password.value !== confirmPassword.value) {
    errorMsg.value = 'Las contrasenas no coinciden.'
    return
  }

  try {
    await register(email.value, password.value, name.value, phone.value)
    router.push(redirectTo.value)
  } catch (err) {
    const code = err?.code || ''
    errorMsg.value = firebaseErrorMap[code] || 'Error al crear la cuenta. Intenta nuevamente.'
  }
}
</script>
