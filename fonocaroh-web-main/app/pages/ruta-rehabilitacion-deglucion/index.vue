<template>
  <div class="font-inter text-gray-800 leading-relaxed overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-white">

    <!-- Hero Section con metáfora de viaje -->
    <section class="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <!-- Gradient Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-600 to-purple-700"></div>

      <!-- Elementos decorativos de camino -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-blob"></div>
        <div class="absolute bottom-10 right-10 w-96 h-96 bg-pink-300 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <!-- Overlay sutil -->
      <div class="absolute inset-0 bg-black bg-opacity-10"></div>

      <div class="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <!-- Breadcrumb -->
        <div class="mb-8 text-center">
          <nav class="inline-flex">
            <ol class="flex items-center space-x-2 text-white">
              <li>
                <NuxtLink to="/" class="hover:text-pink-200 transition-colors font-medium drop-shadow-md">Inicio</NuxtLink>
              </li>
              <li>
                <svg class="w-4 h-4 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                </svg>
              </li>
              <li>
                <NuxtLink to="/deglucion" class="hover:text-pink-200 transition-colors font-medium drop-shadow-md">Deglución</NuxtLink>
              </li>
              <li>
                <svg class="w-4 h-4 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                </svg>
              </li>
              <li class="text-white font-semibold drop-shadow-md">Ruta de Rehabilitación</li>
            </ol>
          </nav>
        </div>

        <!-- Título principal con iconos de viaje -->
        <div class="text-center mb-12">
          <div class="flex items-center justify-center gap-4 mb-6">
            <div class="text-4xl md:text-5xl animate-bounce">🗺️</div>
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
              <span class="text-white drop-shadow-lg">Ruta de </span>
              <span class="bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent font-black drop-shadow-2xl">
                Rehabilitación
              </span>
              <br />
              <span class="text-white drop-shadow-lg">de la Deglución</span>
            </h1>
            <div class="text-4xl md:text-5xl animate-bounce animation-delay-200">🎯</div>
          </div>

          <p class="text-lg md:text-2xl mb-10 max-w-4xl mx-auto font-medium text-white drop-shadow-lg">
            Tu camino estructurado desde los fundamentos hasta la maestría clínica en evaluación y rehabilitación de la deglución
          </p>

          <!-- Stats de la ruta -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
            <div class="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-6 border-2 border-white border-opacity-30 hover:border-opacity-50 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">3</div>
              <div class="text-white text-opacity-95 text-sm uppercase tracking-wide font-medium">Estaciones</div>
            </div>
            <div class="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-6 border-2 border-white border-opacity-30 hover:border-opacity-50 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">85+</div>
              <div class="text-white text-opacity-95 text-sm uppercase tracking-wide font-medium">Horas Académicas</div>
            </div>
            <div class="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-6 border-2 border-white border-opacity-30 hover:border-opacity-50 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">100%</div>
              <div class="text-white text-opacity-95 text-sm uppercase tracking-wide font-medium">Online</div>
            </div>
            <div class="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-6 border-2 border-white border-opacity-30 hover:border-opacity-50 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">∞</div>
              <div class="text-white text-opacity-95 text-sm uppercase tracking-wide font-medium">Acceso Ilimitado</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Indicador de scroll -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg class="w-8 h-8 text-white opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>

    <!-- Sección del camino serpenteante -->
    <section class="relative py-32 overflow-hidden">
      <!-- Background pattern sutil -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #ec4899 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>

      <div class="container mx-auto px-6 relative">
        <!-- Título de la sección -->
        <div class="text-center mb-20">
          <h2 class="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Tu Camino de Aprendizaje
          </h2>
          <div class="w-32 h-2 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full mb-6"></div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Sigue esta ruta estructurada para dominar la rehabilitación de la deglución de manera progresiva y efectiva
          </p>
        </div>

        <!-- El Camino SVG + Estaciones -->
        <div class="relative max-w-7xl mx-auto overflow-visible">
          <!-- SVG del camino serpenteante (oculto en móvil) -->
          <svg class="hidden md:block absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 2000" preserveAspectRatio="xMidYMid meet" style="z-index: 0;">
            <defs>
              <!-- Gradiente para el camino -->
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#ec4899;stop-opacity:0.6" />
                <stop offset="50%" style="stop-color:#a855f7;stop-opacity:0.6" />
                <stop offset="100%" style="stop-color:#ec4899;stop-opacity:0.6" />
              </linearGradient>

              <!-- Filtro de sombra -->
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="10"/>
                <feOffset dx="0" dy="4" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.3"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <!-- Camino serpenteante principal -->
            <path
              id="learningPath"
              d="M 200 100
                 Q 300 150, 400 200
                 Q 500 250, 600 350
                 Q 700 450, 800 500
                 Q 900 550, 850 700
                 Q 800 850, 700 950
                 Q 600 1050, 500 1100
                 Q 400 1150, 300 1250
                 Q 200 1350, 300 1450
                 Q 400 1550, 600 1650
                 Q 800 1750, 900 1850"
              stroke="url(#pathGradient)"
              stroke-width="40"
              fill="none"
              stroke-linecap="round"
              stroke-dasharray="3000"
              stroke-dashoffset="3000"
              filter="url(#shadow)"
              class="path-animation"
            />

            <!-- Puntos de conexión (círculos en las estaciones) -->
            <circle cx="200" cy="100" r="20" fill="#ec4899" class="station-dot station-1" opacity="0"/>
            <circle cx="750" cy="650" r="20" fill="#a855f7" class="station-dot station-2" opacity="0"/>
            <circle cx="650" cy="1700" r="20" fill="#6366f1" class="station-dot station-3" opacity="0"/>
          </svg>

          <!-- Estación 1: Ebook (Inicio del viaje) -->
          <!-- VISTA DESKTOP -->
          <div class="hidden md:block relative z-10 mb-96" style="margin-top: -50px;">
            <div class="flex items-start gap-8 px-4">
              <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-2xl border-4 border-white station-marker station-1-marker" style="opacity: 0;">
                🏁
              </div>

              <div class="flex-1 max-w-5xl station-card station-1-card" style="opacity: 0;">
                <div class="relative bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 border-4 border-pink-200 hover:border-pink-400"
                     style="clip-path: polygon(0 5%, 5% 0, 95% 0, 100% 5%, 100% 95%, 95% 100%, 5% 100%, 0 95%);">
                  <div class="flex flex-col md:flex-row gap-6">
                    <div class="md:w-1/3">
                      <img
                        src="/img/cursos/ebook/e-book.png"
                        alt="E-Book Deglución y Disfagia"
                        class="w-full h-48 object-cover rounded-2xl shadow-lg"
                      >
                    </div>

                    <div class="md:w-2/3">
                      <div class="flex items-center gap-3 mb-4">
                        <div class="text-4xl">📖</div>
                        <h3 class="text-2xl font-black text-gray-900">
                          E-Book Deglución y Disfagia
                        </h3>
                      </div>

                      <p class="text-gray-600 mb-6 leading-relaxed">
                        <strong class="text-pink-600">Tu punto de partida.</strong> Comienza tu viaje con una base sólida de conocimientos sobre anatomía, fisiología y conceptos fundamentales de la deglución.
                      </p>

                      <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                          </svg>
                          <span class="font-semibold">200+ páginas</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span class="font-semibold">~4h lectura</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                          </svg>
                          <span class="font-semibold">Descarga inmediata</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span class="font-semibold">Formato digital</span>
                        </div>
                      </div>

                      <div class="space-y-4">
                        <button @click="toggleCourse('ebook')"
                          class="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-pink-700 text-white px-6 py-3 rounded-full font-bold hover:from-pink-700 hover:to-pink-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          {{ expandedCourse === 'ebook' ? 'Ocultar' : 'Ver' }} Temario del E-Book
                          <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'ebook' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </button>

                        <!-- Temario desplegable -->
                        <div v-show="expandedCourse === 'ebook'"
                          class="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200 animate-slide-down">
                          <h4 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg class="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                            </svg>
                            Contenido del E-Book:
                          </h4>
                          <ul class="space-y-3">
                            <li v-for="(item, index) in courseContent.ebook" :key="index"
                              class="flex items-start gap-3 text-gray-700">
                              <span class="flex-shrink-0 w-6 h-6 bg-pink-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {{ index + 1 }}
                              </span>
                              <span class="leading-relaxed">{{ item }}</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Flecha de dirección -->
                <div class="flex justify-center mt-8">
                  <div class="text-6xl text-purple-400 animate-bounce">↓</div>
                </div>
              </div>
            </div>
          </div>

          <!-- VISTA MÓVIL -->
          <div class="block md:hidden relative z-10 mb-16 px-4">
            <div class="text-center mb-6">
              <div class="inline-block w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-white">
                🏁
              </div>
            </div>

            <div class="bg-white rounded-2xl shadow-xl p-6 border-4 border-pink-200">
              <img
                src="/img/cursos/ebook/e-book.png"
                alt="E-Book Deglución y Disfagia"
                class="w-full h-40 object-cover rounded-xl shadow-lg mb-4"
              >

              <div class="flex items-center gap-2 mb-3">
                <div class="text-2xl">📖</div>
                <h3 class="text-lg font-black text-gray-900">
                  E-Book Deglución y Disfagia
                </h3>
              </div>

              <p class="text-sm text-gray-600 mb-4 leading-relaxed">
                <strong class="text-pink-600">Tu punto de partida.</strong> Comienza tu viaje con una base sólida de conocimientos.
              </p>

              <div class="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  <span class="font-semibold">200+ páginas</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="font-semibold">~4h lectura</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  <span class="font-semibold">Descarga inmediata</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="font-semibold">Formato digital</span>
                </div>
              </div>

              <button @click="toggleCourse('ebook')"
                class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-pink-700 text-white px-4 py-3 rounded-full font-bold text-sm">
                {{ expandedCourse === 'ebook' ? 'Ocultar' : 'Ver' }} Temario
                <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'ebook' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              <div v-show="expandedCourse === 'ebook'" class="mt-4 bg-pink-50 rounded-xl p-4 border-2 border-pink-200">
                <h4 class="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
                  <svg class="w-4 h-4 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                  Contenido:
                </h4>
                <ul class="space-y-2">
                  <li v-for="(item, index) in courseContent.ebook" :key="index" class="flex items-start gap-2 text-gray-700 text-xs">
                    <span class="flex-shrink-0 w-5 h-5 bg-pink-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {{ index + 1 }}
                    </span>
                    <span class="leading-relaxed">{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="flex justify-center mt-6">
              <div class="text-4xl text-purple-400">↓</div>
            </div>
          </div>

          <!-- Estación 2: Rehabilitación (Camino principal) -->
          <!-- VISTA DESKTOP -->
          <div class="hidden md:block relative z-10 mb-96">
            <div class="flex items-start gap-8 flex-row-reverse px-4">
              <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-2xl border-4 border-white station-marker station-2-marker" style="opacity: 0;">
                🛤️
              </div>

              <div class="flex-1 max-w-5xl station-card station-2-card" style="opacity: 0;">
                <div class="relative bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 border-4 border-purple-200 hover:border-purple-400"
                     style="clip-path: polygon(0 5%, 5% 0, 95% 0, 100% 5%, 100% 95%, 95% 100%, 5% 100%, 0 95%);">
                  <div class="flex flex-col md:flex-row gap-6">
                    <div class="md:w-1/3">
                      <img
                        src="/img/cursos/disfagia/cenad curso disfagia 1.jpg"
                        alt="Rehabilitación de Disfagia"
                        class="w-full h-48 object-cover rounded-2xl shadow-lg"
                      >
                    </div>

                    <div class="md:w-2/3">
                      <div class="flex items-center gap-3 mb-4">
                        <div class="text-4xl">⚕️</div>
                        <h3 class="text-2xl font-black text-gray-900">
                          Rehabilitación de la Deglución I & II
                        </h3>
                      </div>

                      <p class="text-gray-600 mb-6 leading-relaxed">
                        <strong class="text-purple-600">El camino principal.</strong> Profundiza en técnicas avanzadas de rehabilitación, estrategias compensatorias y maniobras terapéuticas basadas en evidencia.
                      </p>

                      <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span class="font-semibold">30-35h académicas</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                          </svg>
                          <span class="font-semibold">6 semanas</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                          </svg>
                          <span class="font-semibold">Videos HD</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span class="font-semibold">Certificación</span>
                        </div>
                      </div>

                      <div class="space-y-4">
                        <button @click="toggleCourse('rehabilitacion')"
                          class="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-full font-bold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          {{ expandedCourse === 'rehabilitacion' ? 'Ocultar' : 'Ver' }} Temario del Curso
                          <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'rehabilitacion' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </button>

                        <!-- Temario desplegable -->
                        <div v-show="expandedCourse === 'rehabilitacion'"
                          class="bg-purple-50 rounded-2xl p-6 border-2 border-purple-200 animate-slide-down">
                          <h4 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                            </svg>
                            Módulos del Curso:
                          </h4>
                          <ul class="space-y-3">
                            <li v-for="(item, index) in courseContent.rehabilitacion" :key="index"
                              class="flex items-start gap-3 text-gray-700">
                              <span class="flex-shrink-0 w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {{ index + 1 }}
                              </span>
                              <span class="leading-relaxed">{{ item }}</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="flex justify-center mt-8">
                  <div class="text-6xl text-indigo-400 animate-bounce">↓</div>
                </div>
              </div>
            </div>
          </div>

          <!-- VISTA MÓVIL -->
          <div class="block md:hidden relative z-10 mb-16 px-4">
            <div class="text-center mb-6">
              <div class="inline-block w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-white">
                🛤️
              </div>
            </div>

            <div class="bg-white rounded-2xl shadow-xl p-6 border-4 border-purple-200">
              <img
                src="/img/cursos/disfagia/cenad curso disfagia 1.jpg"
                alt="Rehabilitación de Disfagia"
                class="w-full h-40 object-cover rounded-xl shadow-lg mb-4"
              >

              <div class="flex items-center gap-2 mb-3">
                <div class="text-2xl">⚕️</div>
                <h3 class="text-lg font-black text-gray-900">
                  Rehabilitación de la Deglución I & II
                </h3>
              </div>

              <p class="text-sm text-gray-600 mb-4 leading-relaxed">
                <strong class="text-purple-600">El camino principal.</strong> Profundiza en técnicas avanzadas de rehabilitación y maniobras terapéuticas.
              </p>

              <div class="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="font-semibold">30-35h académicas</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span class="font-semibold">6 semanas</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                  </svg>
                  <span class="font-semibold">Videos HD</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="font-semibold">Certificación</span>
                </div>
              </div>

              <button @click="toggleCourse('rehabilitacion')"
                class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3 rounded-full font-bold text-sm">
                {{ expandedCourse === 'rehabilitacion' ? 'Ocultar' : 'Ver' }} Temario
                <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'rehabilitacion' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              <div v-show="expandedCourse === 'rehabilitacion'" class="mt-4 bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
                <h4 class="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
                  <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  Módulos:
                </h4>
                <ul class="space-y-2">
                  <li v-for="(item, index) in courseContent.rehabilitacion" :key="index" class="flex items-start gap-2 text-gray-700 text-xs">
                    <span class="flex-shrink-0 w-5 h-5 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {{ index + 1 }}
                    </span>
                    <span class="leading-relaxed">{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="flex justify-center mt-6">
              <div class="text-4xl text-indigo-400">↓</div>
            </div>
          </div>

          <!-- Estación 3: Evaluación (Destino/Maestría) -->
          <!-- VISTA DESKTOP -->
          <div class="hidden md:block relative z-10">
            <div class="flex items-start gap-8 px-4">
              <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-2xl border-4 border-white station-marker station-3-marker" style="opacity: 0;">
                🏆
              </div>

              <div class="flex-1 max-w-5xl station-card station-3-card" style="opacity: 0;">
                <div class="relative bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 border-4 border-indigo-200 hover:border-indigo-400"
                     style="clip-path: polygon(0 5%, 5% 0, 95% 0, 100% 5%, 100% 95%, 95% 100%, 5% 100%, 0 95%);">
                  <div class="flex flex-col md:flex-row gap-6">
                    <div class="md:w-1/3">
                      <img
                        src="/img/cursos/deglucion/curso-especializacion-en-evaluacion-de-la-deglucion.jpg"
                        alt="Especialización en Evaluación - Maestría en técnicas diagnósticas"
                        class="w-full h-48 object-cover rounded-2xl shadow-lg"
                      >
                    </div>

                    <div class="md:w-2/3">
                      <div class="flex items-center gap-3 mb-4">
                        <div class="text-4xl">🔬</div>
                        <h3 class="text-2xl font-black text-gray-900">
                          Especialización en Evaluación de la Deglución
                        </h3>
                      </div>

                      <p class="text-gray-600 mb-6 leading-relaxed">
                        <strong class="text-indigo-600">Tu destino de maestría.</strong> Alcanza la excelencia clínica dominando técnicas de evaluación instrumental VFSS y FEES para diagnósticos precisos.
                      </p>

                      <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span class="font-semibold">30h académicas</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                          </svg>
                          <span class="font-semibold">Casos prácticos</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                          </svg>
                          <span class="font-semibold">VFSS y FEES</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-700">
                          <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                          </svg>
                          <span class="font-semibold">Diploma</span>
                        </div>
                      </div>

                      <div class="space-y-4">
                        <button @click="toggleCourse('evaluacion')"
                          class="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-700 text-white px-6 py-3 rounded-full font-bold hover:from-indigo-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          {{ expandedCourse === 'evaluacion' ? 'Ocultar' : 'Ver' }} Temario de Especialización
                          <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'evaluacion' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </button>

                        <!-- Temario desplegable -->
                        <div v-show="expandedCourse === 'evaluacion'"
                          class="bg-indigo-50 rounded-2xl p-6 border-2 border-indigo-200 animate-slide-down">
                          <h4 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                            </svg>
                            Módulos de Especialización:
                          </h4>
                          <ul class="space-y-3">
                            <li v-for="(item, index) in courseContent.evaluacion" :key="index"
                              class="flex items-start gap-3 text-gray-700">
                              <span class="flex-shrink-0 w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {{ index + 1 }}
                              </span>
                              <span class="leading-relaxed">{{ item }}</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Celebración final -->
                <div class="flex justify-center mt-8">
                  <div class="text-6xl animate-bounce">🎉</div>
                </div>
              </div>
            </div>
          </div>

          <!-- VISTA MÓVIL -->
          <div class="block md:hidden relative z-10 px-4">
            <div class="text-center mb-6">
              <div class="inline-block w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-white">
                🏆
              </div>
            </div>

            <div class="bg-white rounded-2xl shadow-xl p-6 border-4 border-indigo-200">
              <img
                src="/img/cursos/deglucion/curso-especializacion-en-evaluacion-de-la-deglucion.jpg"
                alt="Especialización en Evaluación - Maestría en técnicas diagnósticas"
                class="w-full h-40 object-cover rounded-xl shadow-lg mb-4"
              >

              <div class="flex items-center gap-2 mb-3">
                <div class="text-2xl">🔬</div>
                <h3 class="text-lg font-black text-gray-900">
                  Especialización en Evaluación de la Deglución
                </h3>
              </div>

              <p class="text-sm text-gray-600 mb-4 leading-relaxed">
                <strong class="text-indigo-600">Tu destino de maestría.</strong> Alcanza la excelencia clínica dominando técnicas de evaluación instrumental VFSS y FEES.
              </p>

              <div class="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="font-semibold">30h académicas</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                  <span class="font-semibold">Casos prácticos</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  <span class="font-semibold">VFSS y FEES</span>
                </div>
                <div class="flex items-center gap-2 text-gray-700">
                  <svg class="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  <span class="font-semibold">Diploma</span>
                </div>
              </div>

              <button @click="toggleCourse('evaluacion')"
                class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-700 text-white px-4 py-3 rounded-full font-bold text-sm">
                {{ expandedCourse === 'evaluacion' ? 'Ocultar' : 'Ver' }} Temario
                <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'evaluacion' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              <div v-show="expandedCourse === 'evaluacion'" class="mt-4 bg-indigo-50 rounded-xl p-4 border-2 border-indigo-200">
                <h4 class="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
                  <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                  </svg>
                  Módulos:
                </h4>
                <ul class="space-y-2">
                  <li v-for="(item, index) in courseContent.evaluacion" :key="index" class="flex items-start gap-2 text-gray-700 text-xs">
                    <span class="flex-shrink-0 w-5 h-5 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {{ index + 1 }}
                    </span>
                    <span class="leading-relaxed">{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="flex justify-center mt-6">
              <div class="text-4xl animate-bounce">🎉</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección: Paquete Completo (Kit de Viajero) -->
    <section class="py-20 bg-gradient-to-br from-purple-900 via-pink-900 to-purple-900 relative overflow-hidden">
      <!-- Elementos decorativos -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 container mx-auto px-6">
        <div class="max-w-5xl mx-auto">
          <!-- Título -->
          <div class="text-center mb-12">
            <div class="inline-flex items-center gap-3 mb-6">
              <div class="text-5xl">🎒</div>
              <h2 class="text-4xl md:text-5xl font-black text-white">
                Tu Kit Completo de Viajero
              </h2>
              <div class="text-5xl">🗺️</div>
            </div>
            <p class="text-xl text-pink-200">
              Adquiere la ruta completa y obtén acceso inmediato a todo tu equipamiento de aprendizaje
            </p>
          </div>

          <!-- Card del paquete (diseño tipo maleta/kit) -->
          <div class="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-500">
            <div class="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 p-6 text-center">
              <div class="text-white">
                <div class="text-6xl mb-4">💼</div>
                <h3 class="text-3xl font-black mb-2">RUTA COMPLETA</h3>
                <p class="text-lg opacity-90">Los 3 cursos + bonos exclusivos</p>
              </div>
            </div>

            <div class="p-8 md:p-12">
              <!-- Contenido del paquete -->
              <div class="grid md:grid-cols-2 gap-8 mb-8">
                <!-- Columna 1: Cursos incluidos -->
                <div>
                  <h4 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <span class="text-3xl">📦</span>
                    Incluye:
                  </h4>
                  <div class="space-y-4">
                    <div class="flex items-start gap-3 bg-pink-50 p-4 rounded-xl">
                      <div class="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                      <div>
                        <p class="font-bold text-gray-900">E-Book Deglución y Disfagia</p>
                        <p class="text-sm text-gray-600">124 páginas • Descarga inmediata</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3 bg-purple-50 p-4 rounded-xl">
                      <div class="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                      <div>
                        <p class="font-bold text-gray-900">Rehabilitación de Disfagia I & II</p>
                        <p class="text-sm text-gray-600">30-35h • 6 semanas • Videos HD</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3 bg-indigo-50 p-4 rounded-xl">
                      <div class="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                      <div>
                        <p class="font-bold text-gray-900">Evaluación de la Deglución</p>
                        <p class="text-sm text-gray-600">30h • VFSS y FEES • Diploma</p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Columna 2: Beneficios exclusivos -->
                <div>
                  <h4 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <span class="text-3xl">🎁</span>
                    Bonos Exclusivos:
                  </h4>
                  <div class="space-y-4">
                    <div class="flex items-start gap-3">
                      <div class="flex-shrink-0 text-2xl">⭐</div>
                      <div>
                        <p class="font-bold text-gray-900">Acceso Ilimitado de por Vida</p>
                        <p class="text-sm text-gray-600">Sin vencimiento, aprende a tu ritmo</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <div class="flex-shrink-0 text-2xl">📱</div>
                      <div>
                        <p class="font-bold text-gray-900">Acceso Multi-dispositivo</p>
                        <p class="text-sm text-gray-600">PC, tablet, móvil - donde quieras</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <div class="flex-shrink-0 text-2xl">🏅</div>
                      <div>
                        <p class="font-bold text-gray-900">Certificados Profesionales</p>
                        <p class="text-sm text-gray-600">Por cada curso completado</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <div class="flex-shrink-0 text-2xl">💬</div>
                      <div>
                        <p class="font-bold text-gray-900">Soporte Especializado</p>
                        <p class="text-sm text-gray-600">Comunidad y mentoría continua</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <div class="flex-shrink-0 text-2xl">🔄</div>
                      <div>
                        <p class="font-bold text-gray-900">Actualizaciones Gratuitas</p>
                        <p class="text-sm text-gray-600">Contenido nuevo sin costo adicional</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Precio y CTAs -->
              <div class="border-t-4 border-dashed border-gray-200 pt-8">
                <div class="text-center mb-8">
                  <div class="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-full font-bold text-lg mb-4">
                    🎯 OFERTA ESPECIAL: RUTA COMPLETA
                  </div>
                  <div class="flex items-center justify-center gap-4 mb-4">
                    <span class="text-3xl md:text-4xl text-gray-400 line-through">Precio individual</span>
                    <span class="text-5xl md:text-6xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                      AHORRA 40%
                    </span>
                  </div>
                  <p class="text-gray-600 text-lg">
                    Invierte en tu desarrollo profesional con un solo pago
                  </p>
                </div>

                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://pay.hotmart.com/K103401358X?off=fgqt7ns8" target="_blank" rel="noopener noreferrer"
                    class="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white px-10 py-5 rounded-full text-xl font-black hover:from-pink-700 hover:via-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1">
                    <span class="text-2xl">🚀</span>
                    Comenzar Mi Ruta Completa
                    <svg class="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </a>

                  <NuxtLink to="/courses"
                    class="inline-flex items-center justify-center gap-3 bg-white text-purple-600 border-3 border-purple-300 px-10 py-5 rounded-full text-xl font-bold hover:bg-purple-50 hover:border-purple-500 transition-all duration-300 shadow-lg">
                    Ver Cursos Individuales
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Trust badges -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center text-white">
            <div>
              <div class="text-4xl mb-2">🔒</div>
              <p class="font-bold">Pago Seguro</p>
            </div>
            <div>
              <div class="text-4xl mb-2">✅</div>
              <p class="font-bold">Garantía 100%</p>
            </div>
            <div>
              <div class="text-4xl mb-2">⚡</div>
              <p class="font-bold">Acceso Inmediato</p>
            </div>
            <div>
              <div class="text-4xl mb-2">🌟</div>
              <p class="font-bold">+2000 Estudiantes</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección: ¿Por qué seguir esta ruta? -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              ¿Por Qué Seguir Esta Ruta?
            </h2>
            <p class="text-xl text-gray-600">
              Un camino estructurado diseñado para tu éxito profesional
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-2xl shadow-lg border-2 border-pink-200">
              <div class="text-5xl mb-4">🎯</div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Progresión Lógica</h3>
              <p class="text-gray-700 leading-relaxed">
                Cada curso se construye sobre el anterior, asegurando que domines los fundamentos antes de avanzar a técnicas más complejas.
              </p>
            </div>

            <div class="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl shadow-lg border-2 border-purple-200">
              <div class="text-5xl mb-4">📊</div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Basado en Evidencia</h3>
              <p class="text-gray-700 leading-relaxed">
                Todo el contenido está respaldado por investigación científica actualizada y mejores prácticas clínicas internacionales.
              </p>
            </div>

            <div class="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-2xl shadow-lg border-2 border-indigo-200">
              <div class="text-5xl mb-4">👩‍⚕️</div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Aplicación Inmediata</h3>
              <p class="text-gray-700 leading-relaxed">
                Aprende técnicas y protocolos que puedes implementar directamente en tu práctica clínica desde el primer día.
              </p>
            </div>

            <div class="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl shadow-lg border-2 border-blue-200">
              <div class="text-5xl mb-4">🏆</div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Reconocimiento Profesional</h3>
              <p class="text-gray-700 leading-relaxed">
                Obtén certificaciones que respaldan tu expertise y te destacan como especialista en rehabilitación de la deglución.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-16 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white text-center">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <div class="text-6xl mb-6">🧭</div>
          <h2 class="text-3xl md:text-5xl font-black mb-6">
            ¿Listo para Comenzar tu Viaje?
          </h2>
          <p class="text-xl md:text-2xl mb-10 text-pink-100">
            Miles de profesionales ya han recorrido esta ruta. Es tu turno de alcanzar la maestría en rehabilitación de la deglución.
          </p>
          <div class="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="https://pay.hotmart.com/K103401358X?off=fgqt7ns8" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 bg-white text-purple-600 px-10 py-5 rounded-full text-xl font-black hover:bg-pink-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2">
              <span class="text-2xl">🚀</span>
              Comprar Ruta Completa
              <svg class="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>

            <NuxtLink to="/courses"
              class="inline-flex items-center justify-center gap-3 bg-purple-900 bg-opacity-50 backdrop-blur-sm text-white border-2 border-white px-10 py-5 rounded-full text-xl font-bold hover:bg-opacity-70 transition-all duration-300">
              Explorar Cursos Individuales
            </NuxtLink>
          </div>

          <!-- Stats finales -->
          <div class="grid grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
            <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6">
              <div class="text-4xl font-black mb-2">300+</div>
              <div class="text-sm uppercase tracking-wide opacity-90">Profesionales Formados</div>
            </div>
            <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6">
              <div class="text-4xl font-black mb-2">7</div>
              <div class="text-sm uppercase tracking-wide opacity-90">Países Alcanzados</div>
            </div>
            <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6">
              <div class="text-4xl font-black mb-2">95%</div>
              <div class="text-sm uppercase tracking-wide opacity-90">Satisfacción</div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Estado de los desplegables
const expandedCourse = ref(null)

const toggleCourse = (courseId) => {
  expandedCourse.value = expandedCourse.value === courseId ? null : courseId
}

// Temario de cada curso
const courseContent = {
  ebook: [
    'Dominio de técnicas especializadas',
    'Gestión de riesgos en deglución',
    'Efectividad clínica en tratamientos',
    'Ejercicios prácticos aplicados',
    'Protocolos de evaluación actualizados'
  ],
  rehabilitacion: [
    'Ejercicios de rehabilitación de la deglución',
    'Uso de tecnología asociada a la rehabilitación',
    'Programa de ejercicios funcionales',
    'Uso de espesantes y modificaciones alimentarias',
    'Maniobras deglutorias y estrategias compensatorias'
  ],
  evaluacion: [
    'Anatomía y Fisiología de la Deglución',
    'Evaluación Clínica Estructurada',
    'Videofluoroscopía de la Deglución (VFSS)',
    'Evaluación Endoscópica (FEES)',
    'Evaluaciones Complementarias',
    'Casos Clínicos y Práctica Avanzada'
  ]
}

// SEO Meta
useSeoMeta({
  title: 'Ruta de Rehabilitación de la Deglución | Programa Completo | FONOCAROH',
  description: 'Sigue nuestra ruta estructurada de aprendizaje en rehabilitación de la deglución. Desde fundamentos hasta maestría clínica: E-Book, Rehabilitación y Evaluación. 85+ horas académicas con certificación profesional.',
  keywords: 'ruta rehabilitación deglución, programa deglución completo, curso disfagia secuencial, formación deglución estructurada, certificación evaluación deglución, VFSS FEES curso, rehabilitación disfagia profesional',
  ogTitle: 'Ruta Completa de Rehabilitación de la Deglución | FONOCAROH',
  ogDescription: 'Programa estructurado de 3 niveles: E-Book fundamentos, Rehabilitación avanzada y Evaluación instrumental. 85+ horas con acceso ilimitado.',
  ogImage: '/img/cursos/deglucion/ruta-rehabilitacion-deglucion-og.jpg',
  ogUrl: 'https://fonocaroh.com/ruta-rehabilitacion-deglucion',
  twitterTitle: 'Ruta de Rehabilitación de la Deglución - Programa Completo',
  twitterDescription: '3 niveles de formación: Fundamentos → Rehabilitación → Evaluación. 85+ horas académicas.',
  twitterImage: '/img/cursos/deglucion/ruta-rehabilitacion-deglucion-twitter.jpg',
  twitterCard: 'summary_large_image'
})

// Structured Data
useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://fonocaroh.com/ruta-rehabilitacion-deglucion'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "EducationalOccupationalProgram",
        "name": "Ruta de Rehabilitación de la Deglución",
        "description": "Programa estructurado de formación en rehabilitación de la deglución desde fundamentos hasta evaluación instrumental avanzada",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "hasCourse": [
          {
            "@type": "Course",
            "name": "E-Book Deglución y Disfagia",
            "description": "Fundamentos teóricos de la deglución",
            "courseCode": "NIVEL-1"
          },
          {
            "@type": "Course",
            "name": "Rehabilitación de la Deglución I & II",
            "description": "Técnicas avanzadas de rehabilitación",
            "courseCode": "NIVEL-2",
            "timeRequired": "PT35H"
          },
          {
            "@type": "Course",
            "name": "Especialización en Evaluación de la Deglución",
            "description": "Evaluación instrumental VFSS y FEES",
            "courseCode": "NIVEL-3",
            "timeRequired": "PT30H"
          }
        ],
        "educationalCredentialAwarded": "Certificación Profesional en Rehabilitación de la Deglución",
        "timeToComplete": "P12W",
        "occupationalCredentialAwarded": {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "Certificación Profesional"
        }
      })
    }
  ]
})

// Animaciones del camino al hacer scroll
onMounted(() => {
  // Animar el path SVG
  const path = document.getElementById('learningPath')
  if (path) {
    const pathLength = path.getTotalLength()
    path.style.strokeDasharray = pathLength
    path.style.strokeDashoffset = pathLength

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 3s ease-in-out'
          path.style.strokeDashoffset = '0'
        }
      })
    }, { threshold: 0.2 })

    observer.observe(path)
  }

  // Animar estaciones secuencialmente
  const animateStations = () => {
    setTimeout(() => {
      // Estación 1
      document.querySelectorAll('.station-1, .station-1-marker, .station-1-card').forEach(el => {
        el.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    }, 1000)

    setTimeout(() => {
      // Estación 2
      document.querySelectorAll('.station-2, .station-2-marker, .station-2-card').forEach(el => {
        el.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    }, 2500)

    setTimeout(() => {
      // Estación 3
      document.querySelectorAll('.station-3, .station-3-marker, .station-3-card').forEach(el => {
        el.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    }, 4000)
  }

  // Observar cuando el camino entra en viewport
  const pathObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStations()
        pathObserver.disconnect()
      }
    })
  }, { threshold: 0.1 })

  const pathSection = document.querySelector('#learningPath')
  if (pathSection) {
    pathObserver.observe(pathSection)
  }
})
</script>

<style scoped>
@keyframes blob {
  0%, 100% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-200 {
  animation-delay: 0.2s;
}

.station-marker,
.station-card {
  transform: translateY(50px);
}

/* Scroll suave */
html {
  scroll-behavior: smooth;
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
