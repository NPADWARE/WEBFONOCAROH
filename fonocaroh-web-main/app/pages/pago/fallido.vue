<template>
  <div class="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-white flex items-center justify-center">
    <div class="container mx-auto px-6 py-12">
      <div class="max-w-2xl mx-auto text-center">
        
        <!-- Icono de error -->
        <div class="mb-8">
          <div class="w-32 h-32 mx-auto bg-gradient-to-r from-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
            <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </div>
        </div>
        
        <!-- Mensaje principal -->
        <h1 class="text-4xl md:text-5xl font-black text-red-600 mb-4">
          Pago No Procesado 😞
        </h1>
        
        <p class="text-xl text-red-700 mb-8">
          Hubo un problema al procesar tu pago
        </p>
        
        <!-- Información del error -->
        <div class="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-red-100">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">¿Qué pasó?</h2>
          
          <div class="text-left space-y-4 text-gray-600">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"/>
              </svg>
              <div>
                <p class="font-semibold text-red-800">El pago no pudo completarse</p>
                <p class="text-sm mt-1">Esto puede deberse a varios motivos como fondos insuficientes, problemas con la tarjeta, o interrupciones en la conexión.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <div>
                <p class="font-semibold text-blue-800">No se realizó ningún cargo</p>
                <p class="text-sm mt-1">Tu tarjeta o cuenta bancaria no ha sido cobrada. Puedes intentar nuevamente sin preocupaciones.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <div>
                <p class="font-semibold text-green-800">Tu carrito sigue guardado</p>
                <p class="text-sm mt-1">Todos los productos que seleccionaste siguen en tu carrito, puedes intentar pagar nuevamente cuando quieras.</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Posibles causas -->
        <div class="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-3xl p-8 mb-8 border border-yellow-200">
          <h3 class="text-xl font-bold text-yellow-900 mb-4">🔍 Posibles Causas</h3>
          <div class="text-left space-y-2 text-yellow-800 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Fondos insuficientes en la tarjeta o cuenta</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Datos de la tarjeta incorrectos</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Tarjeta vencida o bloqueada</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Límite de compras diario alcanzado</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Problemas temporales con el procesador de pagos</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Interrupción en la conexión a internet</span>
            </div>
          </div>
        </div>
        
        <!-- Qué hacer ahora -->
        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 mb-8 border border-blue-200">
          <h3 class="text-xl font-bold text-blue-900 mb-4">💡 ¿Qué puedes hacer?</h3>
          <div class="text-left space-y-3 text-blue-800">
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">1</div>
              <div>
                <p class="font-semibold">Revisa los datos de tu tarjeta</p>
                <p class="text-sm text-blue-600">Verifica que el número, fecha de vencimiento y CVV sean correctos.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">2</div>
              <div>
                <p class="font-semibold">Contacta a tu banco</p>
                <p class="text-sm text-blue-600">Asegúrate de que tu tarjeta esté activa y tenga fondos suficientes.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">3</div>
              <div>
                <p class="font-semibold">Prueba con otro método de pago</p>
                <p class="text-sm text-blue-600">Ofrecemos Mercado Pago y WebPay Plus como métodos de pago.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">4</div>
              <div>
                <p class="font-semibold">Espera unos minutos e intenta nuevamente</p>
                <p class="text-sm text-blue-600">A veces problemas temporales se resuelven solos.</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Información de contacto -->
        <div class="bg-purple-50 rounded-3xl p-6 mb-8 border border-purple-200">
          <h3 class="text-lg font-bold text-purple-900 mb-3">🆘 ¿Necesitas ayuda?</h3>
          <p class="text-purple-700 mb-4">
            Si el problema persiste, nuestro equipo está aquí para ayudarte:
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:fonocaroh@gmail.com" class="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              fonocaroh@gmail.com
            </a>
            <a href="tel:+56912345678" class="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              +56 9 1234 5678
            </a>
          </div>
          <p class="text-purple-600 text-sm mt-3">
            Horario de atención: Lunes a Viernes de 9:00 a 18:00 hrs
          </p>
        </div>
        
        <!-- Botones de acción -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink 
            to="/checkout"
            class="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
            Intentar Nuevamente
          </NuxtLink>
          
          <NuxtLink
            to="/productos"
            class="inline-flex items-center justify-center px-8 py-4 border-2 border-purple-300 text-purple-600 rounded-xl font-bold hover:bg-purple-50 transition-all duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
            </svg>
            Ver Productos
          </NuxtLink>
          
          <NuxtLink 
            to="/"
            class="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            Volver al Inicio
          </NuxtLink>
        </div>
        
        <!-- Mensaje de ánimo -->
        <div class="mt-12 p-8 bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl border border-pink-200">
          <h3 class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-4">
            ¡No te desanimes! 💪
          </h3>
          <p class="text-gray-700 leading-relaxed">
            Los problemas de pago son comunes y normalmente se resuelven rápidamente. 
            Tu carrito te esta esperando. Puedes intentar nuevamente cuando quieras.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// ===== SEO =====
useSeoMeta({
  title: 'Pago Fallido - Intentar Nuevamente | FONOCAROH',
  description: 'Hubo un problema al procesar tu pago. No se realizó ningún cargo. Puedes intentar nuevamente.',
  robots: 'noindex, nofollow'
})

definePageMeta({
  title: 'Pago Fallido',
  layout: 'minimal'
})
</script>

<style scoped>
/* Mejoras de accesibilidad */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Estados de focus mejorados */
a:focus-visible,
button:focus-visible {
  outline: 2px solid #8B5CF6;
  outline-offset: 2px;
}
</style>