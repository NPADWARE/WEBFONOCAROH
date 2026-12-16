<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-block mb-6">
          <img src="/img/logos/fonocaroh.jpg" alt="FONOCAROH" class="h-16 w-auto mx-auto rounded-xl shadow-md" />
        </NuxtLink>
        <h1 class="text-3xl font-bold text-gray-900">Recuperar Contrasena</h1>
        <p class="text-gray-600 mt-2">Te enviaremos un enlace para restablecer tu contrasena</p>
      </div>

      <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <div v-if="sent" class="text-center space-y-4">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <h2 class="text-xl font-bold text-gray-900">Email enviado</h2>
          <p class="text-gray-600 text-sm">
            Si existe una cuenta con el email <strong>{{ email }}</strong>, recibiras un enlace para restablecer tu contrasena.
          </p>
          <p class="text-gray-500 text-xs">Revisa tambien tu carpeta de spam.</p>
          <NuxtLink
            to="/auth/login"
            class="inline-block mt-4 text-purple-600 hover:text-purple-800 font-semibold text-sm"
          >
            Volver a Iniciar Sesion
          </NuxtLink>
        </div>

        <form v-else @submit.prevent="handleReset" class="space-y-5">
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

          <div v-if="errorMsg" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
            {{ errorMsg }}
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="loading">Enviando...</span>
            <span v-else>Enviar enlace de recuperacion</span>
          </button>
        </form>

        <div v-if="!sent" class="mt-6 text-center">
          <NuxtLink
            to="/auth/login"
            class="text-sm text-purple-600 hover:text-purple-800 font-medium"
          >
            Volver a Iniciar Sesion
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { resetPassword } = useAuth()

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Recuperar Contrasena | FONOCAROH',
  robots: 'noindex, nofollow'
})

const email = ref('')
const errorMsg = ref('')
const loading = ref(false)
const sent = ref(false)

const handleReset = async () => {
  errorMsg.value = ''
  loading.value = true
  try {
    await resetPassword(email.value)
    sent.value = true
  } catch (err) {
    const code = err?.code || ''
    if (code === 'auth/user-not-found') {
      // Don't reveal if email exists — show success anyway
      sent.value = true
    } else if (code === 'auth/invalid-email') {
      errorMsg.value = 'El email ingresado no es valido.'
    } else if (code === 'auth/too-many-requests') {
      errorMsg.value = 'Demasiados intentos. Intenta mas tarde.'
    } else {
      errorMsg.value = 'Error al enviar el email. Intenta nuevamente.'
    }
  } finally {
    loading.value = false
  }
}
</script>
