<template>
  <div class="min-h-screen bg-white font-open-sans">

    <!-- Sticky Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm transition-all duration-300" :class="{ 'shadow-md': isScrolled }">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 lg:h-20">
          <NuxtLink to="/" class="flex items-center">
            <span class="text-2xl font-montserrat font-extrabold text-rehab-purple-700">FONOCAROH</span>
          </NuxtLink>
          <button
            @click="scrollToEnrollment"
            class="bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-semibold py-2.5 px-6 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-rehab-magenta-500/30"
          >
            Inscribirme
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
            <pattern id="laser-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="2" fill="white"/>
              <circle cx="0" cy="0" r="1" fill="white"/>
              <circle cx="80" cy="0" r="1" fill="white"/>
              <circle cx="0" cy="80" r="1" fill="white"/>
              <circle cx="80" cy="80" r="1" fill="white"/>
              <line x1="0" y1="40" x2="80" y2="40" stroke="white" stroke-width="0.3" opacity="0.4"/>
              <line x1="40" y1="0" x2="40" y2="80" stroke="white" stroke-width="0.3" opacity="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#laser-pattern)"/>
        </svg>
      </div>

      <!-- Decorative Glows -->
      <div class="absolute top-20 left-10 w-32 h-32 bg-rehab-magenta-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-20 right-20 w-48 h-48 bg-purple-400 rounded-full blur-3xl opacity-15 animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute top-1/2 left-1/3 w-24 h-24 bg-red-500 rounded-full blur-2xl opacity-10 animate-pulse" style="animation-delay: 0.5s"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Left Column - Content -->
          <div class="text-center lg:text-left">
            <!-- Badges -->
            <div class="flex flex-wrap gap-3 justify-center lg:justify-start mb-6">
              <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                <span class="text-white font-semibold text-sm">Presencial + Streaming</span>
              </div>
              <div class="inline-flex items-center gap-2 px-3 py-2 bg-rehab-magenta-500/20 backdrop-blur-sm rounded-full border border-rehab-magenta-400/30">
                <span class="text-rehab-magenta-300 font-semibold text-sm">2 Sábados Intensivos</span>
              </div>
            </div>

            <!-- Main Title -->
            <h1 class="font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Láser Terapia en
              <span class="text-rehab-magenta-500">Fonoaudiología</span>
              <span class="block mt-2 text-2xl sm:text-3xl lg:text-4xl text-white/90">
                Curso Intensivo con Práctica Clínica
              </span>
            </h1>

            <!-- Subtitle -->
            <p class="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              16 horas de formación clínica avanzada. Domina los protocolos de
              <span class="text-rehab-magenta-400 font-semibold">fotobiomodulación</span> aplicados a disfagia,
              parálisis facial, oncología y más. Incluye convenio exclusivo con Biofotónica.
            </p>

            <!-- Key Info Cards -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">18 y 25 Jul</div>
                <div class="text-white/60 text-xs">2026</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">16 Horas</div>
                <div class="text-white/60 text-xs">Formación</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">Híbrido</div>
                <div class="text-white/60 text-xs">Chile + Online</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div class="flex justify-center mb-2">
                  <svg class="w-6 h-6 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                  </svg>
                </div>
                <div class="text-white font-bold text-sm sm:text-base">Certificado</div>
                <div class="text-white/60 text-xs">Internacional</div>
              </div>
            </div>

            <!-- CTA Button -->
            <button
              @click="scrollToEnrollment"
              class="w-full sm:w-auto bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-rehab-magenta-500/40 flex items-center justify-center gap-3 mx-auto lg:mx-0"
            >
              <span>Reservar Mi Cupo</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
          </div>

          <!-- Right Column - Visual -->
          <div class="relative">
            <div class="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-rehab-purple-600">
              <img
                src="/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp"
                alt="Curso de Láser Terapia en Fonoaudiología - Fotobiomodulación Clínica"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-rehab-purple-700/60 to-transparent"></div>

              <!-- Floating Badge -->
              <div class="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-red-500 to-rehab-magenta-500 rounded-xl flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-montserrat font-bold text-rehab-purple-700">Convenio Biofotónica</p>
                    <p class="text-sm text-gray-600">Descuentos exclusivos en equipos láser</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Problem Section with Scroll Animations -->
    <section class="py-16 lg:py-24 bg-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref="problemHeader"
          class="text-center mb-12 lg:mb-16 transition-all duration-700 ease-out"
          :class="headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        >
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            ¿Te identificas con alguna de estas
            <span class="text-rehab-magenta-500">situaciones</span>?
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            La fotobiomodulación es una herramienta poderosa, pero sin la formación adecuada...
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <!-- Card 1 -->
          <div
            ref="card1"
            class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-all duration-700 ease-out"
            :class="card1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'"
          >
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500" :class="card1Visible ? 'scale-100' : 'scale-75'">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Tienes el equipo pero no los protocolos</h3>
            <p class="text-gray-600 leading-relaxed">
              Invertiste en un láser terapéutico pero no sabes exactamente qué parámetros usar en cada patología. Improvisas dosis y te falta seguridad clínica.
            </p>
          </div>

          <!-- Card 2 -->
          <div
            ref="card2"
            class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-all duration-700 ease-out delay-150"
            :class="card2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'"
          >
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 delay-150" :class="card2Visible ? 'scale-100' : 'scale-75'">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">Quieres incorporar láser pero no sabes por dónde empezar</h3>
            <p class="text-gray-600 leading-relaxed">
              Escuchas hablar de fotobiomodulación pero la información está dispersa. Necesitas una formación estructurada con evidencia y aplicación práctica real.
            </p>
          </div>

          <!-- Card 3 -->
          <div
            ref="card3"
            class="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border-l-4 border-rehab-magenta-500 hover:shadow-xl transition-all duration-700 ease-out delay-300"
            :class="card3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'"
          >
            <div class="w-14 h-14 bg-rehab-magenta-50 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 delay-300" :class="card3Visible ? 'scale-100' : 'scale-75'">
              <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-3">No encuentras formación específica para fonoaudiología</h3>
            <p class="text-gray-600 leading-relaxed">
              Los cursos de láser son genéricos. Necesitas protocolos diseñados para disfagia, parálisis facial, glándulas salivales y las patologías que atiendes a diario.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Solution Section -->
    <section class="py-16 lg:py-24 bg-rehab-purple-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 lg:mb-16">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
            <span class="text-rehab-magenta-400 font-semibold">El Curso Más Completo de Latinoamérica</span>
          </div>
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            No solo teoría:
            <span class="text-rehab-magenta-400">Protocolos Clínicos Reales</span>
          </h2>
          <p class="text-xl text-white/80 max-w-3xl mx-auto">
            13 módulos que cubren desde los fundamentos hasta aplicaciones avanzadas en oncología, cirugía ortognática y más. Con práctica supervisada incluida.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">Ebook Completo</h3>
            <p class="text-white/70">
              Manual con todos los protocolos, parámetros y evidencia científica actualizada.
            </p>
          </div>

          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">Protocolos Descargables</h3>
            <p class="text-white/70">
              Fichas clínicas listas para usar en tu consulta desde el primer día.
            </p>
          </div>

          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">Convenio Biofotónica</h3>
            <p class="text-white/70">
              Descuentos exclusivos y financiamiento para la compra de equipos láser.
            </p>
          </div>

          <div class="text-center">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
              <svg class="w-10 h-10 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 class="font-montserrat text-xl font-bold text-white mb-3">App de Protocolos</h3>
            <p class="text-white/70">
              Acceso a aplicación chilena de fotobiomodulación para fonoaudiología.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Temario Section -->
    <section class="py-16 lg:py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Temario <span class="text-rehab-purple-700">Completo</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            13 módulos distribuidos en 2 sábados intensivos. Desde fundamentos hasta aplicaciones clínicas avanzadas.
          </p>
        </div>

        <!-- Day 1 -->
        <div class="mb-12">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 bg-rehab-purple-700 rounded-xl flex items-center justify-center">
              <span class="font-montserrat text-lg font-bold text-white">S1</span>
            </div>
            <div>
              <h3 class="font-montserrat text-2xl font-bold text-gray-900">Sábado 18 de Julio</h3>
              <p class="text-gray-600">Fundamentos y Aplicaciones Clínicas Iniciales</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <!-- Module 1 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-purple-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-purple-700 text-sm">01</span>
                <span class="text-xs text-gray-500 font-medium">09:30 - 10:30</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Conceptos Básicos de Laserterapia</h4>
              <p class="text-gray-600 text-sm">Espectro, fotones, tipos de láser y parámetros clínicos esenciales.</p>
            </div>

            <!-- Module 2 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-purple-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-purple-700 text-sm">02</span>
                <span class="text-xs text-gray-500 font-medium">10:30 - 11:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Equipos y Convenio Biofotónica</h4>
              <p class="text-gray-600 text-sm">Análisis de equipos del mercado, beneficios y financiamiento exclusivo.</p>
            </div>

            <!-- Module 3 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-purple-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-purple-700 text-sm">03</span>
                <span class="text-xs text-gray-500 font-medium">11:00 - 12:30</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Beneficios Clínicos</h4>
              <p class="text-gray-600 text-sm">Efectos biológicos, evidencia científica, terapia sistémica y estimulación transcraneal.</p>
            </div>

            <!-- Module 4 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-purple-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-purple-700 text-sm">04</span>
                <span class="text-xs text-gray-500 font-medium">13:30 - 14:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Luz Roja vs Infrarroja</h4>
              <p class="text-gray-600 text-sm">Espectros, profundidad de penetración y protocolos específicos.</p>
            </div>

            <!-- Module 5 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-purple-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-purple-700 text-sm">05</span>
                <span class="text-xs text-gray-500 font-medium">14:00 - 14:30</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Apps y Software Clínico</h4>
              <p class="text-gray-600 text-sm">Aplicación chilena de fotobiomodulación para fonoaudiología.</p>
            </div>

            <!-- Module 6 -->
            <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-xl p-5 shadow-lg">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-montserrat font-bold text-white text-sm">06</span>
                <span class="text-xs text-white/70 font-medium">14:30 - 16:30</span>
              </div>
              <h4 class="font-montserrat font-bold text-white mb-2">Láser y Disfagia</h4>
              <p class="text-white/80 text-sm">Fisiopatología, objetivos terapéuticos, protocolos avanzados y práctica supervisada.</p>
              <div class="mt-3 inline-flex items-center gap-1 text-rehab-magenta-300 text-xs font-semibold">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                </svg>
                Incluye práctica
              </div>
            </div>
          </div>
        </div>

        <!-- Day 2 -->
        <div>
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 bg-rehab-magenta-500 rounded-xl flex items-center justify-center">
              <span class="font-montserrat text-lg font-bold text-white">S2</span>
            </div>
            <div>
              <h3 class="font-montserrat text-2xl font-bold text-gray-900">Sábado 25 de Julio</h3>
              <p class="text-gray-600">Aplicaciones Avanzadas y Práctica Intensiva</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <!-- Module 7 - Jorge Lizama -->
            <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-xl p-5 shadow-lg">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-montserrat font-bold text-white text-sm">07</span>
                <span class="text-xs text-white/70 font-medium">09:30 - 11:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-white mb-2">Glándulas Salivales</h4>
              <p class="text-white/80 text-sm">Xerostomía, hipersialia, protocolos para parótidas y submandibulares.</p>
              <div class="mt-3 inline-flex items-center gap-2 text-rehab-magenta-300 text-xs font-semibold">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
                Flgo. Jorge Lizama
              </div>
            </div>

            <!-- Module 8 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-magenta-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-magenta-600 text-sm">08</span>
                <span class="text-xs text-gray-500 font-medium">11:00 - 12:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Vértigo y Tinnitus</h4>
              <p class="text-gray-600 text-sm">Estrategias de intervención y protocolos de estimulación vestibular.</p>
            </div>

            <!-- Module 9 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-magenta-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-magenta-600 text-sm">09</span>
                <span class="text-xs text-gray-500 font-medium">12:00 - 13:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Cirugía Ortognática</h4>
              <p class="text-gray-600 text-sm">Cicatrización, edema postquirúrgico, sensibilidad y coordinación multidisciplinaria.</p>
            </div>

            <!-- Module 10 -->
            <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-xl p-5 shadow-lg">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-montserrat font-bold text-white text-sm">10</span>
                <span class="text-xs text-white/70 font-medium">14:00 - 15:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-white mb-2">Láser y Oncología</h4>
              <p class="text-white/80 text-sm">Mucositis, fibrosis, dolor neuropático. Indicaciones, precauciones y consensos.</p>
            </div>

            <!-- Module 11 -->
            <div class="bg-gradient-to-br from-rehab-purple-700 to-rehab-purple-800 rounded-xl p-5 shadow-lg">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-montserrat font-bold text-white text-sm">11</span>
                <span class="text-xs text-white/70 font-medium">15:00 - 16:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-white mb-2">PDT - Terapia Fotodinámica</h4>
              <p class="text-white/80 text-sm">Candidiasis oral, fotosensibilizadores y protocolo clínico seguro.</p>
            </div>

            <!-- Module 12 -->
            <div class="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-rehab-magenta-100 rounded-lg flex items-center justify-center font-montserrat font-bold text-rehab-magenta-600 text-sm">12</span>
                <span class="text-xs text-gray-500 font-medium">16:00 - 17:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-gray-900 mb-2">Parálisis Facial</h4>
              <p class="text-gray-600 text-sm">Apoyo a recuperación, protocolos e integración con terapia miofuncional.</p>
            </div>

            <!-- Module 13 -->
            <div class="bg-gradient-to-r from-rehab-magenta-500 to-rehab-purple-700 rounded-xl p-5 shadow-lg lg:col-span-2">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-montserrat font-bold text-white text-sm">13</span>
                <span class="text-xs text-white/70 font-medium">17:00 - 18:00</span>
              </div>
              <h4 class="font-montserrat font-bold text-white mb-2">Analgesia y Trauma Facial</h4>
              <p class="text-white/80 text-sm">Mecanismos de analgesia fotobiomoduladora, traumatismos orofaciales y plan de tratamiento integral.</p>
              <div class="mt-3 flex items-center gap-4">
                <span class="inline-flex items-center gap-1 text-white/90 text-xs font-semibold">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Cierre del curso
                </span>
                <span class="inline-flex items-center gap-1 text-white/90 text-xs font-semibold">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                  </svg>
                  Entrega de certificados
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">13</div>
            <div class="text-gray-600 text-sm">Módulos</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">16h</div>
            <div class="text-gray-600 text-sm">Formación</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-purple-700">2</div>
            <div class="text-gray-600 text-sm">Sábados</div>
          </div>
          <div class="bg-white rounded-xl p-4 text-center shadow-md">
            <div class="font-montserrat text-2xl font-extrabold text-rehab-magenta-500">100%</div>
            <div class="text-gray-600 text-sm">Clínico</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Instructors Section -->
    <section class="py-16 lg:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Tus <span class="text-rehab-purple-700">Instructores</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Profesionales con amplia experiencia clínica y docente
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <!-- Carolina Henríquez -->
          <div class="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 lg:p-8 shadow-xl border border-gray-100">
            <div class="flex flex-col items-center text-center">
              <div class="w-32 h-32 rounded-full overflow-hidden border-4 border-rehab-purple-200 shadow-lg mb-4">
                <img
                  src="/img/instructors/carolina-henriquez.jpg"
                  alt="Carolina Henríquez - Especialista en Fotobiomodulación"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="inline-flex items-center gap-2 px-3 py-1 bg-rehab-purple-700 text-white text-xs font-bold rounded-full mb-3">
                <span>Directora del Curso</span>
              </div>
              <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-1">Flga. Carolina Henríquez</h3>
              <p class="text-rehab-purple-600 font-semibold text-sm mb-4">Directora FONOCAROH | Especialista en Fotobiomodulación</p>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Más de 13 años de experiencia clínica. Pionera en la aplicación de láser terapéutico en fonoaudiología en Chile. Formadora de cientos de profesionales en Latinoamérica.
              </p>
              <div class="flex flex-wrap gap-2 justify-center">
                <span class="px-2 py-1 bg-rehab-purple-100 text-rehab-purple-700 rounded-full text-xs font-medium">Módulos 1-6</span>
                <span class="px-2 py-1 bg-rehab-purple-100 text-rehab-purple-700 rounded-full text-xs font-medium">Módulos 8-13</span>
              </div>
            </div>
          </div>

          <!-- Jorge Lizama -->
          <div class="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 lg:p-8 shadow-xl border border-gray-100">
            <div class="flex flex-col items-center text-center">
              <div class="w-32 h-32 rounded-full overflow-hidden border-4 border-rehab-purple-200 shadow-lg mb-4">
                <img
                  src="/img/instructors/jorge-lizama.jpg"
                  alt="Jorge Lizama - Especialista en Fotobiomodulación"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="inline-flex items-center gap-2 px-3 py-1 bg-rehab-magenta-500 text-white text-xs font-bold rounded-full mb-3">
                <span>Docente Invitado</span>
              </div>
              <h3 class="font-montserrat text-xl font-bold text-gray-900 mb-1">Flgo. Jorge Lizama</h3>
              <p class="text-rehab-purple-600 font-semibold text-sm mb-4">Especialista en Fotobiomodulación</p>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Especialista en fotobiomodulación y manejo de glándulas salivales. Experto en protocolos de láser terapéutico para xerostomía e hipersialia.
              </p>
              <div class="flex flex-wrap gap-2 justify-center">
                <span class="px-2 py-1 bg-rehab-magenta-100 text-rehab-magenta-600 rounded-full text-xs font-medium">Módulo 7: Glándulas Salivales</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="enrollment" class="py-16 lg:py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 lg:mb-16">
          <h2 class="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Invierte en <span class="text-rehab-magenta-500">Tu Especialización</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            El curso más completo de Láser Terapia para fonoaudiólogos en Latinoamérica
          </p>
        </div>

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
                      <span class="font-semibold text-gray-900">16 horas de formación intensiva</span>
                      <p class="text-gray-600 text-sm">2 sábados completos (presencial o streaming)</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Ebook exclusivo de protocolos</span>
                      <p class="text-gray-600 text-sm">"Laserterapia en Fonoaudiología: protocolos clínicos y evidencia"</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Protocolos clínicos descargables</span>
                      <p class="text-gray-600 text-sm">Checklist y guía de parámetros por condición</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Certificación internacional</span>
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
                      <span class="font-semibold text-gray-900">Convenio exclusivo Biofotónica</span>
                      <p class="text-gray-600 text-sm">Descuentos y financiamiento para equipos láser</p>
                    </div>
                  </li>
                  <li class="flex items-start gap-4">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <div>
                      <span class="font-semibold text-gray-900">Acceso a App de protocolos</span>
                      <p class="text-gray-600 text-sm">Aplicación chilena de fotobiomodulación</p>
                    </div>
                  </li>
                </ul>

                <!-- Guarantee -->
                <div class="flex items-center gap-3 p-4 bg-rehab-purple-50 rounded-2xl">
                  <div class="w-12 h-12 bg-rehab-purple-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-900">Comunidad exclusiva post-curso</p>
                    <p class="text-gray-600 text-sm">Soporte continuo y seguimiento clínico</p>
                  </div>
                </div>
              </div>

              <!-- Right - Price & CTA -->
              <div class="lg:col-span-2 bg-rehab-purple-700 p-8 lg:p-12 flex flex-col justify-center items-center text-center">
                <div class="mb-2">
                  <span class="text-white/60 text-sm line-through">Valor regular: $180.000</span>
                </div>
                <div class="mb-6">
                  <span class="text-white/70 text-lg">Precio de lanzamiento</span>
                  <div class="flex items-baseline justify-center gap-2">
                    <span class="font-montserrat text-5xl lg:text-6xl font-extrabold text-white">$120.000</span>
                  </div>
                  <span class="text-white/70">CLP</span>
                </div>

                <p class="text-white/80 mb-6 text-sm">
                  Cupos limitados para modalidad presencial
                </p>

                <button
                  @click="redirectToPayment"
                  class="w-full bg-rehab-magenta-500 hover:bg-rehab-magenta-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-rehab-magenta-500/40 flex items-center justify-center gap-3 mb-4"
                >
                  <span>Inscribirme Ahora</span>
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </button>

                <div class="flex items-center justify-center gap-4 text-white/60 text-sm">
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
        <span>Inscribirme</span>
        <span class="font-extrabold">$120.000</span>
      </button>
    </div>

    <div class="h-24 lg:hidden"></div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// Refs for scroll animations
const problemHeader = ref(null)
const card1 = ref(null)
const card2 = ref(null)
const card3 = ref(null)

// Visibility states
const headerVisible = ref(false)
const card1Visible = ref(false)
const card2Visible = ref(false)
const card3Visible = ref(false)

// Intersection Observer for scroll animations
let observer = null

const setupScrollAnimations = () => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === problemHeader.value) {
            headerVisible.value = true
          } else if (entry.target === card1.value) {
            card1Visible.value = true
          } else if (entry.target === card2.value) {
            card2Visible.value = true
          } else if (entry.target === card3.value) {
            card3Visible.value = true
          }
        }
      })
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    }
  )

  // Observe elements
  if (problemHeader.value) observer.observe(problemHeader.value)
  if (card1.value) observer.observe(card1.value)
  if (card2.value) observer.observe(card2.value)
  if (card3.value) observer.observe(card3.value)
}

useSeoMeta({
  title: 'Curso de Láser Terapia en Fonoaudiología | Fotobiomodulación Clínica | FONOCAROH',
  description: 'Curso intensivo de 16 horas en Láser Terapia aplicado a Fonoaudiología. Aprende protocolos de fotobiomodulación para disfagia, parálisis facial, oncología y más. Presencial en Chile + Streaming. 18 y 25 de Julio 2026. Incluye Ebook, certificación y convenio Biofotónica.',
  keywords: 'láser terapia fonoaudiología, fotobiomodulación, curso láser, laserterapia disfagia, láser parálisis facial, fotobiomodulación Chile, curso fonoaudiología, FONOCAROH, Biofotónica',
  author: 'FONOCAROH - Carolina Henríquez',
  robots: 'index, follow',
  ogTitle: 'Curso de Láser Terapia en Fonoaudiología | FONOCAROH',
  ogDescription: '16 horas de formación clínica en fotobiomodulación. 13 módulos, protocolos descargables y convenio Biofotónica. Presencial + Streaming.',
  ogImage: '/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp',
  ogUrl: 'https://fonocaroh.com/courses/laser-terapia-fonoaudiologia',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Curso de Láser Terapia en Fonoaudiología',
  twitterDescription: 'El curso más completo de fotobiomodulación para fonoaudiólogos. 18 y 25 de Julio 2026.',
  twitterImage: '/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/laser-terapia-fonoaudiologia' },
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
        "name": "Curso Intensivo: Láser Terapia en Fonoaudiología",
        "description": "Curso de 16 horas en fotobiomodulación aplicada a fonoaudiología. Protocolos clínicos para disfagia, parálisis facial, oncología, glándulas salivales y más.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Fotobiomodulación"
        },
        "courseMode": ["onsite", "online"],
        "educationalLevel": "Professional",
        "timeRequired": "PT16H",
        "inLanguage": "es",
        "offers": {
          "@type": "Offer",
          "price": "120000",
          "priceCurrency": "CLP",
          "availability": "https://schema.org/LimitedAvailability",
          "validFrom": "2026-01-01"
        },
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "onsite",
            "startDate": "2026-07-18",
            "endDate": "2026-07-18",
            "location": {
              "@type": "Place",
              "name": "Chile"
            }
          },
          {
            "@type": "CourseInstance",
            "courseMode": "onsite",
            "startDate": "2026-07-25",
            "endDate": "2026-07-25",
            "location": {
              "@type": "Place",
              "name": "Chile"
            }
          }
        ],
        "courseCode": "LT-FONO-2026",
        "image": "https://fonocaroh.com/img/cursos/fotobiomodulacion/laser-terapia.png",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "67",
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
          { "@type": "ListItem", "position": 3, "name": "Láser Terapia en Fonoaudiología", "item": "https://fonocaroh.com/courses/laser-terapia-fonoaudiologia" }
        ]
      })
    }
  ]
})

const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  setupScrollAnimations()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (observer) {
    observer.disconnect()
  }
})

const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' })
}

const redirectToPayment = () => {
  window.open('https://wa.link/fonocaroh-laser', '_blank')
}
</script>


