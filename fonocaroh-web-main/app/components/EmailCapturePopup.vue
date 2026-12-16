<template>
  <!-- Overlay del popup -->
  <Transition name="fade">
    <div
      v-if="isVisible && !isDismissed"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      @click.self="handleClose"
    >
      <!-- Popup Container -->
      <Transition name="scale">
        <div
          v-if="isVisible && !isDismissed"
          class="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        >

          <!-- Botón de cerrar elegante -->
          <button
            @click="handleClose"
            class="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 group"
            aria-label="Cerrar"
          >
            <svg class="w-4 h-4 text-gray-600 group-hover:text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <!-- Header compacto con gradiente sutil -->
          <div class="relative bg-gradient-to-br from-pink-500 via-purple-500 to-purple-600 px-6 pt-8 pb-6 text-white">
            <!-- Elemento decorativo sutil -->
            <div class="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>

            <div class="relative z-10">
              <!-- Icono más pequeño y elegante -->
              <div class="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl mb-3">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>

              <h2 class="text-xl font-bold mb-2">
                Únete a nuestra comunidad
              </h2>
              <p class="text-sm text-pink-100 leading-relaxed">
                Acceso anticipado a cursos, descuentos exclusivos y contenido premium
              </p>
            </div>
          </div>

          <!-- Mensaje de éxito -->
          <div v-if="successMessage" class="px-6 py-8 text-center">
            <div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <p class="text-lg font-semibold text-gray-800 mb-2">{{ successMessage }}</p>
            <p class="text-sm text-gray-500">Revisa tu bandeja de entrada</p>
          </div>

          <!-- Formulario compacto -->
          <div v-else class="px-6 pb-6">
            <form @submit.prevent="handleSubmit" class="space-y-4">

              <!-- Campo de nombre (opcional) -->
              <div>
                <div class="relative">
                  <input
                    id="name"
                    v-model="name"
                    type="text"
                    placeholder="Tu nombre (opcional)"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all outline-none text-gray-700 placeholder-gray-400"
                    :disabled="isSubmitting"
                  />
                </div>
              </div>

              <!-- Campo de email más compacto -->
              <div>
                <div class="relative">
                  <input
                    id="email"
                    v-model="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all outline-none text-gray-700 placeholder-gray-400"
                    :disabled="isSubmitting"
                  />
                </div>
                <p v-if="errorMessage" class="mt-2 text-xs text-red-600 flex items-center gap-1">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {{ errorMessage }}
                </p>
              </div>

              <!-- Beneficios más compactos y elegantes -->
              <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-3">
                <ul class="space-y-1.5 text-xs text-gray-600">
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-pink-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Acceso anticipado a cursos nuevos</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-pink-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Descuentos exclusivos</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-pink-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Contenido educativo gratuito</span>
                  </li>
                </ul>
              </div>

              <!-- Botones de acción más elegantes -->
              <div class="space-y-2">
                <button
                  type="submit"
                  :disabled="isSubmitting || !email"
                  class="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:from-pink-600 hover:to-purple-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <span v-if="!isSubmitting">Suscribirme</span>
                  <span v-else>Enviando...</span>
                  <svg v-if="!isSubmitting" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                  <svg v-else class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </button>

                <button
                  type="button"
                  @click="handleClose"
                  :disabled="isSubmitting"
                  class="w-full py-2.5 text-sm text-gray-500 hover:text-gray-700 font-medium transition-colors disabled:opacity-50"
                >
                  Ahora no
                </button>
              </div>

              <!-- Política de privacidad más sutil -->
              <p class="text-xs text-gray-400 text-center leading-relaxed">
                No spam. Cancela cuando quieras.
              </p>
            </form>
          </div>

        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Props
const props = defineProps({
  triggerAfterSeconds: {
    type: Number,
    default: 5
  }
})

// Estado
const isVisible = ref(false)
const isDismissed = ref(false)
const name = ref('')
const email = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const isSubmitting = ref(false)
let timeoutId = null

// Comprobar si ya se mostró el popup en esta sesión
const checkIfAlreadyShown = () => {
  return sessionStorage.getItem('emailPopupShown') === 'true'
}

// Marcar como mostrado
const markAsShown = () => {
  sessionStorage.setItem('emailPopupShown', 'true')
}

// Mostrar el popup
const showPopup = () => {
  if (!checkIfAlreadyShown() && !isDismissed.value) {
    isVisible.value = true
    markAsShown()
    // Bloquear scroll del body
    document.body.style.overflow = 'hidden'
  }
}

// Cerrar el popup
const handleClose = () => {
  isVisible.value = false
  isDismissed.value = true
  // Restaurar scroll del body
  document.body.style.overflow = ''
}

// Enviar formulario
const handleSubmit = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!email.value || !email.value.includes('@')) {
    errorMessage.value = 'Por favor ingresa un correo válido'
    return
  }

  isSubmitting.value = true

  try {
    const data = await $fetch('/api/newsletter/subscribe', {
      method: 'POST',
      body: {
        name: name.value.trim() || undefined,
        email: email.value.trim()
      }
    })

    // Mostrar mensaje de éxito inline
    const displayName = name.value.trim() || ''
    successMessage.value = displayName
      ? `¡Gracias, ${displayName}! Pronto recibirás noticias nuestras.`
      : '¡Gracias por suscribirte! Pronto recibirás noticias nuestras.'

    // Cerrar popup después de mostrar el mensaje
    setTimeout(() => {
      handleClose()
    }, 3000)

  } catch (error) {
    errorMessage.value = 'Ocurrió un error. Por favor intenta nuevamente.'
    console.error('Error al enviar suscripción:', error)
  } finally {
    isSubmitting.value = false
  }
}

// Lifecycle hooks
onMounted(() => {
  console.log('[EmailPopup] Componente montado')

  // Si ya se mostró en esta sesión, no hacer nada
  if (checkIfAlreadyShown()) {
    console.log('[EmailPopup] Ya se mostró en esta sesión, no se mostrará de nuevo')
    return
  }

  console.log(`[EmailPopup] Configurando timer de ${props.triggerAfterSeconds} segundos`)

  // Timer para mostrar después de X segundos
  timeoutId = setTimeout(() => {
    console.log('[EmailPopup] Timer completado, mostrando popup')
    showPopup()
  }, props.triggerAfterSeconds * 1000)
})

onUnmounted(() => {
  // Limpiar timer
  if (timeoutId) {
    clearTimeout(timeoutId)
  }

  // Restaurar scroll
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* Transiciones suaves y elegantes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.scale-leave-active {
  transition: all 0.2s ease-out;
}

.scale-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

.scale-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
