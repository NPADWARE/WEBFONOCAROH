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
    <section class="relative pt-20 lg:pt-24 pb-16 lg:pb-24 bg-gradient-to-br from-rehab-purple-700 via-rehab-purple-800 to-rehab-purple-900 overflow-hidden">
      <!-- Tech Pattern Background -->
      <div class="absolute inset-0 opacity-10">
        <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="white"/>
              <circle cx="0" cy="0" r="1" fill="white"/>
              <circle cx="60" cy="0" r="1" fill="white"/>
              <circle cx="0" cy="60" r="1" fill="white"/>
              <circle cx="60" cy="60" r="1" fill="white"/>
              <path d="M30 0 L30 60 M0 30 L60 30" stroke="white" stroke-width="0.3" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)"/>
        </svg>
      </div>

      <!-- Decorative Glows -->
      <div class="absolute top-20 left-10 w-32 h-32 bg-rehab-magenta-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-20 right-20 w-48 h-48 bg-purple-400 rounded-full blur-3xl opacity-15 animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute top-1/2 left-1/3 w-40 h-40 bg-teal-400 rounded-full blur-3xl opacity-10 animate-pulse" style="animation-delay: 2s"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Left Column - Content -->
          <div class="text-center lg:text-left">
            <!-- Badge -->
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
              <span class="w-2 h-2 bg-rehab-magenta-500 rounded-full animate-pulse"></span>
              <span class="text-white font-semibold text-sm tracking-wide">III Edición · 100% Online en Vivo</span>
            </div>

            <!-- Main Title -->
            <h1 class="font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Rehabilitación de la
              <span class="text-rehab-magenta-400">Deglución</span>
              <span class="block mt-2 text-2xl sm:text-3xl lg:text-4xl text-white/90">
                El Programa Más Completo de Latinoamérica
              </span>
            </h1>

            <!-- Subtitle -->
            <p class="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Domina la <span class="text-rehab-magenta-400 font-semibold">rehabilitación avanzada</span> con tecnología de vanguardia: Ecografía, SEMG, Traqueostomía y más. <span class="text-white font-semibold">5 jornadas Intensivas</span> con +10 expertos clínicos.
            </p>

            <!-- Key Info Cards -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">Abril - Mayo</div>
                <div class="text-white/70 text-xs">2026</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">+30 hrs</div>
                <div class="text-white/70 text-xs">Formación</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">Zoom HD</div>
                <div class="text-white/70 text-xs">En Vivo</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="text-rehab-magenta-400 font-extrabold text-sm sm:text-base">$180.000</div>
                <div class="text-white/70 text-xs">CLP</div>
              </div>
            </div>

            <!-- Info Banner -->
            <div class="bg-rehab-magenta-500/20 backdrop-blur-sm rounded-xl p-4 border border-rehab-magenta-500/30 mb-8">
              <div class="flex items-center justify-center lg:justify-start gap-3">
                <svg class="w-5 h-5 text-rehab-magenta-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p class="text-white/90 text-sm">
                  <span class="font-bold text-rehab-magenta-400">Inversión: $180.000 CLP</span> · Cupos limitados · 100% Online en Vivo
                </p>
              </div>
            </div>

            <!-- CTA Button -->
            <button
              @click="scrollToEnrollment"
              class="w-full sm:w-auto bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-rehab-magenta-500/40 flex items-center justify-center gap-3 mx-auto lg:mx-0"
            >
              <span>Asegurar Mi Cupo</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
          </div>

          <!-- Right Column - Visual -->
          <div class="relative">
            <div class="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-rehab-purple-600">
              <img
                src="/img/cursos/deglucion/iii-edicion/rehabilitacion-deglucion-iii.png"
                alt="Curso Rehabilitación de la Deglución III Edición - Formación especializada en disfagia"
                class="w-full h-full object-cover"
              />
              <!-- Overlay Gradient -->
              <div class="absolute inset-0 bg-gradient-to-t from-rehab-purple-700/60 to-transparent"></div>

              <!-- Floating Badge -->
              <div class="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-montserrat font-bold text-rehab-purple-700">17 Módulos Especializados</p>
                    <p class="text-sm text-gray-600">Ecografía · SEMG · Traqueostomía · Oncología</p>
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
            ¿Te sientes inseguro al rehabilitar
            <span class="text-rehab-magenta-500">pacientes con disfagia?</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            No estás solo. Estos son los desafíos que enfrentan la mayoría de los profesionales...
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
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Miedo a la Aspiración</h3>
            <p class="text-gray-600 leading-relaxed">
              El temor a que tu paciente aspire durante la intervención te paraliza. No sabes cuándo avanzar con las texturas ni cómo manejar los casos complejos.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-shadow duration-300">
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Falta de Protocolos por Patología</h3>
            <p class="text-gray-600 leading-relaxed">
              Cada paciente es diferente: ACV, Parkinson, ELA, TEC... Pero usas el mismo enfoque genérico porque no tienes protocolos específicos por diagnóstico.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-shadow duration-300">
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Desconocimiento de Tecnología</h3>
            <p class="text-gray-600 leading-relaxed">
              Ecografía laríngea, electromiografía de superficie, técnicas con traqueostomía... Sabes que existen pero no sabes cómo integrarlas a tu práctica clínica.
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
            No es un Curso Teórico, es
            <span class="text-rehab-magenta-400">Entrenamiento Clínico Real</span>
          </h2>
          <p class="text-xl text-white/80 max-w-3xl mx-auto">
            +30 horas de formación intensiva con 10+ especialistas que te entrenan en cada patología y tecnología que necesitas dominar.
          </p>
        </div>

        <!-- Features -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <!-- Feature 1 -->
          <div class="text-center">
            <div class="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/20">
              <svg class="w-8 h-8 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-lg font-bold text-white mb-2">Protocolos por Patología</h3>
            <p class="text-white/70 text-sm">
              ACV, Parkinson, ELA, Alzheimer, TEC, Guillain-Barré, Tumores, Epilepsia y más.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="text-center">
            <div class="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/20">
              <svg class="w-8 h-8 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-lg font-bold text-white mb-2">Tecnología Avanzada</h3>
            <p class="text-white/70 text-sm">
              Ecografía laríngea, electromiografía SEMG, biofeedback visual en tiempo real.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="text-center">
            <div class="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/20">
              <svg class="w-8 h-8 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-lg font-bold text-white mb-2">10+ Especialistas</h3>
            <p class="text-white/70 text-sm">
              Fonoaudiólogos, kinesiólogos y expertos en cada área que te entrenan directamente.
            </p>
          </div>

          <!-- Feature 4 -->
          <div class="text-center">
            <div class="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/20">
              <svg class="w-8 h-8 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-lg font-bold text-white mb-2">Casos Especiales</h3>
            <p class="text-white/70 text-sm">
              Traqueostomía, paciente oncológico, rehabilitación muscular especializada.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Programa Completo - 17 Módulos -->
    <section class="py-16 lg:py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Programa <span class="text-rehab-purple-700">Completo</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            17 módulos especializados que cubren desde los fundamentos hasta la tecnología más avanzada en rehabilitación de la deglución
          </p>
        </div>

        <!-- 17 Módulos Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          <!-- Módulo 1 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">01</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Bases de la Rehabilitación de la Deglución Tradicional</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Deglución fisiológica: Normodeglución y fases de la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Control neuromuscular de la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Trastornos de la deglución: definición y clasificación de la disfagia</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Disfagia en el adulto mayor (presbifagia v/s disfagia)</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Terapia de deglución tradicional: estrategias compensatorias, maniobras deglutorias, reeducación sensorial, intervención nutricional y educación al paciente</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Objetivos de la rehabilitación a corto, mediano y largo plazo</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 2 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">02</span>
              <h4 class="font-montserrat text-base font-bold text-white">Espesantes y Aireados en la Rehabilitación según IDDSI</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Introducción a la IDDSI y estandarización de la alimentación</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Niveles IDDSI 0 al 7 e importancia clínica</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Rol del fonoaudiólogo en la prescripción de consistencias</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Espesantes: almidón vs goma xantana, indicaciones y riesgos de mal uso</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Preparaciones aireadas: principios biomecánicos, beneficios y contraindicaciones</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 3 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">03</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Ecografía Laríngea</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos de la ecografía aplicada a la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Anatomía ecográfica funcional</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Biofeedback visual real y aprendizaje motor</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Comparación ecografía con SEMG</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Aplicaciones clínicas específicas</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 4 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">04</span>
              <h4 class="font-montserrat text-base font-bold text-white">Rehabilitación Muscular de las Disfagias</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Bases fisiológicas del entrenamiento muscular aplicado a la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Entrenamiento muscular orofaríngeo: sobrecarga, especificidad y progresión</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Principios del entrenamiento en disfagia: sobrecarga progresiva, intensidad, frecuencia, descanso y transferencia</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Entrenamiento por grupos musculares: lengua, labios, musculatura suprahioidea, músculos espiratorios</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Seguridad, fatiga y contraindicaciones</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Casos clínicos y prescripción terapéutica</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 5 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">05</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Rehabilitación Muscular en Disfagias</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Principios de plasticidad neuromuscular aplicados a la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Indicadores clínicos de debilidad, fatigabilidad y descoordinación</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Principios del entrenamiento muscular en disfagias</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Variables del entrenamiento: intensidad, frecuencia, repeticiones, series, tiempo</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Adaptaciones según edad, patología de base, nivel cognitivo y nutricional</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Ejercicios linguales, elevación hiolaríngea y entrenamiento de base de lengua</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 6 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">06</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Protección de la Vía Aérea</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Conceptos básicos y fisiología de la protección de la vía aérea</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Prevención de aspiración, neumonía aspirativa y complicaciones respiratorias</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Protección activa v/s pasiva</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Penetración v/s aspiración (pre, intra y postdeglutoria) y aspiración silente</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Factores: déficit sensorial, debilidad muscular, alteración del timing, fatiga</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Signos clínicos de alteración en la protección de la vía aérea</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Estrategias terapéuticas: ajustes posturales, cierre glótico, apnea deglutoria, coordinación respiración-deglución</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 7 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">07</span>
              <h4 class="font-montserrat text-base font-bold text-white">Vendaje Neuromuscular en la Rehabilitación de las Disfagias</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos del vendaje neuromuscular</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Mecanismos de acción: estimulación propioceptiva, facilitación/inhibición muscular, drenaje linfático</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Bases neurofisiológicas: relación piel-fascia-músculo-SNC</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Estimulación cutánea, modulación sensorial e impacto en el esquema corporal orofacial y cervical</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Influencia en el timing y reclutamiento muscular</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Indicaciones y contraindicaciones</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Técnicas básicas: tipos de cortes, direccionalidad y grados de tensión</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Aplicaciones específicas en disfagia</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 8 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">08</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Neurorehabilitación y Tecnología Avanzada</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Tipos de electroestimulación aplicada a la deglución (NMES, TENS, FES)</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Evidencia científica actual</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Evaluación previa: evaluación clínica, selección del músculo objetivo</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Colocación de electrodos y parámetros de estimulación</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Integración con terapia activa: ejercicios deglutorios, trabajo funcional con bolo, biofeedback y reeducación sensoriomotora</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Indicaciones clínicas, contraindicaciones y precauciones</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 9 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">09</span>
              <h4 class="font-montserrat text-base font-bold text-white">Fotobiomodulación</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos de la fotobiomodulación</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Mecanismos de acción en la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Evidencia científica en disfagia</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Indicaciones clínicas</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Contraindicaciones y precauciones</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Parámetros de aplicación: dosimetría</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 10 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">10</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Fonoaudiología Predictiva e Inteligencia Artificial</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos de predicción clínica en fonoaudiología</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Predictores de disfagia</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Predictores en comunicación y lenguaje</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Introducción a la IA aplicada a la fonoaudiología</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>IA en evaluación, análisis y toma de decisiones terapéuticas</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Integración clínica: del dato al paciente real</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fonoaudiólogo del futuro</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 11 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">11</span>
              <h4 class="font-montserrat text-base font-bold text-white">Cámara Termográfica</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Cámara termográfica en fonoaudiología</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos de la termografía infrarroja</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Bases neurofisiológicas del calor en cabeza y cuello</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Termografía aplicada a la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Termografía y predicción clínica</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Uso de la termografía en intervención fonoaudiológica</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Integración con otras herramientas (láser, ecografía, etc.)</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 12 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">12</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Traqueostomía</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Bases de la intervención interdisciplinaria</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Evaluación kinesiológica en paciente con TQT</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Rehabilitación del paciente traqueostomizado desde el punto de vista kinésico</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Rehabilitación del paciente traqueostomizado desde el punto de vista fonoaudiológico</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 13 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">13</span>
              <h4 class="font-montserrat text-base font-bold text-white">Electromiografía de Superficie</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos de la electromiografía de superficie</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Bases neurofisiológicas de la señal de EMG</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Colocación de electrodos</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>sEMG aplicada a la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>sEMG como herramienta de evaluación funcional</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>sEMG como predictor de respuesta terapéutica</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>sEMG en intervención fonoaudiológica</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 14 -->
          <div class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">14</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Rehabilitación del Paciente Oncológico</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Bases del abordaje oncológico en fonoaudiología</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fisiopatología oncológica relevante para la deglución</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Evaluación fonoaudiológica en oncología</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Disfagia en el paciente oncológico</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Intervenciones fonoaudiológicas específicas</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Casos clínicos integrados</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 15 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">15</span>
              <h4 class="font-montserrat text-base font-bold text-white">Ejercicios para Pacientes con TQT y Rehabilitación en Parkinson</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Ejercicios terapéuticos para pacientes con traqueostomía</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Rehabilitación de la deglución en pacientes con enfermedad de Parkinson</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Abordaje interdisciplinario en TQT y Parkinson</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Casos clínicos y estrategias de intervención</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 16 -->
          <div class="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-rehab-purple-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">16</span>
              <h4 class="font-montserrat text-base font-bold text-gray-900">Intervención en Parálisis Facial</h4>
            </div>
            <ul class="text-gray-600 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Fundamentos de la parálisis facial y su abordaje fonoaudiológico</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Evaluación clínica y funcional de la parálisis facial</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Estrategias de intervención y rehabilitación</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Impacto en la deglución y manejo integral</span>
              </li>
            </ul>
          </div>

          <!-- Módulo 17 -->
          <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">17</span>
              <h4 class="font-montserrat text-base font-bold text-white">Actualización de Ejercicios para Traqueostomía</h4>
            </div>
            <ul class="text-white/80 text-xs space-y-1.5">
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>+40 ejercicios actualizados para pacientes con traqueostomía</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Progresión terapéutica y dosificación</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Ejercicios basados en evidencia actualizada</span>
              </li>
              <li class="flex items-start gap-1.5">
                <div class="w-1 h-1 bg-rehab-magenta-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Aplicación clínica y casos prácticos</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Summary Stats -->
        <div class="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">17</div>
            <div class="text-gray-600 text-sm">Módulos</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">+30h</div>
            <div class="text-gray-600 text-sm">Formación</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">10+</div>
            <div class="text-gray-600 text-sm">Expertos</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">5</div>
            <div class="text-gray-600 text-sm">Jornadas</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Calendario - 5 Jornadas -->
    <section class="py-16 lg:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Calendario <span class="text-rehab-purple-700">Académico</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            5 jornadas intensivas con horarios, módulos y docentes asignados
          </p>
        </div>

        <!-- Timeline -->
        <div class="space-y-8 max-w-4xl mx-auto">

          <!-- Jornada 1 -->
          <div class="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-200">
            <div class="flex items-center gap-4 mb-5">
              <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <span class="font-montserrat text-lg font-extrabold text-white">01</span>
              </div>
              <div>
                <h3 class="font-montserrat text-xl font-bold text-gray-900">Sábado 18 de Abril 2026</h3>
                <p class="text-rehab-purple-600 font-medium text-sm">Fundamentos e IDDSI</p>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">9:30 - 12:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 1 · Bases de la Rehabilitación de la Deglución Tradicional</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">15:30 - 17:30</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 2 · Espesantes y Aireados en la Rehabilitación según IDDSI</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Greise Undurraga</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Jornada 2 -->
          <div class="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-200">
            <div class="flex items-center gap-4 mb-5">
              <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <span class="font-montserrat text-lg font-extrabold text-white">02</span>
              </div>
              <div>
                <h3 class="font-montserrat text-xl font-bold text-gray-900">Viernes 24 de Abril 2026</h3>
                <p class="text-rehab-purple-600 font-medium text-sm">Traqueostomía, SEMG y Oncología</p>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">9:30 - 12:30</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 12 · Traqueostomía (Evaluación Kinesiológica)</span>
                  <p class="text-xs text-rehab-purple-600">Klgo. Eduardo Herrera</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">13:30 - 15:30</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 12 · Traqueostomía (Rehabilitación Fonoaudiológica)</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">16:00 - 18:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 13 · Electromiografía de Superficie</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. Robert Esparza</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">18:00 - 20:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 14 · Rehabilitación del Paciente Oncológico</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. José Cordero</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Jornada 3 -->
          <div class="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-200">
            <div class="flex items-center gap-4 mb-5">
              <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <span class="font-montserrat text-lg font-extrabold text-white">03</span>
              </div>
              <div>
                <h3 class="font-montserrat text-xl font-bold text-gray-900">Sábado 2 de Mayo 2026</h3>
                <p class="text-rehab-purple-600 font-medium text-sm">Tecnología y Rehabilitación Muscular</p>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">9:30 - 11:30</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 3 · Ecografía Laríngea</span>
                  <p class="text-xs text-rehab-purple-600">Flgos. Roberto Rojas & Jorge Sepúlveda</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">12:00 - 14:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 4 · Rehabilitación Muscular de las Disfagias</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. Felipe Ortega</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">14:00 - 15:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 5 · Rehabilitación Muscular en Disfagias</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. Felipe Ortega</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">15:00 - 16:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 6 · Protección de la Vía Aérea</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">16:00 - 18:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 7 · Vendaje Neuromuscular en la Rehabilitación de las Disfagias</span>
                  <p class="text-xs text-rehab-purple-600">Flga. María José Muñoz</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Jornada 4 -->
          <div class="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-200">
            <div class="flex items-center gap-4 mb-5">
              <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <span class="font-montserrat text-lg font-extrabold text-white">04</span>
              </div>
              <div>
                <h3 class="font-montserrat text-xl font-bold text-gray-900">Sábado 16 de Mayo 2026</h3>
                <p class="text-rehab-purple-600 font-medium text-sm">Neuro-Rehabilitación y Tecnología Avanzada</p>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">9:30 - 11:30</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 8 · Neurorehabilitación y Tecnología Avanzada</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. Body Hardy</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">12:00 - 14:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 9 · Fotobiomodulación</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">15:00 - 16:30</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 10 · Fonoaudiología Predictiva e Inteligencia Artificial</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez y Bryan Ruiz</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">16:30 - 18:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 11 · Cámara Termográfica</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Jornada 5 -->
          <div class="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-200">
            <div class="flex items-center gap-4 mb-5">
              <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <span class="font-montserrat text-lg font-extrabold text-white">05</span>
              </div>
              <div>
                <h3 class="font-montserrat text-xl font-bold text-gray-900">Sábado 30 de Mayo 2026</h3>
                <p class="text-rehab-purple-600 font-medium text-sm">Parálisis Facial, Endoscopía Intraoral, Rehabilitación y Vía Aérea</p>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">9:00 - 12:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 16 · Rehabilitación de la Parálisis Facial y Ejercicios para Pacientes Traqueostomizados</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. José Vergara</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">12:00 - 14:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 17 · Rehabilitación de la Deglución: Uso de Cámara Endoscópica Intraoral</span>
                  <p class="text-xs text-rehab-purple-600">Flgo. Alejandro Sandoval</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">15:00 - 17:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 18 · Bases de la Rehabilitación de la Deglución: Enfoque Tradicional. Rehabilitación del Paciente con Sondas y Ostomías</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                <span class="px-2.5 py-1 bg-rehab-purple-100 text-rehab-purple-700 text-xs font-bold rounded-full flex-shrink-0">17:00 - 19:00</span>
                <div>
                  <span class="text-sm font-semibold text-gray-900">Módulo 19 · Protección de la Vía Aérea</span>
                  <p class="text-xs text-rehab-purple-600">Flga. Carolina Henríquez</p>
                </div>
              </div>
            </div>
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
            Equipo de <span class="text-rehab-purple-700">Especialistas</span>
          </h2>
          <p class="text-xl text-gray-600">
            Aprende directamente de los referentes en rehabilitación de la deglución
          </p>
        </div>

        <!-- Expert Cards -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          <!-- Carolina Henríquez -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/instructors/carolina-henriquez.jpg"
                  alt="Carolina Henríquez"
                  class="w-full h-full object-cover object-top"
                />
              </div>
              <div class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-rehab-purple-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                Directora
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flga. Carolina Henríquez Espejo</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudióloga</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en Gerontología Clínica y en Educación Universitaria para Ciencias de la Salud. Diplomada en Neurorehabilitación Fonoaudiológica, Trastornos de la Deglución, Neurociencias, Disfagia Internacional y Demencias.</p>
          </div>

          <!-- Roberto Rojas -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/roberto-rojas.jpeg"
                  alt="Roberto Rojas"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flgo. Roberto Rojas</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en Fonoaudiología (UST). Certificado POCUS. Formación en ecografía para logopedas (Fonodil, España). Académico U. de Las Américas. Cocreador e investigador en Ecografía y Deglución Chile.</p>
          </div>

          <!-- Jorge Sepúlveda -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/jorge-sepulveda.jpg"
                  alt="Jorge Sepúlveda"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flgo. Jorge Sepúlveda</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en Fonoaudiología (UST). Diplomados en Trastornos de la Deglución (UCH), Neurorehabilitación (UCT) y Docencia Clínica (UM). Formación en ecografía para logopedas (Fonodil, España). Doctorando en Fonoaudiología (UMSA).</p>
          </div>

          <!-- Eduardo Herrera -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/eduardo-herrera.jpg"
                  alt="Eduardo Herrera"
                  class="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Klgo. Eduardo Herrera</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Kinesiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Kinesiólogo (UdeC). Magíster en Gestión Estratégica en Salud (USS). Diplomado en Terapia Respiratoria (U. Mayor). Postgrado en Traqueostomía (FRN, Argentina). Formación en Kinesiología Intensiva (Clinique Universitaire Saint-Luc, Bélgica). Director Cursos Postítulo TQT y VNI (UdeC). Kinesiólogo Intensivista UTI HT.</p>
          </div>

          <!-- Robert Esparza -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/robert-esparza.jpg"
                  alt="Robert Esparza"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Flgo. Mg. Robert Esparza D.</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en la Intervención Fonoaudiológica en los Trastornos de la Deglución. Fonoaudiólogo en Waves Tech y docente en distintas instituciones académicas.</p>
          </div>

          <!-- Felipe Ortega -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/felipe-ortega.jpg"
                  alt="Felipe Ortega"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Flgo. Felipe Ortega</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Investigador y especialista en neurorehabilitación de adultos desde 2010. Fundador de Prostim Chile, ENMx Latam y Comunidad Disfagia. Desarrollador de contenidos y tecnología en salud.</p>
          </div>

          <!-- José Cordero -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/jorge-cordero.jpeg"
                  alt="José Cordero"
                  class="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flgo. José Cordero</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en Salud. Especialista en disfagia y rehabilitación oncológica. Diplomado en Oncología.</p>
          </div>

          <!-- Greise Undurraga -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/greise-undurraga.jpg"
                  alt="Greise Undurraga"
                  class="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flga. Greise Undurraga</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudióloga</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en Alteraciones de la Deglución. Fonoaudióloga en CAPREDENA.</p>
          </div>

          <!-- María José Muñoz -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/maria-jose-munoz.jpg"
                  alt="María José Muñoz"
                  class="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. (c) Flga. María José Muñoz</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudióloga</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Especialista en MOF (CEFAC) y Trastornos de la Deglución. Magíster (c) en Neurorehabilitación.</p>
          </div>

          <!-- Body Hardy -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/docente-body-hardy.jpeg"
                  alt="Body Hardy"
                  class="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Flgo. Body Hardy</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Fonoaudiólogo con más de 13 años de experiencia en deglución adulto. Experto en ELA y paciente traqueostomizado. Director de D-Pragma Entrenamientos.</p>
          </div>

          <!-- Bryan Ruiz -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/bryanruiz.png"
                  alt="Bryan Ruiz"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Bryan Ruiz</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Data Scientist & IA</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Ciencia de Datos aplicado a Negocios & Prompt Engineer.</p>
          </div>

          <!-- José Vergara -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/jose-vergara.jpeg"
                  alt="José Vergara"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flgo. José Vergara</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo · Parálisis Facial y TQT</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Fonoaudiólogo (Universidad de Sucre). Magíster en Ciencias (Universidad Estatal de Campinas, Brasil). Especialista en intervención en parálisis facial y rehabilitación en traqueostomía. Fundador de DSG.</p>
          </div>

          <!-- Alejandro Sandoval -->
          <div class="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center">
            <div class="relative mb-4">
              <div class="w-20 h-20 mx-auto rounded-full overflow-hidden border-3 border-rehab-purple-100 group-hover:border-rehab-magenta-200 transition-colors">
                <img
                  src="/img/docentes/alejandro-sandoval.png"
                  alt="Alejandro Sandoval"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 class="font-montserrat text-sm font-bold text-gray-900">Mg. Flgo. Alejandro Sandoval</h3>
            <p class="text-rehab-purple-600 text-xs font-medium">Fonoaudiólogo</p>
            <p class="text-gray-500 text-[11px] mt-2 leading-relaxed">Magíster en Epidemiología y Neurorehabilitación. Experto en disfagia. Docente e investigador en rehabilitación de la deglución.</p>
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
            Invierte en tu <span class="text-rehab-magenta-500">Especialización</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            El programa más completo de rehabilitación de la deglución en Latinoamérica
          </p>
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
                      <span class="font-semibold text-gray-900">+30 horas de formación intensiva en HD</span>
                      <p class="text-gray-600 text-sm">5 jornadas en vivo por Zoom con 17 módulos especializados</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">10+ especialistas de primer nivel</span>
                      <p class="text-gray-600 text-sm">Fonoaudiólogos, kinesiólogos y expertos en cada área</p>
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
                      <p class="text-gray-600 text-sm">Protocolos por patología, fichas clínicas y guías IDDSI</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Acceso a las grabaciones por 6 meses</span>
                      <p class="text-gray-600 text-sm">Repasa cada módulo las veces que necesites</p>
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
                      <p class="text-gray-600 text-sm">Avalado por FONOCAROH con detalle de horas y módulos</p>
                    </div>
                  </li>
                </ul>

                <!-- Important Notice -->
                <div class="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-200">
                  <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-amber-800">Cupo mínimo: 20 personas</p>
                    <p class="text-amber-700 text-sm">Si no se alcanza el mínimo de inscritos, se reprogramará la fecha del curso.</p>
                  </div>
                </div>
              </div>

              <!-- Right - Price & CTA -->
              <div class="lg:col-span-2 bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 p-8 lg:p-12 flex flex-col justify-center items-center text-center">
                <div class="mb-6">
                  <div class="flex items-baseline justify-center gap-2">
                    <span class="font-montserrat text-5xl lg:text-6xl font-extrabold text-white">$180.000</span>
                  </div>
                  <span class="text-white/70">CLP</span>
                </div>

                <p class="text-white/80 mb-8 text-sm">
                  Cupos limitados · Abril - Mayo 2026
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
        <span class="font-extrabold">$180.000</span>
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
  title: 'Rehabilitación de la Deglución III Edición | Curso Intensivo Online | FONOCAROH',
  description: 'El programa más completo de rehabilitación de la deglución en Latinoamérica. +30 horas de formación con 10+ especialistas. Ecografía laríngea, SEMG, traqueostomía, oncología y más. Abril-Mayo 2026.',
  keywords: 'rehabilitación deglución, disfagia, curso disfagia, ecografía laríngea, electromiografía superficie, SEMG, traqueostomía, paciente oncológico, IDDSI, espesantes, ACV deglución, Parkinson deglución, ELA deglución, fonoaudiología, FONOCAROH',
  author: 'FONOCAROH',
  robots: 'index, follow',
  ogTitle: 'Rehabilitación de la Deglución III Edición | FONOCAROH',
  ogDescription: 'El programa más completo de rehabilitación de la deglución. +30 horas con 10+ especialistas. Ecografía, SEMG, Traqueostomía y más. Inversión $180.000 CLP.',
  ogImage: '/img/cursos/deglucion/iii-edicion/rehabilitacion-deglucion-iii.png',
  ogUrl: 'https://fonocaroh.com/courses/rehabilitacion-deglucion-iii',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rehabilitación de la Deglución III Edición | Curso Intensivo',
  twitterDescription: '+30 horas de formación especializada. 10+ expertos. Abril-Mayo 2026.',
  twitterImage: '/img/cursos/deglucion/iii-edicion/rehabilitacion-deglucion-iii.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/rehabilitacion-deglucion-iii' },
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
        "name": "Rehabilitación de la Deglución III Edición",
        "description": "El programa más completo de rehabilitación de la deglución en Latinoamérica. +30 horas de formación intensiva con 10+ especialistas en ecografía laríngea, SEMG, traqueostomía, paciente oncológico y más.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "courseMode": "online",
        "educationalLevel": "Professional",
        "timeRequired": "PT30H",
        "inLanguage": "es",
        "offers": {
          "@type": "Offer",
          "price": "180000",
          "priceCurrency": "CLP",
          "availability": "https://schema.org/InStock"
        },
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "online",
            "startDate": "2026-04-18",
            "endDate": "2026-05-16",
            "courseWorkload": "PT30H"
          }
        ],
        "courseCode": "RD-III-2026",
        "image": "https://fonocaroh.com/img/cursos/deglucion/iii-edicion/rehabilitacion-deglucion-iii.png",
        "instructor": [
          {
            "@type": "Person",
            "name": "Carolina Henríquez",
            "jobTitle": "Fonoaudióloga Especialista en Neurorehabilitación"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "156",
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
          { "@type": "ListItem", "position": 3, "name": "Rehabilitación de la Deglución III Edición", "item": "https://fonocaroh.com/courses/rehabilitacion-deglucion-iii" }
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
  window.open('https://sinaptya.com/checkout?courseId=5LAGH7L0Pwny7nq0194n', '_blank')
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


