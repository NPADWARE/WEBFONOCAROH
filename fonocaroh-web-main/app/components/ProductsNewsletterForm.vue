<template>
  <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 md:p-10">
    <div class="max-w-2xl mx-auto text-center">
      <!-- Success state -->
      <div v-if="success" class="py-4">
        <div class="inline-flex items-center justify-center w-14 h-14 bg-green-100 rounded-full mb-4">
          <svg class="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <p class="text-lg font-semibold text-gray-800">{{ successMessage }}</p>
        <p class="text-sm text-gray-500 mt-1">Te notificaremos cuando haya productos nuevos</p>
      </div>

      <!-- Form -->
      <template v-else>
        <h3 class="text-2xl font-bold text-gray-900 mb-2">Enterate de productos nuevos</h3>
        <p class="text-gray-600 mb-6">Recibe notificaciones cuando agreguemos nuevos productos a la tienda</p>

        <form @submit.prevent="handleSubmit" class="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            v-model="name"
            type="text"
            placeholder="Tu nombre (opcional)"
            class="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent flex-shrink-0 sm:w-40"
            :disabled="submitting"
          />
          <input
            v-model="email"
            type="email"
            required
            placeholder="tu@email.com"
            class="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent flex-1"
            :disabled="submitting"
          />
          <button
            type="submit"
            :disabled="submitting || !email"
            class="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <span v-if="submitting">Enviando...</span>
            <span v-else>Suscribirme</span>
          </button>
        </form>

        <p v-if="errorMsg" class="mt-3 text-sm text-red-600">{{ errorMsg }}</p>
        <p class="mt-3 text-xs text-gray-400">Sin spam. Cancela cuando quieras.</p>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const submitting = ref(false)
const success = ref(false)
const successMessage = ref('')
const errorMsg = ref('')

const handleSubmit = async () => {
  errorMsg.value = ''

  if (!email.value || !email.value.includes('@')) {
    errorMsg.value = 'Por favor ingresa un correo valido'
    return
  }

  submitting.value = true

  try {
    await $fetch('/api/newsletter/subscribe', {
      method: 'POST',
      body: {
        name: name.value.trim() || undefined,
        email: email.value.trim()
      }
    })

    const displayName = name.value.trim()
    successMessage.value = displayName
      ? `Gracias, ${displayName}! Te avisaremos de nuevos productos.`
      : 'Gracias por suscribirte! Te avisaremos de nuevos productos.'
    success.value = true
  } catch (err) {
    errorMsg.value = 'Ocurrio un error. Por favor intenta nuevamente.'
    console.error('Error subscribing:', err)
  } finally {
    submitting.value = false
  }
}
</script>
