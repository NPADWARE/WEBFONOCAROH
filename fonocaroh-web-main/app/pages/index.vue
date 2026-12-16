<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section - B2B Split Diagonal -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <!-- Left Content Column -->
          <div class="relative z-10 space-y-8">
            <!-- Main Headline -->
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Certificación Avanzada en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Neurorehabilitación Clínica</span>
            </h1>

            <!-- Subheadline -->
            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Programas acreditados para profesionales que buscan especialización
              basada en evidencia y resultados medibles en fonoaudiología neurológica.
            </p>

            <!-- Stats Inline -->
            <div class="flex flex-wrap gap-6 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900 font-variant-numeric: tabular-nums;">300+</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Profesionales</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">7</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Países</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">95%</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Satisfacción</div>
                </div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <NuxtLink to="/courses"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Ver Programas
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </NuxtLink>

              <NuxtLink to="/contact"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Solicitar Información
                </span>
              </NuxtLink>
            </div>
          </div>

          <!-- Right Image Column - Diagonal Clip -->
          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <!-- Diagonal overlay effect with brand colors -->
              <div class="absolute inset-0 bg-gradient-to-br from-pink-600/10 via-purple-600/5 to-pink-600/10"></div>
              <NuxtImg
                src="/img/docentes/carolina/carolina-henriquez-hero.jpeg"
                alt="Carolina Henríquez - Especialista en Neurorehabilitación Clínica"
                class="w-full h-full object-cover"
                format="webp"
                loading="eager"
                fetchpriority="high"
                sizes="sm:100vw md:50vw lg:600px"
              />
              <!-- Stats overlay card on image with brand accent -->
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-pink-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Acreditación</div>
                    <div class="text-lg font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Certificación Internacional</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Subtle background pattern -->
      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0f4c81 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

<!-- Sección de Programas Profesionales -->
    <section class="py-32 bg-white relative overflow-hidden">

      <div class="container mx-auto px-6 lg:px-12">
        <div class="relative rounded-2xl overflow-hidden mb-16">
          <img
            src="/img/cursos/disfagia/rehabilitacion-deglucion-ii.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover scale-125"
            style="filter: blur(28px) saturate(1.15);"
          />
          <div class="absolute inset-0 opacity-70 mix-blend-multiply bg-gradient-to-br from-deep-blue-800 to-teal-700"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-black/50 via-black/15 to-transparent"></div>
          <div class="relative z-10 max-w-3xl px-8 py-10 md:py-14">
            <span class="inline-block px-4 py-2 bg-white/15 backdrop-blur-sm border border-white/25 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 text-white">
              Programas Certificados
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight drop-shadow-md">
              Especialización Clínica
              <span class="block text-pink-200">Basada en Evidencia</span>
            </h2>
            <p class="text-lg text-white/90 leading-relaxed drop-shadow">
              Formación avanzada en neurorehabilitación diseñada por profesionales para profesionales.
              Contenido actualizado, metodología práctica, resultados medibles.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <!-- Programa 1: E-Book Deglución -->
          <div class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">

            <!-- Icon -->
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
            </div>

            <!-- Badge -->
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
              Recurso Digital
            </span>

            <!-- Title -->
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">
              Manual Clínico: Deglución y Disfagia
            </h3>

            <!-- Description -->
            <p class="text-slate-600 text-sm leading-relaxed mb-6">
              Protocolo basado en evidencia para evaluación y manejo de trastornos de deglución en población adulta.
            </p>

            <!-- Metadata -->
            <div class="flex flex-wrap gap-3 text-xs text-slate-500 mb-6 pb-6 border-b border-slate-100">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                124 páginas
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                3h lectura
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Certificado
              </span>
            </div>

            <!-- CTA -->
            <NuxtLink to="/courses/ebook-deglucion-disfagia"
              class="group/link inline-flex items-center text-deep-blue-800 font-medium hover:text-deep-blue-900 transition-colors">
              Revisar contenido
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
          </div>

          <!-- Programa 2: Rehabilitación Disfagia -->
          <div class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">

            <!-- Icon -->
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
            </div>

            <!-- Badge -->
            <span class="inline-block px-3 py-1 bg-deep-blue-50 text-deep-blue-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
              Curso Online
            </span>

            <!-- Title -->
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">
              Rehabilitación de la Deglución
            </h3>

            <!-- Description -->
            <p class="text-slate-600 text-sm leading-relaxed mb-6">
              Curso actualizado en neurorehabilitación para profesionales especializados en trastornos de deglución en adultos.
            </p>

            <!-- Metadata -->
            <div class="flex flex-wrap gap-3 text-xs text-slate-500 mb-6 pb-6 border-b border-slate-100">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                12 módulos
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                18h totales
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Acreditado
              </span>
            </div>

            <!-- CTA -->
            <NuxtLink to="/courses/rehabilitacion-disfagia"
              class="group/link inline-flex items-center text-deep-blue-800 font-medium hover:text-deep-blue-900 transition-colors">
              Ver programa completo
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
          </div>

          <!-- Programa 3: Fotobiomodulación -->
          <div class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">

            <!-- Icon -->
            <div class="mb-6">
              <div class="w-14 h-14 bg-plum-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-plum-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
            </div>

            <!-- Badge -->
            <span class="inline-block px-3 py-1 bg-plum-50 text-plum-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
              Especialización
            </span>

            <!-- Title -->
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">
              Fotobiomodulación Clínica
            </h3>

            <!-- Description -->
            <p class="text-slate-600 text-sm leading-relaxed mb-6">
              Tecnología láser aplicada a neurorehabilitación. Protocolos clínicos, dosificación y evidencia científica actual.
            </p>

            <!-- Metadata -->
            <div class="flex flex-wrap gap-3 text-xs text-slate-500 mb-6 pb-6 border-b border-slate-100">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                15 clases
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                22h totales
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Certificado
              </span>
            </div>

            <!-- CTA -->
            <NuxtLink to="/courses/especializacion-en-fotobiomodulacion"
              class="group/link inline-flex items-center text-deep-blue-800 font-medium hover:text-deep-blue-900 transition-colors">
              Ver programa completo
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
          </div>

        </div>

        <!-- Ver todos los programas link -->
        <div class="text-center mt-16">
          <NuxtLink to="/courses"
            class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            Ver Todos los Programas
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- Subtle background pattern -->
      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>
 <!-- Sección de Recursos Profesionales B2B -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">

      <div class="container mx-auto px-6 lg:px-12">
        <div class="relative rounded-2xl overflow-hidden mb-16 border border-white/10">
          <div class="absolute inset-0" style="background: radial-gradient(80% 140% at 10% 0%, rgba(219,39,119,.35) 0%, transparent 60%), radial-gradient(70% 120% at 95% 100%, rgba(13,148,136,.35) 0%, transparent 55%), rgba(255,255,255,.03);"></div>
          <div class="relative z-10 max-w-3xl px-8 py-10 md:py-14">
            <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
              Recursos Especializados
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
              Herramientas Clínicas
              <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Para Profesionales</span>
            </h2>
            <p class="text-lg text-slate-300 leading-relaxed">
              Recursos especializados diseñados para elevar la práctica clínica en neurorehabilitación con protocolos validados y herramientas prácticas.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <!-- Recurso 1: Evaluación Neurológica -->
          <div class="group bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-8 transition-all duration-200 hover:bg-slate-800/70 hover:border-teal-500/50 hover:shadow-xl hover:shadow-teal-500/10">

            <!-- Icon -->
            <div class="mb-6">
              <div class="w-14 h-14 bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
            </div>

            <!-- Title -->
            <h3 class="text-xl font-semibold text-white mb-3 leading-snug">
              Protocolos de Evaluación Neurológica
            </h3>

            <!-- Description -->
            <p class="text-slate-400 text-sm leading-relaxed mb-6">
              Guías clínicas especializadas para diagnóstico preciso en trastornos neurológicos. Validadas por expertos internacionales.
            </p>

            <!-- Meta info -->
            <div class="flex items-center gap-3 text-xs text-slate-500 mb-6 pb-6 border-b border-slate-700">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                PDF Descargable
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Validado
              </span>
            </div>

            <!-- CTA -->
            <NuxtLink to="/courses/curso-en-evaluacion-de-la-deglucion"
              class="group/link inline-flex items-center text-pink-400 font-medium hover:text-pink-300 transition-colors">
              Acceder al recurso
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
          </div>

          <!-- Recurso 2: Kit Digital (Próximamente) -->
          <div class="group bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-8 transition-all duration-200 hover:bg-slate-800/70 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">

            <!-- Icon -->
            <div class="mb-6">
              <div class="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                </svg>
              </div>
            </div>

            <!-- Badge próximamente -->
            <span class="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-semibold rounded-full uppercase tracking-wide mb-4 border border-purple-500/30">
              Próximamente
            </span>

            <!-- Title -->
            <h3 class="text-xl font-semibold text-slate-400 mb-3 leading-snug">
              Kit de Neurorehabilitación Digital
            </h3>

            <!-- Description -->
            <p class="text-slate-500 text-sm leading-relaxed mb-6">
              Herramientas interactivas y materiales digitales para sesiones de rehabilitación neurológica más efectivas.
            </p>

            <!-- Meta info -->
            <div class="flex items-center gap-3 text-xs text-slate-600 mb-6 pb-6 border-b border-slate-700">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                En desarrollo
              </span>
            </div>

            <!-- CTA disabled -->
            <div class="inline-flex items-center text-slate-600 font-medium cursor-not-allowed">
              Disponible pronto
            </div>
          </div>

          <!-- Recurso 3: Plantillas Clínicas -->
          <div class="group bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-8 transition-all duration-200 hover:bg-slate-800/70 hover:border-teal-500/50 hover:shadow-xl hover:shadow-teal-500/10">

            <!-- Icon -->
            <div class="mb-6">
              <div class="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-deep-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
            </div>

            <!-- Title -->
            <h3 class="text-xl font-semibold text-white mb-3 leading-snug">
              Plantillas de Documentación Clínica
            </h3>

            <!-- Description -->
            <p class="text-slate-400 text-sm leading-relaxed mb-6">
              Formatos profesionales para registro de evaluaciones, seguimiento de casos y reportes clínicos en neurorehabilitación.
            </p>

            <!-- Meta info -->
            <div class="flex items-center gap-3 text-xs text-slate-500 mb-6 pb-6 border-b border-slate-700">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                Múltiples formatos
              </span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Editable
              </span>
            </div>

            <!-- CTA -->
            <NuxtLink to=""
              class="group/link inline-flex items-center text-teal-400 font-medium hover:text-teal-300 transition-colors">
              Descargar plantillas
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
          </div>

        </div>
      </div>

      <!-- Subtle grid pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Sección de Contenido Educativo (YouTube) -->
    <section class="py-32 bg-white relative overflow-hidden">

      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-red-50 text-red-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            Contenido Educativo
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Formación Continua
            <span class="block text-deep-blue-800">En Video</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Accede a webinars, conferencias y demostraciones clínicas impartidas por especialistas en neurorehabilitación.
          </p>
        </div>

        <div class="max-w-5xl mx-auto mb-12" v-if="featuredVideos.length > 0">
          <a :href="featuredVideos[0].url" target="_blank" @click="trackVideoClick(featuredVideos[0])" class="block group">
            <div class="relative bg-slate-900 rounded-xl overflow-hidden shadow-xl transition-all duration-200 hover:shadow-2xl">
              <div class="aspect-video bg-cover bg-center" :style="{ backgroundImage: `url(${featuredVideos[0].thumbnail})` }">
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/20"></div>

                <!-- Play button -->
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="relative z-10 w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:bg-red-700 transition-all duration-200 group-hover:scale-110 shadow-lg">
                    <svg class="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>

                <!-- Video info -->
                <div class="absolute bottom-6 left-6 right-6 text-left z-10">
                  <h3 class="text-xl md:text-2xl font-semibold text-white mb-2">{{ featuredVideos[0].title }}</h3>
                  <p class="text-slate-300 text-sm md:text-base line-clamp-2">{{ featuredVideos[0].description }}</p>
                </div>

                <!-- Duration badge -->
                <div class="absolute top-4 right-4 z-10 bg-slate-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-semibold">
                  {{ featuredVideos[0].duration }}
                </div>
              </div>
            </div>
          </a>
        </div>

        <!-- CTA Button -->
        <div class="flex justify-center">
          <a :href="channelUrl"
             @click="trackChannelClick"
             target="_blank"
             class="group inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-200 hover:shadow-lg">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Ver Canal Completo
            <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>

    <!-- Sección Formación Internacional -->
    <section class="py-32 bg-gradient-to-br from-deep-blue-900 via-slate-900 to-deep-blue-900 text-white relative overflow-hidden">

      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-br from-pink-900/20 via-transparent to-purple-900/20"></div>

      <div class="relative z-10 container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <!-- Left Content -->
          <div class="space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
                Alcance Internacional
              </span>
              <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                Formación Profesional
                <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mt-2">A Nivel Internacional</span>
              </h2>
              <p class="text-lg text-slate-300 leading-relaxed">
                Compartiendo conocimiento y experiencia en neurorehabilitación en eventos, conferencias y cursos presenciales en toda América Latina.
              </p>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-6">
              <div class="text-center">
                <div class="text-3xl font-bold text-white mb-1">5+</div>
                <div class="text-xs text-slate-400 uppercase tracking-wide">Países</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-white mb-1">15+</div>
                <div class="text-xs text-slate-400 uppercase tracking-wide">Eventos</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-white mb-1">500+</div>
                <div class="text-xs text-slate-400 uppercase tracking-wide">Asistentes</div>
              </div>
            </div>

            <!-- Next Event Highlight -->
            <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-sm text-pink-300 font-semibold uppercase tracking-wide mb-1">Próximo Evento</div>
                  <h3 class="text-lg font-bold text-white mb-1">Laserterapia en Fonoaudiología</h3>
                  <p class="text-slate-300 text-sm mb-2">Buenos Aires, Argentina - Mayo 2026</p>
                  <NuxtLink to="/internacional"
                    class="inline-flex items-center text-pink-400 hover:text-pink-300 font-medium text-sm transition-colors group">
                    Ver detalles
                    <svg class="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>

            <!-- CTA -->
            <div>
              <NuxtLink to="/internacional"
                class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:shadow-pink-500/30">
                Ver Todos los Eventos
                <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </NuxtLink>
            </div>
          </div>

          <!-- Right Image Grid -->
          <div class="relative">
            <div class="grid grid-cols-2 gap-4">
              <!-- Images -->
              <div class="relative aspect-square overflow-hidden rounded-xl shadow-xl">
                <img
                  src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                  alt="Formación Internacional Perú"
                  class="w-full h-full object-cover"
                />
              </div>

              <div class="relative aspect-square overflow-hidden rounded-xl shadow-xl">
                <img
                  src="/img/internacional/carolina-henriquez-evento-internacional-peru-conferencista.jpg"
                  alt="Evento Internacional Perú"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Subtle grid pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Sección Productos Destacados (oculta: sin metodo de pago funcional) -->
    <section v-if="false && highlightedProducts.length > 0" class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-12">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Tienda Profesional</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Productos
            <span class="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Destacados</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Herramientas y materiales especializados seleccionados para tu practica profesional.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <ProductCard
            v-for="product in highlightedProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <div class="text-center">
          <NuxtLink to="/productos"
            class="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 hover:shadow-lg">
            Ver Todos los Productos
            <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Sección Colaboradores Institucionales -->
    <section class="py-32 bg-slate-50 relative overflow-hidden">

      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-purple-50 text-purple-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            Red de Colaboradores
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Instituciones que Confían
            <span class="block text-deep-blue-800">En Nuestra Formación</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Trabajamos junto a organizaciones líderes en salud y educación para ofrecer programas de excelencia en neurorehabilitación.
          </p>
        </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center mb-20">
  <div class="group p-6 bg-white rounded-lg border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
    <img src="/img/logos/cenad-logo.jpg" alt="CENAD - Centro Nacional de Neurorehabilitación"
         class="max-w-[120px] h-auto opacity-60 group-hover:opacity-100 transition-all duration-200 filter grayscale group-hover:filter-none mx-auto">
  </div>

  <div class="group p-6 bg-white rounded-lg border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
    <img src="/img/logos/biofotonica.png" alt="Biofotónica - Partner Tecnológico"
         class="max-w-[120px] h-auto opacity-60 group-hover:opacity-100 transition-all duration-200 filter grayscale group-hover:filter-none mx-auto">
  </div>

  <div class="group p-6 bg-white rounded-lg border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
    <img src="/img/logos/escuela-peruana.png" alt="Escuela Peruana de Fonoaudiología"
         class="max-w-[120px] h-auto opacity-60 group-hover:opacity-100 transition-all duration-200 filter grayscale group-hover:filter-none mx-auto">
  </div>

  <div class="group p-6 bg-white rounded-lg border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
    <img src="/img/logos/medical-prime.jpg" alt="Medical Prime - Colaborador Clínico"
         class="max-w-[120px] h-auto opacity-60 group-hover:opacity-100 transition-all duration-200 filter grayscale group-hover:filter-none mx-auto">
  </div>

  <div class="group p-6 bg-white rounded-lg border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
    <img src="/img/logos/enterex.jpg" alt="Enterex - Partner Comercial"
         class="max-w-[120px] h-auto opacity-60 group-hover:opacity-100 transition-all duration-200 filter grayscale group-hover:filter-none mx-auto">
  </div>

</div>

        <!-- Statistics Row Professional -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center group">
            <div class="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <div class="text-3xl font-bold text-slate-900 mb-2">20+</div>
            <div class="text-sm text-slate-600 font-medium uppercase tracking-wide">Instituciones</div>
          </div>
          <div class="text-center group">
            <div class="w-16 h-16 mx-auto mb-4 bg-deep-blue-100 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <svg class="w-8 h-8 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div class="text-3xl font-bold text-slate-900 mb-2">7</div>
            <div class="text-sm text-slate-600 font-medium uppercase tracking-wide">Países</div>
          </div>
          <div class="text-center group">
            <div class="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <svg class="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <div class="text-3xl font-bold text-slate-900 mb-2">300+</div>
            <div class="text-sm text-slate-600 font-medium uppercase tracking-wide">Profesionales</div>
          </div>
          <div class="text-center group">
            <div class="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
            </div>
            <div class="text-3xl font-bold text-slate-900 mb-2">95%</div>
            <div class="text-sm text-slate-600 font-medium uppercase tracking-wide">Satisfacción</div>
          </div>
        </div>

      </div>
    </section>
    <!-- Sección Atención Clínica Presencial -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Atención Presencial</span>
              </span>
              <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                Atención Clínica en
                <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Concepción</span>
              </h2>
              <p class="text-lg text-slate-600 leading-relaxed">
                Además de nuestra plataforma educativa, Carolina Henríquez ofrece atención fonoaudiológica presencial especializada en neurorehabilitación del adulto en CENAD, Concepción.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-sm">Neurorehabilitación</h3>
                  <p class="text-slate-500 text-xs">Post-ACV, TEC, Parkinson</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-sm">Disfagia</h3>
                  <p class="text-slate-500 text-xs">Evaluación y tratamiento</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-sm">Fotobiomodulación</h3>
                  <p class="text-slate-500 text-xs">Laserterapia clínica</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-sm">Evaluación Neurológica</h3>
                  <p class="text-slate-500 text-xs">Protocolos estandarizados</p>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/servicios"
                class="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
                Ver Todos los Servicios
                <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </NuxtLink>
            </div>
          </div>

          <div class="relative">
            <div class="bg-gradient-to-br from-slate-50 to-teal-50 rounded-2xl p-8 border border-slate-200">
              <div class="flex items-start gap-4 mb-6">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 text-lg">CENAD, Concepción</h3>
                  <p class="text-slate-600 text-sm">O'Higgins 236, Oficina 411</p>
                </div>
              </div>
              <div class="space-y-3 text-sm">
                <div class="flex items-center gap-3 text-slate-600">
                  <svg class="w-5 h-5 text-teal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Lunes a Viernes: 9:00 - 18:00
                </div>
                <div class="flex items-center gap-3 text-slate-600">
                  <svg class="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  <a href="https://wa.me/56942614585" target="_blank" rel="noopener noreferrer" class="text-green-600 hover:text-green-700 font-medium transition-colors">+56 9 4261 4585</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action Final B2B con Branding -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">

      <!-- Subtle gradient overlay with brand colors -->
      <div class="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20"></div>

      <div class="relative z-10 container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto text-center">

          <!-- Main Heading -->
          <div class="mb-12">
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              Eleva Tu Práctica Profesional en
              <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mt-2">Neurorehabilitación</span>
            </h2>
            <p class="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Únete a cientos de profesionales que confían en FONOCAROH para su desarrollo continuo en fonoaudiología neurológica.
            </p>
          </div>

          <!-- Benefits Grid Professional -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div class="w-12 h-12 mx-auto mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
              </div>
              <h3 class="font-semibold text-white mb-2">Certificación Internacional</h3>
              <p class="text-slate-400 text-sm">Programas acreditados y reconocidos</p>
            </div>

            <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div class="w-12 h-12 mx-auto mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
              </div>
              <h3 class="font-semibold text-white mb-2">Metodología Basada en Evidencia</h3>
              <p class="text-slate-400 text-sm">Contenido respaldado científicamente</p>
            </div>

            <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div class="w-12 h-12 mx-auto mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              </div>
              <h3 class="font-semibold text-white mb-2">Red Profesional Global</h3>
              <p class="text-slate-400 text-sm">Networking con especialistas</p>
            </div>
          </div>

          <!-- Main Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <NuxtLink to="/courses"
              class="group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:shadow-pink-500/30">
              Ver Programas Disponibles
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>

            <NuxtLink to="/contact"
              class="group inline-flex items-center gap-3 px-10 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-200">
              Solicitar Información
            </NuxtLink>
          </div>

          <!-- Contact Information Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <!-- Email -->
            <div class="flex flex-col items-center">
              <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h4 class="text-sm font-semibold text-slate-300 mb-1">Email</h4>
              <a href="mailto:info@foncaroh.com" class="text-slate-400 hover:text-white transition-colors text-sm">info@foncaroh.com</a>
            </div>

            <!-- Phone -->
            <div class="flex flex-col items-center">
              <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <h4 class="text-sm font-semibold text-slate-300 mb-1">Teléfono</h4>
              <a href="tel:+56942614585" class="text-slate-400 hover:text-white transition-colors text-sm">+56 9 4261 4585</a>
            </div>

            <!-- Location -->
            <div class="flex flex-col items-center">
              <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h4 class="text-sm font-semibold text-slate-300 mb-1">Ubicación</h4>
              <span class="text-slate-400 text-sm">Concepción, Chile</span>
            </div>
          </div>

          <!-- Social Media Links -->
          <div class="mt-12 pt-8 border-t border-white/10">
            <p class="text-slate-400 text-sm mb-6">Síguenos en redes sociales</p>
            <div class="flex justify-center gap-4">
              <a href="https://www.instagram.com/fonocaroh/" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200" aria-label="Instagram">
                <svg class="w-5 h-5 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.youtube.com/@Fonocaroh" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200" aria-label="YouTube">
                <svg class="w-5 h-5 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://linkedin.com/company/fonocaroh" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200" aria-label="LinkedIn">
                <svg class="w-5 h-5 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://wa.me/56942614585" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200" aria-label="WhatsApp">
                <svg class="w-5 h-5 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Subtle grid pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { products, loadProducts } = useProducts()

// Productos destacados: activos + featured, max 4
const highlightedProducts = computed(() =>
  products.value
    .filter(p => p.active !== false && p.featured)
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
    .slice(0, 4)
)

onMounted(() => {
  loadProducts()
})

// Configuration - Reemplaza con tus datos reales
const channelUrl = 'https://www.youtube.com/@fonocaroh' // Cambia por tu canal

// Videos destacados - Reemplaza con las URLs reales de tus videos
const featuredVideos = ref([
  {
    id: '1',
    title: 'Cómo implementar la fotobiomodulación en fonoaudiología paso a paso',
    description: 'Aprenderás los beneficios concretos de la PBM, protocolos detallados para cada patología y casos clínicos reales que demuestran su eficacia. Al finalizar, sabrás aplicar esta técnica con seguridad y criterio clínico en tu práctica diaria.',
    thumbnail: '/img/thumbnail-fotobio.png', 
    url: 'https://www.youtube.com/watch?v=lR4vvbcTVi4&t=313s', // Reemplaza VIDEO_ID_1
    duration: '41:05',
    views: '18,393',
    timeAgo: 'Hace 2 meses'
  },
  {
    id: '2',
    title: 'Evaluación Fonoaudiológica Integral',
    description: 'Protocolo completo para realizar una evaluación fonoaudiológica efectiva. Herramientas y técnicas profesionales.',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_2/maxresdefault.jpg', // Reemplaza VIDEO_ID_2
    url: 'https://www.youtube.com/watch?v=VIDEO_ID_2', // Reemplaza VIDEO_ID_2
    duration: '18:32',
    views: '1.8K',
    timeAgo: 'Hace 1 mes'
  },
  {
    id: '3',
    title: 'Terapia de Lenguaje en Adultos Mayores',
    description: 'Estrategias especializadas para la rehabilitación del lenguaje en población geriátrica. Casos prácticos y ejercicios.',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_3/maxresdefault.jpg', // Reemplaza VIDEO_ID_3
    url: 'https://www.youtube.com/watch?v=VIDEO_ID_3', // Reemplaza VIDEO_ID_3
    duration: '15:20',
    views: '3.1K',
    timeAgo: 'Hace 3 semanas'
  },
  {
    id: '4',
    title: 'Herramientas Digitales para Fonoaudiología',
    description: 'Las mejores aplicaciones y herramientas tecnológicas para complementar tu práctica profesional.',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_4/maxresdefault.jpg', // Reemplaza VIDEO_ID_4
    url: 'https://www.youtube.com/watch?v=VIDEO_ID_4', // Reemplaza VIDEO_ID_4
    duration: '22:10',
    views: '4.2K',
    timeAgo: 'Hace 1 semana'
  },
  {
    id: '5',
    title: 'Deglución y Disfagia: Protocolo de Evaluación',
    description: 'Guía completa para la evaluación y tratamiento de trastornos de la deglución. Técnicas actualizadas.',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_5/maxresdefault.jpg', // Reemplaza VIDEO_ID_5
    url: 'https://www.youtube.com/watch?v=VIDEO_ID_5', // Reemplaza VIDEO_ID_5
    duration: '28:45',
    views: '5.7K',
    timeAgo: 'Hace 2 días'
  },
  {
    id: '6',
    title: 'Casos Clínicos en Neurorehabilitación',
    description: 'Análisis detallado de casos clínicos reales. Estrategias de intervención y seguimiento de pacientes.',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_6/maxresdefault.jpg', // Reemplaza VIDEO_ID_6
    url: 'https://www.youtube.com/watch?v=VIDEO_ID_6', // Reemplaza VIDEO_ID_6
    duration: '35:12',
    views: '6.8K',
    timeAgo: 'Hace 4 días'
  }
])

// SEO Meta Tags
useSeoMeta({
  title: 'FONOCAROH - Formación de Excelencia en Neurorehabilitación y Fonoaudiología',
  description: 'Descubre cursos especializados en neurorehabilitación, fotobiomodulación, disfagia y ELA. Formación profesional con Carolina Henríquez, 13+ años de experiencia clínica y académica.',
  keywords: 'fonoaudiología, neurorehabilitación, fotobiomodulación, disfagia, ELA, cursos online, formación profesional, Carolina Henríquez, deglución, terapia láser',
  ogTitle: 'FONOCAROH - Formación de Excelencia en Neurorehabilitación',
  ogDescription: 'Potencia tu práctica en neurorehabilitación con nuestros programas especializados y recursos de vanguardia. Más de 13 años de experiencia.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com',
  twitterCard: 'summary_large_image',
  twitterTitle: 'FONOCAROH - Neurorehabilitación y Fonoaudiología',
  twitterDescription: 'Formación profesional en neurorehabilitación, fotobiomodulación y disfagia. Cursos especializados online.',
  twitterImage: '/img/logos/fonocaroh-twitter-card.jpg'
})

// Structured Data - Organization Schema
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "FONOCAROH",
        "alternateName": "Fonocaroh",
        "description": "Centro de formación especializado en neurorehabilitación y fonoaudiología",
        "url": "https://fonocaroh.com",
        "logo": "https://fonocaroh.com/img/logos/fonocaroh.jpg",
        "foundingDate": "2014",
        "founder": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista",
          "alumniOf": "Universidad Nacional de Chile"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+56-9-XXXX-XXXX",
          "contactType": "Customer Service",
          "availableLanguage": "Spanish"
        },
        "sameAs": [
          "https://instagram.com/fonocaroh",
          "https://youtube.com/@fonocaroh",
          "https://linkedin.com/company/fonocaroh"
        ],
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "USD",
          "lowPrice": "35",
          "highPrice": "499",
          "offerCount": "9"
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "FONOCAROH",
        "url": "https://fonocaroh.com",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://fonocaroh.com/courses?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      })
    }
  ]
})

// Analytics tracking (opcional)
const trackVideoClick = (video) => {
  // Agregar tracking analytics aquí si lo necesitas
  console.log('Video clicked:', video.title)
  
  // Ejemplo con Google Analytics
  // gtag('event', 'video_click', {
  //   video_title: video.title,
  //   video_id: video.id
  // })
}

const trackChannelClick = () => {
  console.log('Channel visited')
  
  // Ejemplo con Google Analytics
  // gtag('event', 'channel_visit', {
  //   source: 'website'
  // })
}


</script>


