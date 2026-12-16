<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">

        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-8">
          <ol class="flex items-center gap-2 text-sm text-slate-500">
            <li>
              <NuxtLink to="/" class="hover:text-deep-blue-800 transition-colors">Inicio</NuxtLink>
            </li>
            <li>
              <svg class="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </li>
            <li>
              <NuxtLink to="/servicios" class="hover:text-deep-blue-800 transition-colors">Servicios</NuxtLink>
            </li>
            <li>
              <svg class="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </li>
            <li class="text-deep-blue-800 font-semibold">Disfagia</li>
          </ol>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Servicio Especializado en Deglución</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Evaluación y Tratamiento de
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Disfagia en Concepción</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Diagnóstico y rehabilitación integral de trastornos de la deglución en adultos. Evaluación clínica e instrumental con enfoque basado en evidencia científica.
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

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">EBE</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Basado en Evidencia</div>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/56942614585?text=Hola%2C%20necesito%20una%20evaluaci%C3%B3n%20de%20disfagia" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Evaluación por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es-disfagia"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Conocer Más
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-teal-600/10 via-deep-blue-600/5 to-teal-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henríquez - Fonoaudióloga especialista en evaluación y tratamiento de disfagia en Concepción"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-teal-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-teal-100 to-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Especialidad</div>
                    <div class="text-lg font-bold text-slate-900">Disfagia Orofaríngea</div>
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

    <!-- Qué es la Disfagia -->
    <section id="que-es-disfagia" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Comprender la Disfagia</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            ¿Qué es la
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Disfagia?</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La disfagia es la dificultad para tragar alimentos, líquidos o incluso saliva de manera segura y eficiente. Es un trastorno frecuente en pacientes con condiciones neurológicas, oncológicas y geriátricas que puede comprometer seriamente la salud.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-red-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Riesgo</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Neumonía por Aspiración</h3>
            <p class="text-slate-600 text-sm leading-relaxed">La aspiración silente de alimentos o líquidos a la vía aérea puede provocar neumonías recurrentes, una de las principales complicaciones de la disfagia no tratada.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Impacto</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Desnutrición y Deshidratación</h3>
            <p class="text-slate-600 text-sm leading-relaxed">La dificultad para alimentarse adecuadamente conlleva pérdida de peso, debilidad muscular y compromiso del estado nutricional, afectando la recuperación global del paciente.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Intervención</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Intervención Temprana</h3>
            <p class="text-slate-600 text-sm leading-relaxed">La detección y tratamiento precoz de la disfagia reduce significativamente el riesgo de complicaciones, acorta estancias hospitalarias y mejora la calidad de vida del paciente.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Evaluación Clínica e Instrumental -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Evaluación Especializada
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Evaluación Clínica e
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Instrumental de la Deglución</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Utilizamos protocolos estandarizados y herramientas instrumentales para un diagnóstico preciso del trastorno deglutorio, determinando el tipo y severidad de la disfagia.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Evaluación Clínica de Cabecera (ECC)</h3>
            <p class="text-slate-400 text-sm">Valoración inicial estructurada de la función deglutoria que incluye examen motor oral, evaluación de reflejos, test de deglución con diferentes consistencias y análisis de signos de aspiración.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">FEES (Evaluación Endoscópica)</h3>
            <p class="text-slate-400 text-sm">Evaluación endoscópica de la deglución mediante fibra óptica flexible. Permite visualizar la anatomía faringolaríngea, el manejo de secreciones y la función deglutoria en tiempo real.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m0 0h4a1 1 0 011 1v3a1 1 0 01-1 1h-1.5M7 4H3a1 1 0 00-1 1v3a1 1 0 001 1h1.5M7 4h10M4.5 9v10a2 2 0 002 2h11a2 2 0 002-2V9"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Videofluoroscopia (Referencia)</h3>
            <p class="text-slate-400 text-sm">Estudio radiológico dinámico de la deglución considerado gold standard. Se coordina con equipos médicos para obtener imágenes en tiempo real de todas las fases deglutorias.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Escalas Estandarizadas</h3>
            <p class="text-slate-400 text-sm">Uso de escalas validadas internacionalmente como ASHA NOMS, PAS (Penetration-Aspiration Scale), FOIS y DOSS para clasificar la severidad y monitorear el progreso terapéutico.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Auscultación Cervical</h3>
            <p class="text-slate-400 text-sm">Técnica complementaria no invasiva que permite evaluar los sonidos de la deglución en tiempo real, apoyando la toma de decisiones clínicas durante la evaluación de cabecera.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Evaluación del Estado Nutricional</h3>
            <p class="text-slate-400 text-sm">Valoración integral que incluye screening nutricional, evaluación de consistencias toleradas y coordinación con equipo de nutrición para un abordaje multidisciplinario.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Enfoques de Tratamiento -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Rehabilitación Integral</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Enfoques de
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Tratamiento</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Aplicamos estrategias terapéuticas basadas en la mejor evidencia científica disponible, adaptadas a las necesidades individuales de cada paciente y su condición clínica.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">

          <div class="bg-gradient-to-br from-slate-50 to-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
            <div class="flex items-start gap-4 mb-4">
              <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-slate-900 mb-2">Ejercicios de Rehabilitación Deglutoria</h3>
                <p class="text-slate-600 text-sm leading-relaxed">Programas de ejercicios orofaríngeos y laríngeos diseñados para fortalecer la musculatura involucrada en la deglución. Incluye ejercicios de Shaker, Mendelsohn, Masako y fortalecimiento lingual con resistencia progresiva.</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-slate-50 to-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
            <div class="flex items-start gap-4 mb-4">
              <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-slate-900 mb-2">Maniobras Compensatorias</h3>
                <p class="text-slate-600 text-sm leading-relaxed">Técnicas posturales y deglutorias que mejoran la seguridad al tragar. Incluye mentón abajo, rotación cefálica, deglución supraglótica y super-supraglótica, adaptadas según la biomecánica alterada de cada paciente.</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-slate-50 to-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
            <div class="flex items-start gap-4 mb-4">
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-slate-900 mb-2">Modificación de Dieta y Consistencias</h3>
                <p class="text-slate-600 text-sm leading-relaxed">Adaptación de texturas de alimentos y viscosidad de líquidos según el marco IDDSI (International Dysphagia Diet Standardisation Initiative). Trabajo coordinado con equipo de nutrición para garantizar aportes adecuados.</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-slate-50 to-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
            <div class="flex items-start gap-4 mb-4">
              <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold text-slate-900 mb-2">Estimulación Sensorial y Fotobiomodulación</h3>
                <p class="text-slate-600 text-sm leading-relaxed">Técnicas de estimulación térmica, táctil y gustativa para mejorar la respuesta deglutoria. Complementamos con fotobiomodulación (laserterapia) para potenciar la recuperación muscular y la función neuromotora orofacial.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Poblaciones Atendidas -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Poblaciones que Atendemos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            ¿A Quién Está
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Dirigido?</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Atendemos pacientes adultos con disfagia de diversas etiologías, adaptando nuestro abordaje clínico a cada condición específica.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-teal-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes Neurológicos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">ACV, TEC, Parkinson, ELA, esclerosis múltiple y otras enfermedades neurodegenerativas que afectan la función deglutoria.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-pink-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes Oncológicos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Disfagia post-tratamiento oncológico de cabeza y cuello: cirugías, radioterapia y quimioterapia que comprometen la deglución.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes Geriátricos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Presbifagia y disfagia asociada al envejecimiento, sarcopenia orofaríngea y deterioro funcional en adultos mayores.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-deep-blue-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Post-UCI y Hospitalarios</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Disfagia post-intubación prolongada, post-traqueostomía y pacientes en transición desde cuidados intensivos a rehabilitación.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- Preguntas Frecuentes -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Resolvemos tus Dudas</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Preguntas
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Frecuentes</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Respuestas a las consultas más comunes sobre evaluación y tratamiento de disfagia.
          </p>
        </div>

        <div class="max-w-3xl mx-auto space-y-4">
          <div v-for="(faq, index) in faqs" :key="index" class="bg-white border border-slate-200 rounded-lg overflow-hidden transition-all duration-200" :class="{ 'shadow-md border-pink-200': faq.open }">
            <button
              @click="toggleFaq(index)"
              class="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200 hover:bg-slate-50"
            >
              <span class="text-lg font-semibold text-slate-900 pr-4">{{ faq.question }}</span>
              <svg
                class="w-5 h-5 text-pink-600 flex-shrink-0 transition-transform duration-200"
                :class="{ 'rotate-180': faq.open }"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="faq.open" class="px-6 pb-5">
              <p class="text-slate-600 leading-relaxed">{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-6 border border-pink-500/30">
            Agenda tu Evaluación
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            ¿Necesitas Evaluación de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Disfagia en Concepción?</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Agenda tu consulta con Carolina Henríquez en CENAD. Más de 13 años de experiencia en evaluación y tratamiento de trastornos deglutorios. Atención presencial en O'Higgins 236, Oficina 411, Concepción.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/56942614585?text=Hola%2C%20necesito%20agendar%20una%20evaluaci%C3%B3n%20de%20disfagia%20en%20Concepci%C3%B3n" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar por WhatsApp
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>

            <NuxtLink to="/servicios"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-200">
              <span class="flex items-center gap-2">
                Ver Todos los Servicios
              </span>
            </NuxtLink>
          </div>

          <div class="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              CENAD, O'Higgins 236, Of. 411
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Lunes a Viernes, 9:00 - 18:00
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              +56 9 4261 4585
            </div>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const faqs = ref([
  {
    question: '¿Qué signos indican que una persona podría tener disfagia?',
    answer: 'Los signos más comunes incluyen tos o atragantamiento frecuente al comer o beber, sensación de alimento "pegado" en la garganta, cambios en la voz después de tragar (voz húmeda o gorgoteante), pérdida de peso inexplicable, infecciones respiratorias recurrentes y necesidad de más tiempo para completar las comidas. Si presenta alguno de estos síntomas, es importante realizar una evaluación fonoaudiológica especializada.',
    open: false
  },
  {
    question: '¿Cuánto dura una evaluación de disfagia y en qué consiste?',
    answer: 'La evaluación clínica inicial tiene una duración aproximada de 60 a 90 minutos. Incluye revisión de la historia clínica, examen neurológico orofacial, evaluación de la función motora oral, pruebas de deglución con diferentes consistencias (líquidos, semisólidos y sólidos) y análisis de signos de aspiración. Según los hallazgos, puede recomendarse una evaluación instrumental complementaria como FEES o videofluoroscopia.',
    open: false
  },
  {
    question: '¿Cuántas sesiones de tratamiento se necesitan para rehabilitar la disfagia?',
    answer: 'La cantidad de sesiones varía según la severidad de la disfagia, la causa subyacente y la respuesta individual al tratamiento. En general, un plan terapéutico inicial contempla entre 8 y 16 sesiones con evaluaciones periódicas del progreso. Pacientes con condiciones neurológicas progresivas pueden requerir seguimiento a largo plazo, mientras que disfagias post-quirúrgicas pueden mejorar en menos sesiones.',
    open: false
  },
  {
    question: '¿Se puede tratar la disfagia en adultos mayores?',
    answer: 'Sí, absolutamente. La disfagia en adultos mayores (presbifagia) es una condición frecuente y tratable. El tratamiento se adapta a las capacidades funcionales del paciente e incluye ejercicios de fortalecimiento orofaríngeo, estrategias compensatorias, modificación de consistencias alimentarias y educación al paciente y su familia. La intervención temprana mejora significativamente la calidad de vida y reduce el riesgo de complicaciones como neumonía aspirativa y desnutrición.',
    open: false
  },
  {
    question: '¿Qué diferencia hay entre la evaluación clínica y la instrumental de la deglución?',
    answer: 'La evaluación clínica de cabecera es el primer paso diagnóstico y se realiza mediante observación directa, palpación y pruebas de deglución con distintas consistencias. Permite identificar signos sugerentes de disfagia. La evaluación instrumental (como FEES o videofluoroscopia) complementa el diagnóstico al proporcionar visualización directa de la anatomía y fisiología deglutoria, detectar aspiración silente y determinar con mayor precisión la severidad del trastorno. Ambas son complementarias y se seleccionan según las necesidades clínicas del paciente.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Evaluación y Tratamiento de Disfagia en Concepción - CENAD | FONOCAROH',
  description: 'Evaluación clínica e instrumental de disfagia en Concepción. Tratamiento especializado de trastornos de la deglución en adultos. Carolina Henríquez, 13+ años de experiencia. CENAD, O\'Higgins 236, Of. 411.',
  keywords: 'tratamiento disfagia Concepción, evaluación deglución, disfagia orofaríngea, fonoaudióloga disfagia, FEES evaluación, rehabilitación deglución, CENAD Concepción, Carolina Henríquez, trastornos deglutorios',
  ogTitle: 'Evaluación y Tratamiento de Disfagia en Concepción - FONOCAROH',
  ogDescription: 'Servicio especializado en evaluación y rehabilitación de disfagia. Evaluación clínica e instrumental, tratamiento basado en evidencia. CENAD, Concepción.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/servicios/disfagia',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Tratamiento de Disfagia en Concepción - FONOCAROH',
  twitterDescription: 'Evaluación y rehabilitación de trastornos de la deglución. Carolina Henríquez, especialista en disfagia. CENAD, Concepción.'
})

// Structured Data - JSON-LD
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Evaluación y Tratamiento de Disfagia en Concepción",
        "description": "Servicio especializado en evaluación clínica e instrumental de disfagia orofaríngea. Tratamiento basado en evidencia para trastornos de la deglución en adultos.",
        "url": "https://fonocaroh.com/servicios/disfagia",
        "medicalAudience": {
          "@type": "MedicalAudience",
          "audienceType": "Patient"
        },
        "specialty": {
          "@type": "MedicalSpecialty",
          "name": "Speech-Language Pathology"
        },
        "mainEntity": {
          "@type": "MedicalCondition",
          "name": "Disfagia Orofaríngea",
          "alternateName": "Trastorno de la Deglución",
          "description": "Dificultad para tragar alimentos, líquidos o saliva de manera segura y eficiente.",
          "signOrSymptom": [
            { "@type": "MedicalSignOrSymptom", "name": "Tos al comer o beber" },
            { "@type": "MedicalSignOrSymptom", "name": "Atragantamiento frecuente" },
            { "@type": "MedicalSignOrSymptom", "name": "Pérdida de peso inexplicable" },
            { "@type": "MedicalSignOrSymptom", "name": "Neumonías recurrentes" }
          ]
        },
        "provider": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Disfagia",
          "worksFor": {
            "@type": "MedicalBusiness",
            "name": "FONOCAROH",
            "url": "https://fonocaroh.com"
          }
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Qué signos indican que una persona podría tener disfagia?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Los signos más comunes incluyen tos o atragantamiento frecuente al comer o beber, sensación de alimento pegado en la garganta, cambios en la voz después de tragar, pérdida de peso inexplicable, infecciones respiratorias recurrentes y necesidad de más tiempo para completar las comidas."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cuánto dura una evaluación de disfagia y en qué consiste?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La evaluación clínica inicial tiene una duración aproximada de 60 a 90 minutos. Incluye revisión de la historia clínica, examen neurológico orofacial, evaluación de la función motora oral, pruebas de deglución con diferentes consistencias y análisis de signos de aspiración."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cuántas sesiones de tratamiento se necesitan para rehabilitar la disfagia?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La cantidad de sesiones varía según la severidad, la causa subyacente y la respuesta individual. Un plan terapéutico inicial contempla entre 8 y 16 sesiones con evaluaciones periódicas del progreso."
            }
          },
          {
            "@type": "Question",
            "name": "¿Se puede tratar la disfagia en adultos mayores?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, la disfagia en adultos mayores es una condición frecuente y tratable. El tratamiento se adapta a las capacidades funcionales del paciente e incluye ejercicios de fortalecimiento, estrategias compensatorias y modificación de consistencias alimentarias."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué diferencia hay entre la evaluación clínica y la instrumental de la deglución?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La evaluación clínica se realiza mediante observación directa y pruebas de deglución con distintas consistencias. La evaluación instrumental (FEES o videofluoroscopia) complementa el diagnóstico al proporcionar visualización directa de la anatomía y fisiología deglutoria. Ambas son complementarias."
            }
          }
        ]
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
            "name": "Servicios",
            "item": "https://fonocaroh.com/servicios"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Disfagia",
            "item": "https://fonocaroh.com/servicios/disfagia"
          }
        ]
      })
    }
  ]
})
</script>



