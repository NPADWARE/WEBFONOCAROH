<template>
  <div class="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white flex items-center justify-center px-6">
    <div class="max-w-lg w-full text-center">
      <!-- Error Code -->
      <div class="mb-8">
        <span class="text-8xl font-black bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          {{ error?.statusCode || '404' }}
        </span>
      </div>

      <!-- Error Message -->
      <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
        {{ errorTitle }}
      </h1>
      <p class="text-gray-600 mb-10 leading-relaxed">
        {{ errorDescription }}
      </p>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <NuxtLink
          to="/"
          class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          Ir al Inicio
        </NuxtLink>

        <NuxtLink
          to="/courses"
          class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg border-2 border-purple-200 hover:border-purple-400 transition-all duration-200"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
          </svg>
          Ver Cursos
        </NuxtLink>
      </div>

      <!-- Contact Link -->
      <p class="mt-10 text-sm text-gray-500">
        ¿Necesitas ayuda?
        <NuxtLink to="/contact" class="text-pink-600 hover:text-pink-700 font-medium underline">
          Contáctanos
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  error: Object
})

const errorTitle = computed(() => {
  if (props.error?.statusCode === 404) {
    return 'Página no encontrada'
  }
  if (props.error?.statusCode >= 500) {
    return 'Error del servidor'
  }
  return 'Algo salió mal'
})

const errorDescription = computed(() => {
  if (props.error?.statusCode === 404) {
    return 'La página que buscas no existe o fue movida. Explora nuestros cursos o vuelve al inicio.'
  }
  if (props.error?.statusCode >= 500) {
    return 'Estamos experimentando problemas técnicos. Por favor, intenta nuevamente en unos minutos.'
  }
  return props.error?.message || 'Ocurrió un error inesperado. Por favor, intenta nuevamente.'
})

useHead({
  title: `${props.error?.statusCode || 'Error'} - FONOCAROH`
})
</script>
