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
              <NuxtLink to="/concepcion" class="hover:text-deep-blue-800 transition-colors">Concepcion</NuxtLink>
            </li>
            <li>
              <svg class="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </li>
            <li class="text-deep-blue-800 font-semibold">Evaluacion de la Deglucion</li>
          </ol>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Evaluacion Especializada</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Evaluacion de la Deglucion en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Evaluacion clinica e instrumental de la deglucion en adultos. Diagnostico preciso con protocolos estandarizados y mas de 13 anos de experiencia en {{ clinic.center }}, Concepcion.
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
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Anos Experiencia</div>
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
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Concepcion</div>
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
              <a :href="whatsappEvaluacion" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Evaluacion por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Conocer Mas
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-teal-600/10 via-deep-blue-600/5 to-teal-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henriquez - Fonoaudiologa especialista en evaluacion de la deglucion en Concepcion"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-teal-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-teal-100 to-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Especialidad</div>
                    <div class="text-lg font-bold text-slate-900">Evaluacion de la Deglucion</div>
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

    <!-- Seccion Educativa -->
    <section id="que-es" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Informacion para Pacientes</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Entendiendo la
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Evaluacion de Deglucion</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La evaluacion de la deglucion es el primer paso para diagnosticar y tratar de manera segura cualquier dificultad al tragar. Conoce en que consiste y por que es fundamental.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

          <!-- Card 1 -->
          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Que es una Evaluacion de Deglucion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Es un proceso diagnostico que combina la evaluacion clinica de cabecera con metodos instrumentales para analizar como tragas alimentos, liquidos y saliva. Permite identificar en que fase de la deglucion existe el problema, determinar el riesgo de aspiracion y definir el tratamiento mas adecuado para tu caso.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Por que es Importante</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Una evaluacion oportuna permite detectar la aspiracion silente, es decir, cuando alimentos o liquidos ingresan a la via aerea sin que el paciente tosa. Esto previene neumonias aspirativas, desnutricion y deshidratacion. Un diagnostico preciso es la base para un tratamiento efectivo y seguro.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Cuando Consultar</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Debes consultar si presentas tos al comer o beber, sensacion de que la comida se queda atascada en la garganta, perdida de peso involuntaria, neumonias recurrentes, voz humeda o mojada despues de tragar, o si tienes dificultad para manejar tu propia saliva. Estos signos requieren evaluacion profesional.
            </p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Metodos de Evaluacion (Dark Section) -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Metodos de Evaluacion
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Como Evaluamos la
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Deglucion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Utilizamos multiples metodos complementarios para obtener un diagnostico integral y preciso de tu condicion. Cada evaluacion se adapta a tus necesidades clinicas.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <!-- Evaluacion Clinica -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Evaluacion Clinica de Cabecera</h3>
            <p class="text-slate-400 text-sm">Evaluacion directa de la anatomia y fisiologia orofaringea, valoracion de reflejos protectores, pruebas con diferentes consistencias de alimentos y liquidos. Es el punto de partida de todo proceso diagnostico.</p>
          </div>

          <!-- FEES -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">FEES (Evaluacion Endoscopica)</h3>
            <p class="text-slate-400 text-sm">Evaluacion endoscopica de fibra optica de la deglucion. Permite visualizar directamente las estructuras laringeas y faringeas durante la deglucion, detectar aspiracion, penetracion y residuos en tiempo real.</p>
          </div>

          <!-- Videofluoroscopia -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Videofluoroscopia (Referencia)</h3>
            <p class="text-slate-400 text-sm">Estudio radiologico dinamico de la deglucion con bario. Permite observar todas las fases de la deglucion en tiempo real. Se coordina con centros de referencia cuando el caso clinico lo requiere.</p>
          </div>

          <!-- Escalas Estandarizadas -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Escalas Estandarizadas</h3>
            <p class="text-slate-400 text-sm">Aplicamos escalas validadas internacionalmente: ASHA NOMS para funcionalidad de la deglucion, PAS (Penetration-Aspiration Scale), FOIS (Functional Oral Intake Scale) y DOSS (Dysphagia Outcome and Severity Scale) para clasificar la severidad.</p>
          </div>

          <!-- Auscultacion Cervical -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Auscultacion Cervical</h3>
            <p class="text-slate-400 text-sm">Tecnica complementaria no invasiva que utiliza un estetoscopio sobre la region cervical para escuchar los sonidos de la deglucion. Ayuda a identificar patrones anormales y signos sugestivos de aspiracion o penetracion laringea.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Para Quien es -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Perfiles de Pacientes</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Para Quien es la
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Evaluacion de Deglucion</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La evaluacion de la deglucion esta indicada para diferentes perfiles de pacientes. Si te identificas con alguna de estas situaciones, es importante que consultes con un especialista.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto bg-teal-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Dificultad al Tragar</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes que sienten que la comida se queda atascada, tosen al comer o beber, o evitan ciertos alimentos por miedo a atragantarse.</p>
          </div>

          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto bg-deep-blue-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Neumonias Recurrentes</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes con neumonias a repeticion que pueden tener origen aspirativo. La evaluacion permite confirmar o descartar aspiracion como causa.</p>
          </div>

          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto bg-purple-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Perdida de Peso Involuntaria</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Adultos mayores con perdida de peso no explicada, desnutricion o deshidratacion que pueden estar relacionadas con dificultades para alimentarse de forma segura.</p>
          </div>

          <div class="bg-white border border-slate-200 rounded-lg p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto bg-pink-100 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Post-Intubacion Hospitalaria</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes hospitalizados que fueron intubados o ventilados mecanicamente y requieren evaluacion de la deglucion antes de reiniciar la alimentacion oral.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Link a Disfagia -->
    <section class="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <div class="bg-white border border-slate-200 rounded-2xl p-10 shadow-sm">
            <div class="w-16 h-16 mx-auto bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-slate-900 mb-4">Conoce mas sobre el Tratamiento de Disfagia</h3>
            <p class="text-slate-600 leading-relaxed mb-6">
              Si ya tienes un diagnostico o quieres conocer en detalle las opciones de tratamiento para trastornos de la deglucion, visita nuestra pagina especializada en disfagia con informacion completa sobre rehabilitacion.
            </p>
            <NuxtLink to="/servicios/disfagia"
              class="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              Ver Tratamiento de Disfagia
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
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
            Agenda tu Evaluacion
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Evaluacion de la Deglucion
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Profesional en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Agenda tu evaluacion con Carolina Henriquez. Diagnostico preciso con protocolos estandarizados y enfoque basado en evidencia. Atencion presencial en {{ clinic.address.street }}, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="whatsappEvaluacion" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar Evaluacion por WhatsApp
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>

          <div class="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              {{ clinic.center }}, {{ clinic.address.street }}
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {{ clinic.hours.display }}
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              {{ clinic.phoneFormatted }}
            </div>
          </div>

          <!-- Related Services -->
          <div class="mt-12 pt-8 border-t border-white/10">
            <p class="text-slate-400 text-sm mb-4">Servicios relacionados en Concepcion</p>
            <div class="flex flex-wrap justify-center gap-4">
              <NuxtLink to="/concepcion/disfagia" class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white text-sm rounded-lg transition-all duration-200 border border-white/10">
                Tratamiento de Disfagia
              </NuxtLink>
              <NuxtLink to="/concepcion/neurorehabilitacion" class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white text-sm rounded-lg transition-all duration-200 border border-white/10">
                Neurorehabilitacion
              </NuxtLink>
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

const { clinic, getWhatsAppLink } = useClinicInfo()

const whatsappEvaluacion = getWhatsAppLink('Hola, necesito una evaluacion de deglucion en Concepcion')

const faqs = ref([
  {
    question: 'Cuanto dura una evaluacion de deglucion?',
    answer: 'La evaluacion clinica de cabecera tiene una duracion aproximada de 45 a 60 minutos. Incluye la revision de la historia clinica, evaluacion de la anatomia y fisiologia orofaringea, y pruebas con diferentes consistencias. Si se requiere evaluacion instrumental complementaria, se programa en una sesion adicional.',
    open: false
  },
  {
    question: 'Necesito preparacion especial antes de la evaluacion?',
    answer: 'No se requiere preparacion especial para la evaluacion clinica de cabecera. Es recomendable traer informes medicos previos, listado de medicamentos actuales y, si es posible, un acompanante que pueda aportar informacion sobre la alimentacion habitual del paciente. Para evaluaciones instrumentales se entregan indicaciones especificas.',
    open: false
  },
  {
    question: 'Es molesta la evaluacion instrumental?',
    answer: 'La evaluacion endoscopica (FEES) puede generar una leve molestia al introducir el endoscopio flexible por la nariz, pero es un procedimiento rapido, bien tolerado y no requiere anestesia general. La mayoria de los pacientes la toleran sin dificultad. Se realiza en pocos minutos y la informacion que aporta es muy valiosa para el diagnostico.',
    open: false
  },
  {
    question: 'Que pasa despues de la evaluacion?',
    answer: `Despues de la evaluacion recibes un informe detallado con el diagnostico, el nivel de severidad segun escalas estandarizadas, las recomendaciones de consistencia segura de alimentos y liquidos, y el plan de tratamiento propuesto. Se coordinan las sesiones de rehabilitacion segun tu caso. Puedes contactarnos por WhatsApp al ${clinic.phoneFormatted} para cualquier consulta.`,
    open: false
  },
  {
    question: 'Atienden evaluaciones de urgencia?',
    answer: `Entendemos que algunas situaciones requieren atencion prioritaria. Si el caso es urgente, como un paciente hospitalizado que necesita evaluacion antes de reiniciar alimentacion oral, coordinamos la atencion lo mas rapido posible. Contactanos por WhatsApp al ${clinic.phoneFormatted} para evaluar tu caso y asignar una hora a la brevedad.`,
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Evaluacion de la Deglucion en Concepcion | FONOCAROH',
  description: `Evaluacion clinica e instrumental de la deglucion en Concepcion. FEES, escalas estandarizadas, auscultacion cervical. Carolina Henriquez, 13+ anos experiencia. ${clinic.center}, ${clinic.address.street}.`,
  keywords: 'evaluacion deglucion Concepcion, evaluacion disfagia Concepcion, FEES Concepcion, fonoaudiologa deglucion, evaluacion tragar Concepcion, Carolina Henriquez, CENAD',
  ogTitle: 'Evaluacion de la Deglucion en Concepcion - FONOCAROH',
  ogDescription: `Evaluacion especializada de la deglucion en adultos. Diagnostico clinico e instrumental con protocolos validados. ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/evaluacion-deglucion',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Evaluacion de la Deglucion en Concepcion - FONOCAROH',
  twitterDescription: 'Evaluacion clinica e instrumental de la deglucion. Diagnostico preciso con enfoque basado en evidencia. CENAD, Concepcion.'
})

// Structured Data
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/evaluacion-deglucion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Evaluacion de la Deglucion en Concepcion",
        "description": "Evaluacion clinica e instrumental de la deglucion en adultos. Diagnostico preciso con protocolos estandarizados en CENAD, Concepcion.",
        "url": "https://fonocaroh.com/concepcion/evaluacion-deglucion",
        "specialty": {
          "@type": "MedicalSpecialty",
          "name": "Speech-Language Pathology"
        },
        "about": {
          "@type": "MedicalProcedure",
          "name": "Evaluacion de la Deglucion",
          "procedureType": "Diagnostic",
          "description": "Evaluacion clinica e instrumental de la deglucion para diagnostico de disfagia orofaringea en adultos."
        },
        "mainContentOfPage": {
          "@type": "WebPageElement",
          "description": "Informacion sobre evaluacion de la deglucion, metodos diagnosticos, indicaciones y preguntas frecuentes."
        },
        "lastReviewed": "2026-06-01",
        "author": {
          "@type": "Person",
          "name": clinic.professional,
          "jobTitle": clinic.jobTitle
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": clinic.fullName,
        "description": "Evaluacion especializada de la deglucion en adultos. Diagnostico clinico e instrumental con protocolos validados.",
        "url": "https://fonocaroh.com/concepcion/evaluacion-deglucion",
        "telephone": clinic.phone,
        "email": clinic.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": clinic.address.street,
          "addressLocality": clinic.address.locality,
          "addressRegion": clinic.address.region,
          "postalCode": clinic.address.postalCode,
          "addressCountry": clinic.address.country
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": clinic.geo.latitude,
          "longitude": clinic.geo.longitude
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": clinic.hours.daysOfWeek,
          "opens": clinic.hours.open,
          "closes": clinic.hours.close
        },
        "medicalSpecialty": "Speech-Language Pathology",
        "founder": {
          "@type": "Person",
          "name": clinic.professional,
          "jobTitle": clinic.jobTitle
        },
        "image": clinic.image,
        "priceRange": clinic.priceRange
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
            "name": "Cuanto dura una evaluacion de deglucion?",
            "acceptedAnswer": { "@type": "Answer", "text": "La evaluacion clinica de cabecera tiene una duracion aproximada de 45 a 60 minutos. Incluye revision de historia clinica, evaluacion de anatomia y fisiologia orofaringea, y pruebas con diferentes consistencias." }
          },
          {
            "@type": "Question",
            "name": "Necesito preparacion especial antes de la evaluacion?",
            "acceptedAnswer": { "@type": "Answer", "text": "No se requiere preparacion especial para la evaluacion clinica de cabecera. Es recomendable traer informes medicos previos, listado de medicamentos actuales y un acompanante que pueda aportar informacion." }
          },
          {
            "@type": "Question",
            "name": "Es molesta la evaluacion instrumental?",
            "acceptedAnswer": { "@type": "Answer", "text": "La evaluacion endoscopica (FEES) puede generar una leve molestia al introducir el endoscopio flexible por la nariz, pero es un procedimiento rapido y bien tolerado que no requiere anestesia general." }
          },
          {
            "@type": "Question",
            "name": "Que pasa despues de la evaluacion?",
            "acceptedAnswer": { "@type": "Answer", "text": "Recibes un informe detallado con diagnostico, nivel de severidad segun escalas estandarizadas, recomendaciones de consistencia segura y plan de tratamiento propuesto." }
          },
          {
            "@type": "Question",
            "name": "Atienden evaluaciones de urgencia?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si el caso es urgente, como un paciente hospitalizado que necesita evaluacion antes de reiniciar alimentacion oral, coordinamos la atencion lo mas rapido posible." }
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
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://fonocaroh.com" },
          { "@type": "ListItem", "position": 2, "name": "Concepcion", "item": "https://fonocaroh.com/concepcion" },
          { "@type": "ListItem", "position": 3, "name": "Evaluacion de la Deglucion", "item": "https://fonocaroh.com/concepcion/evaluacion-deglucion" }
        ]
      })
    }
  ]
})
</script>



