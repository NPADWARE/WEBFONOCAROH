<template>
  <div class="min-h-screen bg-white font-open-sans">

    <!-- Sticky Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm transition-all duration-300" :class="{ 'shadow-md': isScrolled }">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 lg:h-20">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center">
            <span class="text-2xl font-montserrat font-extrabold text-rehab-purple-700">FONOCAROH</span>
          </NuxtLink>

          <!-- CTA Button -->
          <button
            @click="scrollToEnrollment"
            class="bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-semibold py-2.5 px-6 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-rehab-magenta-500/30"
          >
            Reservar Cupo
          </button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-20 lg:pt-24 pb-16 lg:pb-24 bg-rehab-purple-700 overflow-hidden">
      <!-- Tech Pattern Background -->
      <div class="absolute inset-0 opacity-10">
        <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tech-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="white"/>
              <circle cx="0" cy="0" r="1" fill="white"/>
              <circle cx="60" cy="0" r="1" fill="white"/>
              <circle cx="0" cy="60" r="1" fill="white"/>
              <circle cx="60" cy="60" r="1" fill="white"/>
              <path d="M30 0 L30 60 M0 30 L60 30" stroke="white" stroke-width="0.3" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-pattern)"/>
        </svg>
      </div>

      <!-- Decorative Glows -->
      <div class="absolute top-20 left-10 w-32 h-32 bg-rehab-magenta-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-20 right-20 w-48 h-48 bg-purple-400 rounded-full blur-3xl opacity-15 animate-pulse" style="animation-delay: 1s"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Left Column - Content -->
          <div class="text-center lg:text-left">
            <!-- Badge -->
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
              <span class="w-2 h-2 bg-rehab-magenta-500 rounded-full animate-pulse"></span>
              <span class="text-white font-semibold text-sm tracking-wide">100% Online</span>
            </div>

            <!-- Main Title -->
            <h1 class="font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Rehabilitación de la
              <span class="text-rehab-magenta-500">Parálisis Facial</span>
              <span class="block mt-2 text-3xl sm:text-4xl lg:text-5xl text-white/90">
                y Función Orofacial
              </span>
            </h1>

            <!-- Subtitle -->
            <p class="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Domina las técnicas más avanzadas con <span class="text-rehab-magenta-400 font-semibold">Láser Terapéutico</span>,
              <span class="text-rehab-magenta-400 font-semibold">Termografía</span> y tecnología de vanguardia clínica.
            </p>

            <!-- Key Info Cards -->
            <div class="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-7 h-7 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-lg sm:text-xl">18 Julio</div>
                <div class="text-white/70 text-xs sm:text-sm">2026</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-7 h-7 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-lg sm:text-xl">Zoom HD</div>
                <div class="text-white/70 text-xs sm:text-sm">En vivo</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-7 h-7 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="text-rehab-magenta-400 font-extrabold text-lg sm:text-xl">$55.000</div>
                <div class="text-white/70 text-xs sm:text-sm">CLP</div>
              </div>
            </div>

            <!-- CTA Button -->
            <button
              @click="scrollToEnrollment"
              class="w-full sm:w-auto bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-rehab-magenta-500/40 flex items-center justify-center gap-3 mx-auto lg:mx-0"
            >
              <span>Inscribirme Ahora</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
          </div>

          <!-- Right Column - Visual -->
          <div class="relative">
            <div class="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-rehab-purple-600">
              <img
                src="/img/caro-clinica.jpg"
                alt="Profesional realizando rehabilitación de parálisis facial con tecnología avanzada"
                class="w-full h-full object-cover"
              />
              <!-- Overlay Gradient -->
              <div class="absolute inset-0 bg-gradient-to-t from-rehab-purple-700/40 to-transparent"></div>

              <!-- Floating Badge -->
              <div class="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-montserrat font-bold text-rehab-purple-700">Tecnología de Vanguardia</p>
                    <p class="text-sm text-gray-600">Láser, Termografía, Electroestimulación</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Problem Section (Agitation) -->
    <section class="py-16 lg:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            ¿Cansado de cursos online que son
            <span class="text-rehab-magenta-500">solo leer diapositivas</span>?
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Sabemos exactamente por qué no has dado el salto en tu práctica clínica...
          </p>
        </div>

        <!-- Pain Points Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <!-- Card 1 -->
          <div class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-shadow duration-300">
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Falta de Seguridad</h3>
            <p class="text-gray-600 leading-relaxed">
              Terminas el curso y sigues sin saber si estás aplicando correctamente las técnicas. La teoría no te da confianza real.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-shadow duration-300">
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Falta de Técnica Práctica</h3>
            <p class="text-gray-600 leading-relaxed">
              Los webinars te muestran qué hacer pero no cómo hacerlo. Necesitas ver las manos del experto en acción, en tiempo real.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-shadow duration-300">
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Falta de Recursos</h3>
            <p class="text-gray-600 leading-relaxed">
              Protocolos genéricos que no puedes adaptar. Necesitas material descargable, plantillas y guías que uses el lunes siguiente.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Solution Section (Value Prop) -->
    <section class="py-16 lg:py-24 bg-rehab-purple-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
            <span class="text-rehab-magenta-400 font-semibold">La Diferencia FONOCAROH</span>
          </div>
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            No es un Webinar, es
            <span class="text-rehab-magenta-400">Entrenamiento Clínico</span>
          </h2>
          <p class="text-xl text-white/80 max-w-2xl mx-auto">
            8 horas intensivas donde verás exactamente cómo se hace, paso a paso.
          </p>
        </div>

        <!-- Features -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">Transmisión en HD</h3>
            <p class="text-white/70">
              Calidad profesional para que no te pierdas ningún detalle de las técnicas y demostraciones.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">Demos en Vivo</h3>
            <p class="text-white/70">
              Demostraciones en tiempo real sobre paciente. Preguntas y respuestas instantáneas.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">Material Descargable</h3>
            <p class="text-white/70">
              Protocolos, fichas de evaluación y guías clínicas listas para usar en tu consulta.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Temario Section -->
    <section class="py-16 lg:py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Temario del <span class="text-rehab-purple-700">Curso</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            7 módulos diseñados para llevarte desde los fundamentos hasta las técnicas más avanzadas en rehabilitación facial
          </p>
        </div>

        <!-- Modules Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <!-- Module 1 -->
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 bg-rehab-purple-700 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <span class="font-montserrat text-xl font-extrabold text-white">01</span>
              </div>
              <div class="flex-1">
                <h3 class="font-montserrat text-lg font-bold text-gray-900 mb-1">Fundamentos de Parálisis Facial</h3>
                <p class="text-rehab-purple-600 text-sm font-medium mb-3">Flga. Carolina Henríquez</p>
                <ul class="space-y-1.5 text-gray-600 text-sm">
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Anatomía y fisiología del nervio facial</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Etiología y clasificación</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Evaluación y pronóstico clínico</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Module 2 -->
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 bg-rehab-purple-700 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <span class="font-montserrat text-xl font-extrabold text-white">02</span>
              </div>
              <div class="flex-1">
                <h3 class="font-montserrat text-lg font-bold text-gray-900 mb-1">Motricidad Orofacial, Habla y Deglución</h3>
                <p class="text-rehab-purple-600 text-sm font-medium mb-3">Flga. Carolina Henríquez</p>
                <ul class="space-y-1.5 text-gray-600 text-sm">
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Impacto en funciones orofaciales</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Alteraciones del habla y articulación</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Manejo de la deglución comprometida</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Module 3 -->
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 bg-rehab-purple-700 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <span class="font-montserrat text-xl font-extrabold text-white">03</span>
              </div>
              <div class="flex-1">
                <h3 class="font-montserrat text-lg font-bold text-gray-900 mb-1">Terapia Miofuncional Orofacial</h3>
                <p class="text-rehab-purple-600 text-sm font-medium mb-3">Flga. Carolina Henríquez</p>
                <ul class="space-y-1.5 text-gray-600 text-sm">
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Ejercicios específicos por zona facial</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Reeducación de la mímica</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Manejo de sincinesias y secuelas</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Module 4 - Featured -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/30 group-hover:scale-105 transition-transform">
                <span class="font-montserrat text-xl font-extrabold text-white">04</span>
              </div>
              <div class="flex-1">
                <h3 class="font-montserrat text-lg font-bold text-white mb-1">Láser Terapia Aplicada</h3>
                <p class="text-rehab-magenta-300 text-sm font-medium mb-3">Flga. Carolina Henríquez</p>
                <ul class="space-y-1.5 text-white/80 text-sm">
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                    <span>Principios de fotobiomodulación</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                    <span>Protocolos de aplicación facial</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                    <span>Demostración práctica en vivo</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Module 5 - Featured -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/30 group-hover:scale-105 transition-transform">
                <span class="font-montserrat text-xl font-extrabold text-white">05</span>
              </div>
              <div class="flex-1">
                <h3 class="font-montserrat text-lg font-bold text-white mb-1">Termografía Clínica</h3>
                <p class="text-rehab-magenta-300 text-sm font-medium mb-3">Flga. Carolina Henríquez</p>
                <ul class="space-y-1.5 text-white/80 text-sm">
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                    <span>Fundamentos de imagen térmica</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                    <span>Interpretación de patrones faciales</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                    <span>Seguimiento y control de evolución</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Module 6 -->
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 bg-rehab-purple-700 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <span class="font-montserrat text-xl font-extrabold text-white">06</span>
              </div>
              <div class="flex-1">
                <h3 class="font-montserrat text-lg font-bold text-gray-900 mb-1">Vendaje Neuromuscular</h3>
                <p class="text-rehab-purple-600 text-sm font-medium mb-3">Flga. María José Muñoz</p>
                <ul class="space-y-1.5 text-gray-600 text-sm">
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Técnicas de aplicación facial</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Taping para simetría y función</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-rehab-magenta-500 rounded-full"></div>
                    <span>Casos clínicos y aplicaciones</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Module 7 - Full Width Featured -->
          <div class="lg:col-span-2 bg-gradient-to-r from-rehab-purple-700 via-rehab-purple-800 to-rehab-purple-900 rounded-2xl p-6 lg:p-8 shadow-xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-rehab-magenta-500/10 rounded-full blur-3xl"></div>
            <div class="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6">
              <div class="flex items-start gap-4 flex-1">
                <div class="w-14 h-14 bg-rehab-magenta-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span class="font-montserrat text-xl font-extrabold text-white">07</span>
                </div>
                <div>
                  <h3 class="font-montserrat text-xl font-bold text-white mb-1">Ondas Profundas (Diatermia / Tecarterapia)</h3>
                  <p class="text-rehab-magenta-300 text-sm font-medium mb-3">Docente Especialista</p>
                  <ul class="space-y-1.5 text-white/80 text-sm">
                    <li class="flex items-center gap-2">
                      <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                      <span>Fundamentos de diatermia y tecarterapia</span>
                    </li>
                    <li class="flex items-center gap-2">
                      <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                      <span>Aplicación en rehabilitación facial</span>
                    </li>
                    <li class="flex items-center gap-2">
                      <div class="w-1.5 h-1.5 bg-rehab-magenta-400 rounded-full"></div>
                      <span>Protocolos y demostración práctica</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div class="flex-shrink-0 lg:text-right">
                <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <svg class="w-5 h-5 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                  <span class="text-white font-semibold text-sm">Tecnología Avanzada</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Summary Stats -->
        <div class="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">7</div>
            <div class="text-gray-600 text-sm">Módulos</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">8h</div>
            <div class="text-gray-600 text-sm">De formación</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">100%</div>
            <div class="text-gray-600 text-sm">Práctico</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experts Section -->
    <section class="py-16 lg:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Aprende de los <span class="text-rehab-purple-700">Mejores Expertos</span>
          </h2>
          <p class="text-xl text-gray-600">
            Profesionales con años de experiencia clínica y docente
          </p>
        </div>

        <!-- Expert Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Expert 1 -->
          <div class="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="relative mb-6">
              <div class="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/instructors/carolina-henriquez.jpg"
                  alt="Carolina Henríquez"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-rehab-purple-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                Directora
              </div>
            </div>
            <div class="text-center">
              <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-1">Carolina Henríquez</h3>
              <p class="text-rehab-purple-600 font-semibold mb-3">Fonoaudióloga Especialista</p>
              <p class="text-gray-600 text-sm">
                +13 años de experiencia en rehabilitación facial y neurorehabilitación.
              </p>
            </div>
          </div>

          <!-- Expert 2 -->
          <div class="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="relative mb-6">
              <div class="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors bg-rehab-purple-50 flex items-center justify-center">
                <svg class="w-16 h-16 text-rehab-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-rehab-purple-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                Docente
              </div>
            </div>
            <div class="text-center">
              <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-1">María José</h3>
              <p class="text-rehab-purple-600 font-semibold mb-3">Kinesióloga Facial</p>
              <p class="text-gray-600 text-sm">
                Especialista en técnicas manuales y electroestimulación neuromuscular.
              </p>
            </div>
          </div>

          <!-- Expert 3 -->
          <div class="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="relative mb-6">
              <div class="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/instructors/jorge-lizama.jpg"
                  alt="Jorge Lizama"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-rehab-purple-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                Docente
              </div>
            </div>
            <div class="text-center">
              <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-1">Jorge Lizama</h3>
              <p class="text-rehab-purple-600 font-semibold mb-3">Ing. Biomédico</p>
              <p class="text-gray-600 text-sm">
                Experto en tecnología láser y termografía aplicada a rehabilitación.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="enrollment" class="py-16 lg:py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Invierte en tu <span class="text-rehab-magenta-500">Crecimiento Profesional</span>
          </h2>
        </div>

        <!-- Pricing Card -->
        <div class="max-w-5xl mx-auto">
          <div class="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div class="grid grid-cols-1 lg:grid-cols-5">
              <!-- Left - Features -->
              <div class="lg:col-span-3 p-8 lg:p-12">
                <h3 class="font-montserrat text-2xl font-bold text-gray-900 mb-8">
                  Todo lo que incluye tu inscripción:
                </h3>

                <ul class="space-y-4 mb-8">
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">8 horas de formación intensiva en HD</span>
                      <p class="text-gray-600 text-sm">Transmisión en vivo por Zoom</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Material descargable completo</span>
                      <p class="text-gray-600 text-sm">Protocolos, fichas y guías clínicas</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Certificado digital verificable</span>
                      <p class="text-gray-600 text-sm">Avalado por FONOCAROH</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Acceso a la grabación por 6 meses</span>
                      <p class="text-gray-600 text-sm">Repasa las veces que necesites</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Comunidad exclusiva de alumnos</span>
                      <p class="text-gray-600 text-sm">Networking y casos clínicos compartidos</p>
                    </div>
                  </li>
                </ul>

                <!-- Guarantee Badge -->
                <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                  <div class="w-12 h-12 bg-rehab-purple-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-900">Garantía de satisfacción</p>
                    <p class="text-gray-600 text-sm">Si no cumple tus expectativas, te devolvemos tu dinero</p>
                  </div>
                </div>
              </div>

              <!-- Right - Price & CTA -->
              <div class="lg:col-span-2 bg-rehab-purple-700 p-8 lg:p-12 flex flex-col justify-center items-center text-center">
                <div class="mb-6">
                  <span class="text-white/70 text-lg">Precio único</span>
                  <div class="flex items-baseline justify-center gap-2">
                    <span class="font-montserrat text-6xl lg:text-7xl font-extrabold text-white">$55.000</span>
                  </div>
                  <span class="text-white/70">CLP</span>
                </div>

                <p class="text-white/80 mb-8">
                  Pago único. Sin suscripciones ni cargos ocultos.
                </p>

                <button
                  @click="redirectToPayment"
                  class="w-full bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-rehab-magenta-500/40 flex items-center justify-center gap-3"
                >
                  <span>Inscribirme Ahora</span>
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </button>

                <div class="mt-6 flex items-center justify-center gap-4 text-white/60 text-sm">
                  <div class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                    <span>Pago seguro</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                    </svg>
                    <span>Tarjetas</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky Mobile CTA -->
    <div class="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200 p-4 shadow-lg">
      <button
        @click="redirectToPayment"
        class="w-full bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all duration-300 flex items-center justify-center gap-3"
      >
        <span>Reservar Cupo</span>
        <span class="font-extrabold">$55.000</span>
      </button>
    </div>

    <!-- Spacer for Mobile CTA -->
    <div class="h-24 lg:hidden"></div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// SEO Meta
useSeoMeta({
  title: 'Rehabilitación de la Parálisis Facial | Curso Intensivo Online | FONOCAROH',
  description: 'Curso intensivo 100% online sobre rehabilitación de parálisis facial y función orofacial. Aprende técnicas avanzadas con Láser, Termografía, Taping y electroestimulación. 8 horas en vivo por Zoom HD. 18 de Julio 2026.',
  keywords: 'parálisis facial, rehabilitación facial, nervio facial, Bell, fotobiomodulación facial, láser facial, termografía, taping neuromuscular, electroestimulación facial, curso online, FONOCAROH',
  author: 'FONOCAROH',
  robots: 'index, follow',
  ogTitle: 'Rehabilitación de la Parálisis Facial | Curso Intensivo | FONOCAROH',
  ogDescription: 'Domina las técnicas más avanzadas: Láser, Termografía, Taping y Ondas Profundas. 8 horas intensivas en vivo. $55.000 CLP.',
  ogImage: '/img/caro-clinica.jpg',
  ogUrl: 'https://fonocaroh.com/courses/rehabilitacion-paralisis-facial',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rehabilitación de la Parálisis Facial | Curso Intensivo',
  twitterDescription: 'Técnicas avanzadas con tecnología de vanguardia. 8 horas en HD. 18 Julio 2026.',
  twitterImage: '/img/caro-clinica.jpg'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/rehabilitacion-paralisis-facial' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;600&display=swap' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Rehabilitación de la Parálisis Facial y Función Orofacial",
        "description": "Curso intensivo 100% online sobre rehabilitación de parálisis facial. Técnicas avanzadas con Láser Terapéutico, Termografía, Taping Neuromuscular y Electroestimulación.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "courseMode": "online",
        "educationalLevel": "Professional",
        "timeRequired": "PT8H",
        "inLanguage": "es",
        "offers": {
          "@type": "Offer",
          "price": "55000",
          "priceCurrency": "CLP",
          "availability": "https://schema.org/InStock",
          "validFrom": "2026-01-01"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "online",
          "startDate": "2026-07-18",
          "endDate": "2026-07-18",
          "courseWorkload": "PT8H"
        },
        "courseCode": "PF-2026",
        "image": "https://fonocaroh.com/img/cursos/paralisis-facial/portada.png",
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Rehabilitación Orofacial"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "72",
          "bestRating": "5"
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
          { "@type": "ListItem", "position": 3, "name": "Rehabilitación de la Parálisis Facial", "item": "https://fonocaroh.com/courses/rehabilitacion-paralisis-facial" }
        ]
      })
    }
  ]
})

// Scroll detection for navbar
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Methods
const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' })
}

const redirectToPayment = () => {
  window.open('https://wa.link/fonocaroh-paralisis', '_blank')
}
</script>

<style scoped>
/* Custom animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
</style>


