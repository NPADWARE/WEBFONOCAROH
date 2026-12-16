<template>
  <div class="min-h-screen bg-gray-900 font-inter overflow-hidden">

    <!-- Hero Section con Countdown -->
    <section class="relative pt-20 sm:pt-32 pb-12 sm:pb-20 bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 overflow-hidden">
      <!-- Animated Background Elements -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-20 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-48 h-48 bg-orange-500 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-24 h-24 bg-red-500 rounded-full blur-2xl animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-36 h-36 bg-yellow-300 rounded-full blur-3xl animate-pulse" style="animation-delay: 1.5s"></div>
      </div>

      <!-- Grid Pattern Overlay -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style="background-image: linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>

      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <!-- Black Friday Badge -->
        <div class="text-center mb-6 sm:mb-8">
          <div class="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full text-black font-black text-xs sm:text-sm mb-4 shadow-lg shadow-yellow-500/50 animate-pulse">
            <span class="mr-2">🔥</span>
            BLACK FRIDAY 2025 - OFERTA EXCLUSIVA
            <span class="ml-2">🔥</span>
          </div>
        </div>

        <!-- Main Title -->
        <h1 class="text-3xl sm:text-5xl lg:text-7xl font-black text-center mb-4 sm:mb-6 leading-tight">
          <span class="text-white drop-shadow-2xl">ALLPACK</span>
          <span class="block mt-2 bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient-shift" style="background-size: 200% 200%;">
            Acceso Total a Toda Nuestra Formación
          </span>
        </h1>

        <p class="text-base sm:text-xl lg:text-2xl text-gray-300 text-center mb-8 sm:mb-12 max-w-4xl mx-auto font-medium px-4">
          Todos nuestros cursos premium de <span class="text-yellow-400 font-bold">neurorehabilitación</span> en un solo paquete.
          <span class="text-orange-400 font-bold">Precio especial solo por Black Friday</span>
        </p>

        <!-- Countdown Timer -->
        <div class="max-w-3xl mx-auto mb-8 sm:mb-12">
          <div class="bg-black bg-opacity-60 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border-2 border-yellow-400 shadow-2xl shadow-yellow-500/30">
            <p class="text-center text-yellow-400 font-bold text-xs sm:text-sm mb-3 sm:mb-4 uppercase tracking-wider">⏰ La oferta termina en:</p>
            <div class="grid grid-cols-4 gap-2 sm:gap-4">
              <div class="text-center">
                <div class="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 shadow-lg">
                  <div class="text-2xl sm:text-4xl lg:text-5xl font-black text-black">{{ countdown.days }}</div>
                </div>
                <div class="text-xs sm:text-sm text-gray-400 font-semibold uppercase">Días</div>
              </div>
              <div class="text-center">
                <div class="bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 shadow-lg">
                  <div class="text-2xl sm:text-4xl lg:text-5xl font-black text-white">{{ countdown.hours }}</div>
                </div>
                <div class="text-xs sm:text-sm text-gray-400 font-semibold uppercase">Horas</div>
              </div>
              <div class="text-center">
                <div class="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 shadow-lg">
                  <div class="text-2xl sm:text-4xl lg:text-5xl font-black text-white">{{ countdown.minutes }}</div>
                </div>
                <div class="text-xs sm:text-sm text-gray-400 font-semibold uppercase">Minutos</div>
              </div>
              <div class="text-center">
                <div class="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 shadow-lg animate-pulse">
                  <div class="text-2xl sm:text-4xl lg:text-5xl font-black text-white">{{ countdown.seconds }}</div>
                </div>
                <div class="text-xs sm:text-sm text-gray-400 font-semibold uppercase">Segundos</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Urgency Indicator -->
        <div class="text-center mb-8">
          <p class="text-pink-400 font-bold text-sm sm:text-base animate-pulse">
            🔥 Últimas {{ spotsLeft }} cupos disponibles a este precio
          </p>
        </div>
      </div>
    </section>

    <!-- Included Courses Section -->
    <section class="py-12 sm:py-20 bg-gray-900 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-12 sm:mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6">
            ✨ Todo lo que incluye el <span class="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">ALLPACK</span>
          </h2>
          <p class="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Acceso completo e ilimitado a nuestra biblioteca completa de formación profesional
          </p>
        </div>

        <!-- Course Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <!-- Course 1: Curso Avanzado en ELA -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-pink-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-pink-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">⭐</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
              Curso Avanzado en ELA
            </h3>
            <p class="text-sm text-gray-400 mb-3">40 horas • Deglución y Traqueostomía</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$100 USD</div>
          </div>

          <!-- Course 2: Rehabilitación de Disfagia -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-cyan-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-cyan-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">🏥</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
              Rehabilitación de Disfagia I y II
            </h3>
            <p class="text-sm text-gray-400 mb-3">30 horas académicas • 6 semanas</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$45 USD</div>
          </div>

          <!-- Course 4 -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-blue-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-blue-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">🔍</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Evaluación de la Deglución
            </h3>
            <p class="text-sm text-gray-400 mb-3">30 horas • VFSS y FEES</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$100 USD</div>
          </div>

          <!-- Course 5 -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-orange-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-orange-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">💡</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
              Fotobiomodulación para Principiantes
            </h3>
            <p class="text-sm text-gray-400 mb-3">20 horas • Nivel Básico</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$45 USD</div>
          </div>

          <!-- Course 6 -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-purple-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-purple-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">🎓</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
              Especialización en Fotobiomodulación
            </h3>
            <p class="text-sm text-gray-400 mb-3">50 horas • 10 semanas</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$200 USD</div>
          </div>

          <!-- Course 7 -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-pink-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-pink-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">🍽️</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
              Disfagia y Nutrición Alternativa
            </h3>
            <p class="text-sm text-gray-400 mb-3">25 horas • 5 semanas</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$35 USD</div>
          </div>

          <!-- Course 8 -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-teal-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-teal-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">🫁</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
              Certificación en Vía Aérea
            </h3>
            <p class="text-sm text-gray-400 mb-3">4 módulos • Decanulación</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$50 USD</div>
          </div>

          <!-- Course 9 -->
          <div class="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-green-500 border-opacity-30 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30">
            <div class="flex items-start justify-between mb-4">
              <div class="bg-green-600 bg-opacity-20 p-2 sm:p-3 rounded-xl">
                <span class="text-2xl sm:text-3xl">📚</span>
              </div>
              <div class="bg-green-500 text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">INCLUIDO</div>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
              E-Book Deglución y Disfagia
            </h3>
            <p class="text-sm text-gray-400 mb-3">200+ páginas • Descarga inmediata</p>
            <div class="text-cyan-400 font-bold text-base sm:text-lg line-through opacity-50">$35 USD</div>
          </div>
        </div>

        <!-- Total Value -->
        <div class="text-center bg-gradient-to-r from-purple-900 to-pink-900 rounded-3xl p-6 sm:p-10 border-2 border-pink-500 shadow-2xl shadow-pink-500/30 max-w-2xl mx-auto">
          <p class="text-gray-300 text-base sm:text-lg mb-2">Valor total de todos los cursos:</p>
          <p class="text-4xl sm:text-5xl lg:text-6xl font-black text-white line-through opacity-50 mb-4">$610 USD</p>
          <div class="flex items-center justify-center gap-3 mb-2">
            <span class="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent text-2xl sm:text-3xl font-bold">¡Ahorra hasta</span>
            <span class="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">43%</span>
            <span class="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent text-2xl sm:text-3xl font-bold">!</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Packages Section -->
    <section class="py-12 sm:py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-12 sm:mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6">
            🎁 Elige tu <span class="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Oferta Black Friday</span>
          </h2>
          <p class="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            ALLPACK completo o cursos individuales - Tú decides cómo capacitarte
          </p>
        </div>

        <!-- ALLPACK - Oferta Principal -->
        <div class="max-w-4xl mx-auto mb-16">
          <div class="relative group">
            <!-- Animated Glow Effect -->
            <div class="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl sm:rounded-[2.5rem] blur-lg opacity-75 group-hover:opacity-100 transition-opacity animate-pulse"></div>

            <div class="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 border-2 border-pink-500">
              <!-- Badge -->
              <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div class="bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 text-white px-4 sm:px-6 py-2 rounded-full font-black text-xs sm:text-sm shadow-lg animate-gradient-shift" style="background-size: 200% 200%;">
                  🔥 MEJOR OFERTA - 43% OFF
                </div>
              </div>

              <div class="text-center mt-4 sm:mt-6 mb-6 sm:mb-8">
                <h3 class="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4">ALLPACK Completo</h3>
                <p class="text-gray-300 text-base sm:text-lg mb-6">Acceso total a los 8 cursos de neurorehabilitación</p>

                <div class="mb-6">
                  <div class="text-gray-400 text-base sm:text-lg line-through mb-2">$610 USD</div>
                  <div class="flex items-center justify-center gap-3 mb-2">
                    <span class="text-5xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">$350</span>
                    <span class="text-xl sm:text-2xl text-gray-400">USD</span>
                  </div>
                  <div class="inline-block bg-pink-500 bg-opacity-20 text-pink-400 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-bold">
                    AHORRA $260 USD (43%)
                  </div>
                </div>
              </div>

              <!-- Features -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
                <div class="flex items-start gap-3">
                  <div class="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center mt-0.5">
                    <svg class="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold text-sm sm:text-base">8 cursos completos</p>
                    <p class="text-gray-400 text-xs sm:text-sm">+190 horas de contenido</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center mt-0.5">
                    <svg class="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold text-sm sm:text-base">Certificados digitales</p>
                    <p class="text-gray-400 text-xs sm:text-sm">Por cada curso</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center mt-0.5">
                    <svg class="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold text-sm sm:text-base">Acceso de por vida</p>
                    <p class="text-gray-400 text-xs sm:text-sm">Sin límites de tiempo</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center mt-0.5">
                    <svg class="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold text-sm sm:text-base">Actualizaciones gratis</p>
                    <p class="text-gray-400 text-xs sm:text-sm">Contenido nuevo incluido</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center mt-0.5">
                    <svg class="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold text-sm sm:text-base">Material descargable</p>
                    <p class="text-gray-400 text-xs sm:text-sm">PDFs y recursos prácticos</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center mt-0.5">
                    <svg class="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="text-white font-semibold text-sm sm:text-base">Garantía 30 días</p>
                    <p class="text-gray-400 text-xs sm:text-sm">100% reembolso</p>
                  </div>
                </div>
              </div>

              <!-- CTA Button -->
              <a
                href="https://pay.hotmart.com/Y101021219K?off=ihwywa5i"
                target="_blank"
                rel="noopener noreferrer"
                class="block w-full bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-black py-4 sm:py-5 px-6 sm:px-8 rounded-2xl text-base sm:text-lg hover:scale-105 transition-all duration-300 shadow-2xl shadow-pink-500/50 hover:shadow-pink-500/70 animate-gradient-shift text-center"
                style="background-size: 200% 200%;"
                @click="trackAllpackPurchase"
              >
                🚀 Obtener ALLPACK - $350 USD
              </a>

              <p class="text-center text-gray-500 text-xs sm:text-sm mt-4">Pago único • Sin suscripciones • Acceso inmediato</p>
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="max-w-4xl mx-auto mb-12">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-700"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-4 bg-black text-gray-400 font-semibold">O elige cursos individuales</span>
            </div>
          </div>
        </div>

        <!-- Individual Courses Section -->
        <div>
          <div class="text-center mb-8">
            <h3 class="text-2xl sm:text-3xl font-black text-white mb-3">
              📚 Cursos <span class="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Individuales</span>
            </h3>
            <p class="text-gray-400 text-sm sm:text-base">10% de descuento en cada curso • Acceso de por vida</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

            <!-- Individual Course 1: Curso Avanzado en ELA -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-pink-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-pink-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">⭐</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Curso Avanzado en ELA</h4>
              <p class="text-sm text-gray-400 mb-3">40 horas • Deglución y Traqueostomía</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$100</span>
                <span class="text-cyan-400 font-black text-2xl">$90</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/P100941425L?off=bod98ulu&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 2: Rehabilitación de Disfagia -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-cyan-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-cyan-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">🏥</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Rehabilitación de Disfagia I y II</h4>
              <p class="text-sm text-gray-400 mb-3">30 horas académicas • 6 semanas</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$45</span>
                <span class="text-cyan-400 font-black text-2xl">$40.50</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/X96339073F?bid=1737918601917&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 3: Evaluación de la Deglución -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-blue-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-blue-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">🔍</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Evaluación de la Deglución</h4>
              <p class="text-sm text-gray-400 mb-3">30 horas • VFSS y FEES</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$100</span>
                <span class="text-cyan-400 font-black text-2xl">$90</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/B97893650D?coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 4: Fotobiomodulación para Principiantes -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-orange-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-orange-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">💡</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Fotobiomodulación para Principiantes</h4>
              <p class="text-sm text-gray-400 mb-3">20 horas • Nivel Básico</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$45</span>
                <span class="text-cyan-400 font-black text-2xl">$40.50</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/S95801836F?bid=1737920471269&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 5: Especialización en Fotobiomodulación -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-purple-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-purple-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">🎓</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Especialización en Fotobiomodulación</h4>
              <p class="text-sm text-gray-400 mb-3">50 horas • 10 semanas</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$200</span>
                <span class="text-cyan-400 font-black text-2xl">$180</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/M99392352G?bid=1754944301683&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 6: Disfagia y Nutrición Alternativa -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-pink-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-pink-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">🍽️</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Disfagia y Nutrición Alternativa</h4>
              <p class="text-sm text-gray-400 mb-3">25 horas • 5 semanas</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$35</span>
                <span class="text-cyan-400 font-black text-2xl">$31.50</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/G94797950Y?off=3unsio2h&bid=1725737143137&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 7: Certificación en Vía Aérea -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-teal-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-teal-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">🫁</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">Certificación en Vía Aérea</h4>
              <p class="text-sm text-gray-400 mb-3">4 módulos • Decanulación</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$50</span>
                <span class="text-cyan-400 font-black text-2xl">$45</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/D102275102D?off=ggoxzixs&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar Curso
              </a>
            </div>

            <!-- Individual Course 8: E-Book Deglución y Disfagia -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-green-500 border-opacity-30 hover:border-opacity-100 transition-all hover:scale-105">
              <div class="flex items-start justify-between mb-3">
                <div class="bg-green-600 bg-opacity-20 p-2 rounded-xl">
                  <span class="text-2xl">📚</span>
                </div>
                <div class="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">10% OFF</div>
              </div>
              <h4 class="text-lg font-bold text-white mb-2">E-Book Deglución y Disfagia</h4>
              <p class="text-sm text-gray-400 mb-3">200+ páginas • Descarga inmediata</p>
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-gray-400 text-sm line-through">$35</span>
                <span class="text-cyan-400 font-black text-2xl">$31.50</span>
                <span class="text-gray-400 text-sm">USD</span>
              </div>
              <a href="https://pay.hotmart.com/B97386986Y?bid=1754949062160&coupon=CYBERDAY" target="_blank" rel="noopener noreferrer" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm text-center">
                Comprar E-Book
              </a>
            </div>
          </div>
        </div>

        <!-- Trust Badges -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 max-w-4xl mx-auto">
          <div class="text-center p-4 bg-gray-800 bg-opacity-50 rounded-2xl border border-gray-700">
            <div class="text-2xl sm:text-3xl mb-2">🔒</div>
            <p class="text-white font-semibold text-xs sm:text-sm">Pago Seguro</p>
            <p class="text-gray-500 text-xs">SSL Encriptado</p>
          </div>
          <div class="text-center p-4 bg-gray-800 bg-opacity-50 rounded-2xl border border-gray-700">
            <div class="text-2xl sm:text-3xl mb-2">✅</div>
            <p class="text-white font-semibold text-xs sm:text-sm">Garantía 30 días</p>
            <p class="text-gray-500 text-xs">100% Reembolso</p>
          </div>
          <div class="text-center p-4 bg-gray-800 bg-opacity-50 rounded-2xl border border-gray-700">
            <div class="text-2xl sm:text-3xl mb-2">⭐</div>
            <p class="text-white font-semibold text-xs sm:text-sm">5,000+ Alumnos</p>
            <p class="text-gray-500 text-xs">Satisfechos</p>
          </div>
          <div class="text-center p-4 bg-gray-800 bg-opacity-50 rounded-2xl border border-gray-700">
            <div class="text-2xl sm:text-3xl mb-2">⚡</div>
            <p class="text-white font-semibold text-xs sm:text-sm">Acceso inmediato</p>
            <p class="text-gray-500 text-xs">Comienza hoy</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Social Proof / Testimonials -->
    <section class="py-12 sm:py-20 bg-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-12 sm:mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            💬 Lo que dicen <span class="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">nuestros estudiantes</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-cyan-500 border-opacity-30">
            <div class="flex items-center gap-2 mb-4">
              <div class="flex gap-1">
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
              </div>
            </div>
            <p class="text-gray-300 text-sm sm:text-base mb-4">
              "El AllPack cambió completamente mi práctica clínica. La inversión se recuperó en menos de 2 meses gracias a las nuevas técnicas aprendidas."
            </p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold">
                MC
              </div>
              <div>
                <p class="text-white font-semibold text-sm">María Contreras</p>
                <p class="text-gray-500 text-xs">Fonoaudióloga, Chile</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-pink-500 border-opacity-30">
            <div class="flex items-center gap-2 mb-4">
              <div class="flex gap-1">
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
              </div>
            </div>
            <p class="text-gray-300 text-sm sm:text-base mb-4">
              "Contenido actualizado y de altísima calidad. Los profesores explican de manera clara y práctica. Totalmente recomendado para profesionales que buscan especializarse."
            </p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center text-white font-bold">
                JR
              </div>
              <div>
                <p class="text-white font-semibold text-sm">Jorge Ramírez</p>
                <p class="text-gray-500 text-xs">Terapeuta, Argentina</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-purple-500 border-opacity-30">
            <div class="flex items-center gap-2 mb-4">
              <div class="flex gap-1">
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
                <span class="text-yellow-400">⭐</span>
              </div>
            </div>
            <p class="text-gray-300 text-sm sm:text-base mb-4">
              "No lo pensé dos veces cuando vi el descuento de Black Friday. Acceso de por vida a contenido premium por menos del precio de un solo curso presencial."
            </p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center text-white font-bold">
                AS
              </div>
              <div>
                <p class="text-white font-semibold text-sm">Ana Sofía López</p>
                <p class="text-gray-500 text-xs">Fonoaudióloga, México</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-12 sm:py-20 bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-12 sm:mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            ❓ Preguntas <span class="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">Frecuentes</span>
          </h2>
        </div>

        <div class="space-y-4">
          <div class="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 class="text-white font-bold text-lg mb-2">¿Hasta cuándo está disponible esta oferta?</h3>
            <p class="text-gray-400">La oferta especial de Black Friday finaliza el jueves 5 de diciembre a las 23:59 hrs. Después de esta fecha, los precios volverán a su valor regular.</p>
          </div>

          <div class="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 class="text-white font-bold text-lg mb-2">¿Puedo pagar en cuotas?</h3>
            <p class="text-gray-400">Sí, aceptamos pagos a través de Mercado Pago y WebPay que ofrecen opciones de pago en cuotas según tu tarjeta.</p>
          </div>

          <div class="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 class="text-white font-bold text-lg mb-2">¿Puedo comprar un curso individual y luego actualizar al ALLPACK?</h3>
            <p class="text-gray-400">Sí, si compras un curso individual durante Black Friday, podrás actualizar al ALLPACK pagando solo la diferencia. Contáctanos y te ayudaremos con el proceso.</p>
          </div>

          <div class="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 class="text-white font-bold text-lg mb-2">¿Realmente es acceso de por vida?</h3>
            <p class="text-gray-400">Sí, al comprar el AllPack tendrás acceso ilimitado a todos los cursos incluidos, sin fechas de vencimiento. Además, recibirás todas las actualizaciones de contenido sin costo adicional.</p>
          </div>

          <div class="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 class="text-white font-bold text-lg mb-2">¿Hay garantía de devolución?</h3>
            <p class="text-gray-400">Sí, ofrecemos una garantía de satisfacción de 30 días. Si no estás completamente satisfecho, te devolvemos el 100% de tu dinero, sin preguntas.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="py-12 sm:py-20 bg-gradient-to-br from-purple-900 via-pink-900 to-gray-900 relative overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-20 left-20 w-64 h-64 bg-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-20 right-20 w-64 h-64 bg-orange-500 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      </div>

      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 sm:mb-8">
          ⏰ El tiempo se acaba...
        </h2>
        <p class="text-lg sm:text-2xl text-gray-300 mb-8 sm:mb-12">
          No dejes pasar esta oportunidad única de <span class="text-yellow-400 font-bold">transformar tu carrera</span> con el mayor descuento del año
        </p>

        <div class="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-8">
          <a
            href="https://pay.hotmart.com/Y101021219K?off=ihwywa5i"
            target="_blank"
            rel="noopener noreferrer"
            class="group bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-black py-4 sm:py-6 px-8 sm:px-12 rounded-2xl text-lg sm:text-2xl hover:scale-105 transition-all duration-300 shadow-2xl shadow-pink-500/50 animate-gradient-shift w-full sm:w-auto"
            style="background-size: 200% 200%;"
            @click="trackAllpackPurchase"
          >
            <span class="flex items-center justify-center gap-3">
              🌟 Obtener ALLPACK - $350 USD
              <svg class="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </span>
          </a>
        </div>

        <p class="text-gray-400 text-sm sm:text-base mb-4">
          🔒 Pago 100% seguro • ✅ Garantía de 30 días • ⚡ Acceso inmediato
        </p>

        <div class="inline-block bg-red-500 bg-opacity-20 text-red-400 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold text-sm sm:text-base border border-red-500 border-opacity-30 animate-pulse">
          Solo quedan {{ spotsLeft }} cupos a este precio
        </div>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// SEO Optimizado para Conversión
useSeoMeta({
  title: 'BLACK FRIDAY 2025 ALLPACK - 8 Cursos de Neurorehabilitación por $350 USD | 43% OFF | FONOCAROH',
  description: '🔥 Oferta Black Friday: Acceso TOTAL a 8 cursos premium de fonoaudiología y neurorehabilitación (ELA, Disfagia, Fotobiomodulación) por solo $350 USD. Ahorra $260. Válido hasta 5 dic. Acceso de por vida + Certificados.',
  keywords: 'black friday 2025, allpack fonoaudiología, cursos neurorehabilitación oferta, descuento cursos fonoaudiología, curso ELA, curso disfagia, fotobiomodulación descuento, capacitación online fonoaudiología',
  author: 'FONOCAROH',
  robots: 'index, follow',

  // Open Graph - Optimizado para compartir
  ogTitle: '🔥 BLACK FRIDAY ALLPACK - 8 Cursos x $350 USD (43% OFF) | FONOCAROH',
  ogDescription: 'Acceso TOTAL a neurorehabilitación: ELA, Disfagia, Fotobiomodulación, Vía Aérea + 4 cursos más. $610→$350 USD. Solo hasta 5 diciembre. Acceso de por vida.',
  ogImage: '/img/blackfriday-allpack-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/blackfriday-allpack',
  ogType: 'website',

  // Twitter Card - Optimizado para urgencia
  twitterCard: 'summary_large_image',
  twitterTitle: '⚡ BLACK FRIDAY: 8 Cursos Fonoaudiología x $350 (43% OFF)',
  twitterDescription: 'Última oportunidad: AllPack completo con ELA, Disfagia, Fotobiomodulación por $350 USD. Solo hasta 5 dic.',
  twitterImage: '/img/blackfriday-allpack-og.jpg'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/blackfriday-allpack' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Offer",
        "name": "ALLPACK Black Friday 2025 - Todos los Cursos de Neurorehabilitación",
        "description": "Paquete completo de 8 cursos premium de fonoaudiología y neurorehabilitación con 43% de descuento especial Black Friday",
        "price": "350",
        "priceCurrency": "USD",
        "priceValidUntil": "2025-12-05",
        "availability": "https://schema.org/InStock",
        "url": "https://fonocaroh.com/courses/blackfriday-allpack",
        "seller": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "itemOffered": {
          "@type": "EducationalOccupationalProgram",
          "name": "AllPack Neurorehabilitación",
          "provider": {
            "@type": "Organization",
            "name": "FONOCAROH"
          },
          "offers": {
            "@type": "AggregateOffer",
            "lowPrice": "350",
            "highPrice": "610",
            "priceCurrency": "USD",
            "offerCount": "8"
          }
        },
        "validFrom": "2025-11-25",
        "validThrough": "2025-12-05T23:59:59",
        "discount": "260",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": "350",
          "priceCurrency": "USD",
          "valueAddedTaxIncluded": true
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "AllPack Black Friday - 8 Cursos de Neurorehabilitación",
        "description": "Paquete completo con acceso de por vida a 8 cursos especializados: ELA, Disfagia, Fotobiomodulación, Evaluación Deglución, Vía Aérea, Nutrición Alternativa y más",
        "brand": {
          "@type": "Brand",
          "name": "FONOCAROH"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://fonocaroh.com/courses/blackfriday-allpack",
          "priceCurrency": "USD",
          "price": "350",
          "priceValidUntil": "2025-12-05",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "FONOCAROH"
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "150"
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://fonocaroh.com" },
          { "@type": "ListItem", "position": 2, "name": "Cursos", "item": "https://fonocaroh.com/courses" },
          { "@type": "ListItem", "position": 3, "name": "AllPack Black Friday", "item": "https://fonocaroh.com/courses/blackfriday-allpack" }
        ]
      })
    }
  ]
})

// Countdown timer
const countdown = ref({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0
})

// Simulated spots left (for urgency)
const spotsLeft = ref(17)

let countdownInterval = null

const updateCountdown = () => {
  const endDate = new Date('2025-12-05T23:59:59').getTime()
  const now = new Date().getTime()
  const distance = endDate - now

  if (distance < 0) {
    countdown.value = { days: 0, hours: 0, minutes: 0, seconds: 0 }
    if (countdownInterval) clearInterval(countdownInterval)
    return
  }

  countdown.value = {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000)
  }
}

// Simulate decreasing spots (neuromarketing: scarcity)
const updateSpots = () => {
  const randomDecrease = Math.random() < 0.3 // 30% chance every 30 seconds
  if (randomDecrease && spotsLeft.value > 3) {
    spotsLeft.value--
  }
}

let spotsInterval = null

onMounted(() => {
  updateCountdown()
  countdownInterval = setInterval(updateCountdown, 1000)
  spotsInterval = setInterval(updateSpots, 30000) // Update every 30 seconds
})

onUnmounted(() => {
  if (countdownInterval) clearInterval(countdownInterval)
  if (spotsInterval) clearInterval(spotsInterval)
})

// ALLPACK purchase tracking
const trackAllpackPurchase = () => {
  // Track analytics
  if (window.gtag) {
    window.gtag('event', 'click_allpack_purchase', {
      package_type: 'blackfriday-allpack',
      value: 350,
      currency: 'USD'
    })
  }
}

// Individual course selection
const selectCourse = (courseSlug) => {
  // Track analytics
  if (window.gtag) {
    window.gtag('event', 'select_individual_course', {
      course_slug: courseSlug,
      currency: 'USD'
    })
  }

  // Redirect to checkout with course selection
  navigateTo(`/checkout?course=${courseSlug}&promo=blackfriday10`)
}
</script>

<style scoped>
@keyframes gradient-shift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient-shift {
  animation: gradient-shift 3s ease infinite;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Optimizaciones de rendimiento */
.transform-gpu {
  transform: translateZ(0);
  will-change: transform;
}

/* Responsividad mejorada */
@media (max-width: 640px) {
  .animate-pulse {
    animation-duration: 2s;
  }
}

/* Accesibilidad */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
