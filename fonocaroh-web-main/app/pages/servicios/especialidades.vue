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
              <svg class="w-4 h-4 inline-block mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </li>
            <li>
              <NuxtLink to="/servicios" class="hover:text-deep-blue-800 transition-colors">Servicios</NuxtLink>
            </li>
            <li>
              <svg class="w-4 h-4 inline-block mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </li>
            <li class="text-slate-900 font-semibold">Especialidades</li>
          </ol>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Atención Presencial en Concepcion</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Especialidades
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Fonoaudiologicas</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Fonoaudiologia oncologica, evaluacion y manejo de tinnitus, y rehabilitacion en enfermedad de Parkinson.
              Atencion clinica especializada con Carolina Henriquez en CENAD, Concepcion.
            </p>

            <!-- Quick Navigation -->
            <div class="flex flex-wrap gap-3 pt-4">
              <a href="#oncologia" class="inline-flex items-center gap-2 px-5 py-3 bg-pink-50 text-pink-700 font-semibold rounded-lg border border-pink-200 hover:bg-pink-100 transition-all duration-200 text-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
                Oncologia
              </a>
              <a href="#tinnitus" class="inline-flex items-center gap-2 px-5 py-3 bg-deep-blue-50 text-deep-blue-700 font-semibold rounded-lg border border-deep-blue-200 hover:bg-deep-blue-100 transition-all duration-200 text-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
                </svg>
                Tinnitus
              </a>
              <a href="#parkinson" class="inline-flex items-center gap-2 px-5 py-3 bg-purple-50 text-purple-700 font-semibold rounded-lg border border-purple-200 hover:bg-purple-100 transition-all duration-200 text-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                Parkinson
              </a>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20las%20especialidades%20fonoaudiol%C3%B3gicas" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Consulta por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <!-- Right Side Stats -->
          <div class="relative hidden lg:block">
            <div class="space-y-6">
              <div class="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-14 h-14 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                    <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Profesional</div>
                    <div class="text-lg font-bold text-slate-900">Carolina Henriquez</div>
                    <div class="text-sm text-slate-600">Fonoaudiologa Especialista</div>
                  </div>
                </div>
                <div class="space-y-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm font-semibold text-slate-900">CENAD</div>
                      <div class="text-xs text-slate-500">O'Higgins 236, Of. 411, Concepcion</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm font-semibold text-slate-900">13+ Anos de Experiencia</div>
                      <div class="text-xs text-slate-500">Neurorehabilitacion del adulto</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg class="w-5 h-5 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm font-semibold text-slate-900">3 Especialidades</div>
                      <div class="text-xs text-slate-500">Oncologia, Tinnitus, Parkinson</div>
                    </div>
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

    <!-- ===================== SECCION 1: ONCOLOGIA ===================== -->
    <section id="oncologia" class="py-32 bg-white relative overflow-hidden scroll-mt-24">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Oncologia</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Fonoaudiologia
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Oncologica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Rehabilitacion especializada de voz y deglucion en pacientes post-tratamiento oncologico de cabeza y cuello. Abordaje integral desde la evaluacion hasta la reinsercion comunicativa y alimentaria.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <!-- Card 1: Laringectomia -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-pink-50 text-pink-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Voz</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Rehabilitacion Post-Laringectomia</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Entrenamiento en voz erigmofonica, uso de electrolaringe y adaptacion de valvulas traqueoesofagicas. Recuperacion de la comunicacion verbal tras cirugia laringea total o parcial.
            </p>
          </div>

          <!-- Card 2: Glosectomia -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Deglucion</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Rehabilitacion Post-Glosectomia</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Tratamiento de disfagia orofaringea tras reseccion lingual. Estrategias compensatorias de deglucion, ejercicios de movilidad y fortalecimiento de estructuras remanentes.
            </p>
          </div>

          <!-- Card 3: Radioterapia -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Radioterapia</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Efectos de Radioterapia en Cabeza y Cuello</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Manejo de xerostomia, fibrosis, trismus y disfagia post-radioterapia. Ejercicios preventivos y rehabilitadores para minimizar secuelas funcionales en habla y deglucion.
            </p>
          </div>
        </div>

        <!-- FAQ Oncologia -->
        <div class="max-w-3xl mx-auto">
          <h3 class="text-2xl font-bold text-slate-900 mb-6">Preguntas Frecuentes sobre Fonoaudiologia Oncologica</h3>
          <div class="space-y-4">
            <div
              v-for="(faq, index) in faqsOncologia"
              :key="'onco-' + index"
              class="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden"
            >
              <button
                @click="toggleFaq('oncologia', index)"
                class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:bg-gray-100"
              >
                <h4 class="text-lg font-bold text-gray-900">{{ faq.question }}</h4>
                <svg
                  class="w-5 h-5 text-pink-600 transition-transform duration-300 flex-shrink-0 ml-4"
                  :class="{ 'rotate-180': faq.isOpen }"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div
                v-show="faq.isOpen"
                class="px-6 pb-4 text-gray-600 leading-relaxed"
              >
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #ec4899 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- ===================== SECCION 2: TINNITUS ===================== -->
    <section id="tinnitus" class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden scroll-mt-24">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-deep-blue-500/20 text-deep-blue-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-deep-blue-500/30">
            Audiologia
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Evaluacion y Manejo de
            <span class="block bg-gradient-to-r from-teal-400 to-deep-blue-300 bg-clip-text text-transparent">Tinnitus</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Evaluacion audiologica integral, consejeria especializada y estrategias de manejo basadas en evidencia para pacientes con tinnitus. Enfoque multidimensional para mejorar la calidad de vida.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <!-- Card 1: Evaluacion Audiologica -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-12 h-12 mb-6 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-3 text-lg">Evaluacion Audiologica Integral</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Audiometria tonal y vocal, impedanciometria, medicion del pitch y loudness del tinnitus, y evaluacion de umbrales de incomodidad. Diagnostico diferencial completo.
            </p>
          </div>

          <!-- Card 2: Consejeria -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-12 h-12 mb-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-3 text-lg">Consejeria y Psicoeducacion</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Orientacion al paciente y su familia sobre la naturaleza del tinnitus, factores desencadenantes, estrategias de afrontamiento y tecnicas de relajacion para reducir la percepcion.
            </p>
          </div>

          <!-- Card 3: Terapia de Habituacion -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-12 h-12 mb-6 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-3 text-lg">Terapia de Habituacion y Enmascaramiento</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Protocolos de terapia de reentrenamiento del tinnitus (TRT), uso de generadores de sonido, enmascaramiento parcial y total, y terapia sonora personalizada para facilitar la habituacion.
            </p>
          </div>
        </div>

        <!-- FAQ Tinnitus -->
        <div class="max-w-3xl mx-auto">
          <h3 class="text-2xl font-bold text-white mb-6">Preguntas Frecuentes sobre Tinnitus</h3>
          <div class="space-y-4">
            <div
              v-for="(faq, index) in faqsTinnitus"
              :key="'tinnitus-' + index"
              class="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden"
            >
              <button
                @click="toggleFaq('tinnitus', index)"
                class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/10 transition-colors duration-300 focus:outline-none"
              >
                <h4 class="text-lg font-bold text-white">{{ faq.question }}</h4>
                <svg
                  class="w-5 h-5 text-teal-400 transition-transform duration-300 flex-shrink-0 ml-4"
                  :class="{ 'rotate-180': faq.isOpen }"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div
                v-show="faq.isOpen"
                class="px-6 pb-4 text-slate-300 leading-relaxed"
              >
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(45, 212, 191, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(45, 212, 191, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- ===================== SECCION 3: PARKINSON ===================== -->
    <section id="parkinson" class="py-32 bg-white relative overflow-hidden scroll-mt-24">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-deep-blue-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-purple-600 to-deep-blue-700 bg-clip-text text-transparent">Neurorehabilitacion</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Rehabilitacion en
            <span class="block bg-gradient-to-r from-purple-600 to-deep-blue-700 bg-clip-text text-transparent">Enfermedad de Parkinson</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Rehabilitacion fonoaudiologica integral para personas con enfermedad de Parkinson, abordando hipofonia, disartria hipocinetica y disfagia. Programas basados en evidencia con enfoque en funcionalidad y calidad de vida.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <!-- Card 1: Voz - Hipofonia -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Voz</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Rehabilitacion de Hipofonia</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Tratamiento de la disminucion del volumen vocal caracteristica del Parkinson. Aplicacion de principios del programa LSVT LOUD y tecnicas de esfuerzo vocal controlado para restaurar la intensidad y proyeccion de la voz.
            </p>
          </div>

          <!-- Card 2: Habla - Disartria -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-deep-blue-50 text-deep-blue-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Habla</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Tratamiento de Disartria Hipocinetica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Ejercicios de articulacion, prosodia, velocidad del habla y coordinacion fonoarticulatoria. Estrategias para mejorar la inteligibilidad y la comunicacion funcional en la vida diaria.
            </p>
          </div>

          <!-- Card 3: Deglucion -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Deglucion</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Rehabilitacion de Disfagia en Parkinson</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Evaluacion y tratamiento de la disfagia asociada al Parkinson. Ejercicios de fortalecimiento, maniobras compensatorias, modificacion de consistencias alimentarias y entrenamiento en deglucion segura.
            </p>
          </div>
        </div>

        <!-- Programa LSVT LOUD -->
        <div class="max-w-4xl mx-auto mb-16">
          <div class="bg-gradient-to-r from-purple-50 to-deep-blue-50 rounded-2xl p-8 lg:p-10 border border-purple-200">
            <div class="flex flex-col lg:flex-row items-start gap-6">
              <div class="w-16 h-16 bg-gradient-to-br from-purple-600 to-deep-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-2xl font-bold text-slate-900 mb-3">Enfoque LSVT LOUD</h3>
                <p class="text-slate-600 leading-relaxed mb-4">
                  El Lee Silverman Voice Treatment (LSVT LOUD) es el programa de rehabilitacion vocal con mayor evidencia cientifica para personas con Parkinson. Se basa en el principio de recalibracion del esfuerzo vocal, entrenando al paciente a hablar con mayor intensidad como nueva normalidad.
                </p>
                <ul class="space-y-2 text-slate-600 text-sm">
                  <li class="flex items-center gap-2">
                    <svg class="w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    Protocolo intensivo de 4 sesiones semanales durante 4 semanas
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    Ejercicios de mantenimiento para preservar los logros a largo plazo
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    Mejoras documentadas en intensidad vocal, articulacion y deglucion
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- FAQ Parkinson -->
        <div class="max-w-3xl mx-auto">
          <h3 class="text-2xl font-bold text-slate-900 mb-6">Preguntas Frecuentes sobre Parkinson y Fonoaudiologia</h3>
          <div class="space-y-4">
            <div
              v-for="(faq, index) in faqsParkinson"
              :key="'parkinson-' + index"
              class="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden"
            >
              <button
                @click="toggleFaq('parkinson', index)"
                class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:bg-gray-100"
              >
                <h4 class="text-lg font-bold text-gray-900">{{ faq.question }}</h4>
                <svg
                  class="w-5 h-5 text-purple-600 transition-transform duration-300 flex-shrink-0 ml-4"
                  :class="{ 'rotate-180': faq.isOpen }"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div
                v-show="faq.isOpen"
                class="px-6 pb-4 text-gray-600 leading-relaxed"
              >
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #7c3aed 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- ===================== SECCION 4: CTA FINAL ===================== -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-6 border border-pink-500/30">
            Agenda Tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Atencion Especializada en
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8">
            Si necesitas atencion fonoaudiologica especializada en oncologia, tinnitus o Parkinson, agenda tu consulta con Carolina Henriquez en CENAD, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20de%20especialidad%20fonoaudiol%C3%B3gica" target="_blank" rel="noopener noreferrer"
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
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-white/30 transition-all duration-200 hover:bg-white/20 hover:border-white/50">
              <span class="flex items-center gap-2">
                Ver Todos los Servicios
              </span>
            </NuxtLink>
          </div>

          <!-- Location Card -->
          <div class="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20">
            <div class="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <div class="text-left">
              <div class="text-sm font-semibold text-white">CENAD &mdash; O'Higgins 236, Of. 411</div>
              <div class="text-xs text-slate-400">Concepcion, Region del Bio Bio, Chile</div>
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
import { reactive } from 'vue'

// ===== FAQ DATA =====

const faqsOncologia = reactive([
  {
    question: '¿Cuando deberia comenzar la rehabilitacion fonoaudiologica tras una cirugia oncologica de cabeza y cuello?',
    answer: 'Lo ideal es iniciar la evaluacion fonoaudiologica lo antes posible, incluso antes de la cirugia cuando sea factible (prehabilitation). Post-cirugia, la rehabilitacion puede comenzar una vez que el equipo medico lo autorice, generalmente entre 2 a 4 semanas despues, dependiendo del tipo de procedimiento y la cicatrizacion. La intervencion temprana mejora significativamente los resultados funcionales en voz y deglucion.',
    isOpen: false
  },
  {
    question: '¿Es posible recuperar la voz despues de una laringectomia total?',
    answer: 'Si, existen varias alternativas para la comunicacion verbal despues de una laringectomia total. Las opciones incluyen la voz erigmofonica (voz esofagica), el uso de electrolaringe y las valvulas traqueoesofagicas. La fonoaudiologa evalua las condiciones anatomicas y las preferencias del paciente para determinar la mejor alternativa. Con entrenamiento sistematico, muchos pacientes logran una comunicacion funcional y efectiva.',
    isOpen: false
  }
])

const faqsTinnitus = reactive([
  {
    question: '¿El tinnitus tiene cura? ¿Que puede hacer una fonoaudiologa por mi?',
    answer: 'Aunque actualmente no existe una cura definitiva para la mayoria de los tipos de tinnitus, si existen tratamientos fonoaudiologicos eficaces para reducir significativamente su impacto. La fonoaudiologa realiza una evaluacion audiologica completa, identifica factores asociados y aplica estrategias de manejo como terapia de reentrenamiento (TRT), enmascaramiento sonoro, consejeria y tecnicas de habituacion. Muchos pacientes logran una reduccion considerable de la molestia percibida.',
    isOpen: false
  },
  {
    question: '¿Necesito una derivacion medica para consultar por tinnitus con fonoaudiologia?',
    answer: 'Es recomendable contar con una evaluacion medica previa (otorrinolaringologia) para descartar causas tratables del tinnitus. Sin embargo, puedes agendar una evaluacion audiologica directamente. En la consulta, se realizara una historia clinica completa, audiometria y evaluacion especifica del tinnitus para orientar el plan de manejo mas adecuado para tu caso.',
    isOpen: false
  }
])

const faqsParkinson = reactive([
  {
    question: '¿En que etapa de la enfermedad de Parkinson conviene iniciar la fonoaudiologia?',
    answer: 'Se recomienda iniciar la intervencion fonoaudiologica desde el diagnostico temprano, incluso cuando los sintomas de habla y deglucion aun son leves. La intervencion precoz permite establecer lineas base de rendimiento, implementar estrategias preventivas y ralentizar el deterioro funcional. Los programas intensivos como el LSVT LOUD han demostrado mayor eficacia en etapas iniciales a moderadas de la enfermedad.',
    isOpen: false
  },
  {
    question: '¿Que es el programa LSVT LOUD y como puede ayudarme?',
    answer: 'El LSVT LOUD (Lee Silverman Voice Treatment) es el programa de rehabilitacion vocal con mayor respaldo cientifico para personas con Parkinson. Consiste en un protocolo intensivo de 16 sesiones individuales (4 por semana durante 4 semanas) centrado en aumentar el esfuerzo vocal. Los estudios demuestran mejoras significativas en la intensidad de la voz, articulacion, e incluso en la funcion deglutoria. Los resultados pueden mantenerse hasta 2 anos con ejercicios de mantenimiento.',
    isOpen: false
  }
])

// Toggle FAQ function
const toggleFaq = (section, index) => {
  if (section === 'oncologia') {
    faqsOncologia[index].isOpen = !faqsOncologia[index].isOpen
  } else if (section === 'tinnitus') {
    faqsTinnitus[index].isOpen = !faqsTinnitus[index].isOpen
  } else if (section === 'parkinson') {
    faqsParkinson[index].isOpen = !faqsParkinson[index].isOpen
  }
}

// ===== SEO META =====
useSeoMeta({
  title: 'Especialidades Fonoaudiologicas en Concepcion - Oncologia, Tinnitus, Parkinson | FONOCAROH',
  description: 'Fonoaudiologia oncologica, evaluacion de tinnitus y rehabilitacion en Parkinson en Concepcion. Atencion especializada con Carolina Henriquez en CENAD, O\'Higgins 236, Of. 411.',
  keywords: 'fonoaudiologia oncologica Concepcion, tinnitus fonoaudiologa, Parkinson fonoaudiologia, rehabilitacion voz laringectomia, disfagia oncologica, LSVT LOUD Concepcion, tinnitus evaluacion audiologica, disartria Parkinson tratamiento, CENAD Concepcion, Carolina Henriquez fonoaudiologa',
  ogTitle: 'Especialidades Fonoaudiologicas: Oncologia, Tinnitus y Parkinson - Concepcion',
  ogDescription: 'Atencion fonoaudiologica especializada en oncologia de cabeza y cuello, manejo de tinnitus y rehabilitacion en Parkinson. CENAD, Concepcion.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/servicios/especialidades',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Especialidades Fonoaudiologicas en Concepcion - FONOCAROH',
  twitterDescription: 'Oncologia, tinnitus y Parkinson. Atencion clinica especializada en CENAD, Concepcion.'
})

// ===== STRUCTURED DATA =====
useHead({
  script: [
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
            "name": "Especialidades",
            "item": "https://fonocaroh.com/servicios/especialidades"
          }
        ]
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Especialidades Fonoaudiologicas - Oncologia, Tinnitus y Parkinson",
        "description": "Pagina de especialidades fonoaudiologicas: fonoaudiologia oncologica, evaluacion y manejo de tinnitus, y rehabilitacion en enfermedad de Parkinson en Concepcion, Chile.",
        "url": "https://fonocaroh.com/servicios/especialidades",
        "medicalAudience": {
          "@type": "MedicalAudience",
          "audienceType": "Patient"
        },
        "specialty": [
          {
            "@type": "MedicalSpecialty",
            "name": "Fonoaudiologia Oncologica"
          },
          {
            "@type": "MedicalSpecialty",
            "name": "Audiologia - Tinnitus"
          },
          {
            "@type": "MedicalSpecialty",
            "name": "Neurorehabilitacion - Parkinson"
          }
        ],
        "mainEntity": {
          "@type": "MedicalBusiness",
          "name": "FONOCAROH - Carolina Henriquez",
          "telephone": "+56942614585",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Libertador Gral. Bernardo O'Higgins 236, Oficina 411",
            "addressLocality": "Concepcion",
            "addressRegion": "Bio Bio",
            "postalCode": "4030000",
            "addressCountry": "CL"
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
            "name": "¿Cuando deberia comenzar la rehabilitacion fonoaudiologica tras una cirugia oncologica de cabeza y cuello?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Lo ideal es iniciar la evaluacion fonoaudiologica lo antes posible, incluso antes de la cirugia cuando sea factible (prehabilitation). Post-cirugia, la rehabilitacion puede comenzar una vez que el equipo medico lo autorice, generalmente entre 2 a 4 semanas despues, dependiendo del tipo de procedimiento y la cicatrizacion. La intervencion temprana mejora significativamente los resultados funcionales en voz y deglucion."
            }
          },
          {
            "@type": "Question",
            "name": "¿Es posible recuperar la voz despues de una laringectomia total?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Si, existen varias alternativas para la comunicacion verbal despues de una laringectomia total. Las opciones incluyen la voz erigmofonica (voz esofagica), el uso de electrolaringe y las valvulas traqueoesofagicas. La fonoaudiologa evalua las condiciones anatomicas y las preferencias del paciente para determinar la mejor alternativa."
            }
          },
          {
            "@type": "Question",
            "name": "¿El tinnitus tiene cura? ¿Que puede hacer una fonoaudiologa por mi?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aunque actualmente no existe una cura definitiva para la mayoria de los tipos de tinnitus, si existen tratamientos fonoaudiologicos eficaces para reducir significativamente su impacto. La fonoaudiologa realiza una evaluacion audiologica completa y aplica estrategias de manejo como terapia de reentrenamiento (TRT), enmascaramiento sonoro, consejeria y tecnicas de habituacion."
            }
          },
          {
            "@type": "Question",
            "name": "¿Necesito una derivacion medica para consultar por tinnitus con fonoaudiologia?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Es recomendable contar con una evaluacion medica previa (otorrinolaringologia) para descartar causas tratables del tinnitus. Sin embargo, puedes agendar una evaluacion audiologica directamente para orientar el plan de manejo mas adecuado para tu caso."
            }
          },
          {
            "@type": "Question",
            "name": "¿En que etapa de la enfermedad de Parkinson conviene iniciar la fonoaudiologia?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Se recomienda iniciar la intervencion fonoaudiologica desde el diagnostico temprano, incluso cuando los sintomas de habla y deglucion aun son leves. La intervencion precoz permite establecer lineas base de rendimiento, implementar estrategias preventivas y ralentizar el deterioro funcional."
            }
          },
          {
            "@type": "Question",
            "name": "¿Que es el programa LSVT LOUD y como puede ayudarme?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El LSVT LOUD (Lee Silverman Voice Treatment) es el programa de rehabilitacion vocal con mayor respaldo cientifico para personas con Parkinson. Consiste en un protocolo intensivo de 16 sesiones individuales (4 por semana durante 4 semanas) centrado en aumentar el esfuerzo vocal. Los resultados pueden mantenerse hasta 2 anos con ejercicios de mantenimiento."
            }
          }
        ]
      })
    }
  ]
})
</script>


