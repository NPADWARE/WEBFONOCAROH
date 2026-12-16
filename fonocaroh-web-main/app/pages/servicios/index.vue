<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Atención Presencial en Concepción</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Atención Clínica Especializada en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Neurorehabilitación</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Evaluación, diagnóstico y tratamiento fonoaudiológico especializado en neurorehabilitación.
              Más de 13 años de experiencia clínica en CENAD, Concepción.
            </p>

            <div class="flex flex-wrap gap-6 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">13+</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Años Experiencia</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">CENAD</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Concepción</div>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20de%20fonoaudiolog%C3%ADa" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Consulta por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#servicios"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Ver Servicios
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-teal-600/10 via-deep-blue-600/5 to-teal-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henríquez - Fonoaudióloga especialista en neurorehabilitación en Concepción"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-teal-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-teal-100 to-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Ubicación</div>
                    <div class="text-lg font-bold text-slate-900">CENAD, Concepción</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0f4c81 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Grid de Servicios -->
    <section id="servicios" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Servicios Clínicos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Áreas de
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Atención Especializada</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Servicios fonoaudiológicos especializados en neurorehabilitación del adulto. Evaluación integral, tratamiento basado en evidencia y seguimiento personalizado.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <!-- Servicio 1: Neurorehabilitación -->
          <NuxtLink to="/servicios/neurorehabilitacion" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Rehabilitación</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Neurorehabilitación Fonoaudiológica</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Rehabilitación post-ACV, TEC y lesiones neurológicas. Recuperación de funciones de habla, lenguaje y deglución.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

          <!-- Servicio 2: Disfagia -->
          <NuxtLink to="/servicios/disfagia" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-deep-blue-50 text-deep-blue-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Deglución</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Evaluación y Tratamiento de Disfagia</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Evaluación clínica e instrumental de la deglución. Tratamiento integral de disfagia orofaríngea en adultos.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

          <!-- Servicio 3: Fotobiomodulación -->
          <NuxtLink to="/servicios/fotobiomodulacion" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Laserterapia</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Fotobiomodulación en Fonoaudiología</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Terapia láser de baja potencia aplicada a rehabilitación orofacial, parálisis facial, disfagia y dolor orofacial.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

          <!-- Servicio 4: Evaluación Neurológica -->
          <NuxtLink to="/servicios/evaluacion-neurologica" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Evaluación</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Evaluación Fonoaudiológica Neurológica</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Evaluación integral de habla, lenguaje, voz y deglución con instrumentos estandarizados y protocolos validados.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

          <!-- Servicio 5: Oncología -->
          <NuxtLink to="/servicios/especialidades#oncologia" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-pink-50 text-pink-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Oncología</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Fonoaudiología Oncológica</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Rehabilitación de voz y deglución post-tratamiento oncológico de cabeza y cuello.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

          <!-- Servicio 6: Tinnitus -->
          <NuxtLink to="/servicios/especialidades#tinnitus" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-deep-blue-50 text-deep-blue-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Audiología</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Evaluación y Manejo de Tinnitus</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Evaluación audiológica, consejería y estrategias de manejo para pacientes con tinnitus.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

          <!-- Servicio 7: Parkinson -->
          <NuxtLink to="/servicios/especialidades#parkinson" class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 block">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Parkinson</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Rehabilitación en Parkinson</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">Rehabilitación de voz, habla y deglución en enfermedad de Parkinson. Programas especializados de intervención.</p>
            <span class="inline-flex items-center text-deep-blue-800 font-medium group-hover:text-deep-blue-900 transition-colors">
              Ver más
              <svg class="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Por qué elegir a Carolina -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Profesional de Referencia
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            ¿Por Qué Elegir a
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Carolina Henríquez?</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Fonoaudióloga con más de 13 años de experiencia clínica, docente y conferencista internacional en neurorehabilitación.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">13+ Años de Experiencia Clínica</h3>
            <p class="text-slate-400 text-sm">Trayectoria sólida en neurorehabilitación del adulto con resultados comprobados.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Certificación en Fotobiomodulación</h3>
            <p class="text-slate-400 text-sm">Especialista certificada en laserterapia aplicada a fonoaudiología clínica.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Conferencista Internacional</h3>
            <p class="text-slate-400 text-sm">Ponente en eventos de neurorehabilitación en Chile, Perú, Argentina y más países.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Atención en CENAD</h3>
            <p class="text-slate-400 text-sm">Centro de referencia en neurorehabilitación en Concepción, Región del Bío Bío.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Docente y Formadora</h3>
            <p class="text-slate-400 text-sm">Más de 300 profesionales formados a través de FONOCAROH en 7 países.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Enfoque Basado en Evidencia</h3>
            <p class="text-slate-400 text-sm">Metodología clínica fundamentada en investigación científica actualizada.</p>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Proceso de Atención -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Cómo Trabajamos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Proceso de
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Atención Clínica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Un enfoque estructurado y personalizado para cada paciente, desde la primera consulta hasta el alta clínica.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(step, index) in processSteps" :key="index" class="relative text-center">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {{ index + 1 }}
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">{{ step.title }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Ubicación y Contacto -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Ubicación</span>
              </span>
              <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                Encuéntranos en
                <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">CENAD, Concepción</span>
              </h2>
            </div>

            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 mb-1">Dirección</h3>
                  <p class="text-slate-600">Libertador Gral. Bernardo O'Higgins 236, Oficina 411</p>
                  <p class="text-slate-600">Concepción, Bío Bío, Chile</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 mb-1">Horarios de Atención</h3>
                  <p class="text-slate-600">Lunes a Viernes: 9:00 - 18:00</p>
                  <p class="text-slate-600 text-sm">Consultas con hora previa</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 mb-1">WhatsApp</h3>
                  <a href="https://wa.me/56942614585" target="_blank" rel="noopener noreferrer" class="text-green-600 hover:text-green-700 font-medium transition-colors">+56 9 4261 4585</a>
                  <p class="text-slate-600 text-sm">Agenda tu hora directamente</p>
                </div>
              </div>
            </div>

            <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20de%20fonoaudiolog%C3%ADa" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              Agendar Consulta
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>

          <!-- Mapa -->
          <div class="relative">
            <div class="aspect-square lg:aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl border border-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3279.7!2d-73.05!3d-36.827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9669b5735f0b0f7d%3A0x0!2sO'Higgins%20236%2C%20Concepci%C3%B3n!5e0!3m2!1ses!2scl!4v1"
                width="100%"
                height="100%"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación CENAD - O'Higgins 236, Concepción"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const processSteps = ref([
  {
    title: 'Evaluación Integral',
    description: 'Evaluación fonoaudiológica completa con instrumentos estandarizados para identificar el cuadro clínico.'
  },
  {
    title: 'Diagnóstico Clínico',
    description: 'Diagnóstico fonoaudiológico preciso basado en los hallazgos de la evaluación y la evidencia científica.'
  },
  {
    title: 'Plan de Tratamiento',
    description: 'Diseño de un plan terapéutico personalizado con objetivos medibles y plazos definidos.'
  },
  {
    title: 'Seguimiento y Alta',
    description: 'Monitoreo continuo del progreso, ajuste de estrategias y planificación del alta clínica.'
  }
])

// SEO Meta Tags
useSeoMeta({
  title: 'Servicios de Fonoaudiología en Concepción - Neurorehabilitación | FONOCAROH',
  description: 'Atención fonoaudiológica especializada en neurorehabilitación en Concepción. Evaluación y tratamiento de disfagia, fotobiomodulación, rehabilitación post-ACV. CENAD, O\'Higgins 236, Of. 411.',
  keywords: 'fonoaudióloga Concepción, neurorehabilitación Concepción, servicios fonoaudiología Concepción, disfagia tratamiento, fotobiomodulación, CENAD, Carolina Henríquez',
  ogTitle: 'Servicios de Fonoaudiología Especializada en Neurorehabilitación - Concepción',
  ogDescription: 'Atención clínica presencial con Carolina Henríquez. Neurorehabilitación, disfagia, fotobiomodulación. CENAD, Concepción.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/servicios',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Servicios Fonoaudiológicos en Concepción - FONOCAROH',
  twitterDescription: 'Atención clínica especializada en neurorehabilitación. CENAD, Concepción.'
})

// Structured Data
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "FONOCAROH - Servicios Clínicos de Fonoaudiología",
        "description": "Atención fonoaudiológica especializada en neurorehabilitación del adulto. Evaluación y tratamiento de disfagia, fotobiomodulación, rehabilitación neurológica.",
        "url": "https://fonocaroh.com/servicios",
        "telephone": "+56942614585",
        "email": "fonocaroh@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Libertador Gral. Bernardo O'Higgins 236, Oficina 411",
          "addressLocality": "Concepción",
          "addressRegion": "Bío Bío",
          "postalCode": "4030000",
          "addressCountry": "CL"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -36.827,
          "longitude": -73.05
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        "medicalSpecialty": "Speech-Language Pathology",
        "founder": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Neurorehabilitación"
        },
        "image": "https://fonocaroh.com/img/logos/fonocaroh-og-image.jpg",
        "priceRange": "$$"
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "FONOCAROH - Carolina Henríquez Fonoaudióloga",
        "description": "Fonoaudióloga especialista en neurorehabilitación. Atención clínica presencial en CENAD, Concepción.",
        "url": "https://fonocaroh.com/servicios",
        "telephone": "+56942614585",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Libertador Gral. Bernardo O'Higgins 236, Oficina 411",
          "addressLocality": "Concepción",
          "addressRegion": "Bío Bío",
          "postalCode": "4030000",
          "addressCountry": "CL"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -36.827,
          "longitude": -73.05
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Inicio",
            "item": "https://fonocaroh.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Servicios Clínicos",
            "item": "https://fonocaroh.com/servicios"
          }
        ]
      })
    }
  ]
})
</script>



