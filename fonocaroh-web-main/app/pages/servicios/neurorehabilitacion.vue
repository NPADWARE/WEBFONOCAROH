<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">

        <!-- Breadcrumb -->
        <nav class="flex items-center space-x-2 text-slate-500 text-sm mb-8">
          <NuxtLink to="/" class="hover:text-deep-blue-800 transition-colors font-medium">Inicio</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <NuxtLink to="/servicios" class="hover:text-deep-blue-800 transition-colors font-medium">Servicios</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-deep-blue-800 font-semibold">Neurorehabilitacion</span>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Servicio Especializado</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Neurorehabilitacion
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Fonoaudiologica</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Recuperacion de funciones de habla, lenguaje, voz y deglucion tras lesiones neurologicas. Atencion clinica especializada con mas de 13 anos de experiencia en CENAD, Concepcion.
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
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">Evidencia</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Basada en ciencia</div>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20neurorehabilitaci%C3%B3n%20fonoaudiol%C3%B3gica" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Consultar por WhatsApp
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
                alt="Carolina Henriquez - Fonoaudiologa especialista en neurorehabilitacion en Concepcion"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-teal-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-teal-100 to-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Especialista</div>
                    <div class="text-lg font-bold text-slate-900">Carolina Henriquez</div>
                    <div class="text-sm text-slate-500">Neurorehabilitacion del Adulto</div>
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

    <!-- Que es la Neurorehabilitacion Fonoaudiologica -->
    <section id="que-es" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-16 items-start">

          <div class="space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Servicio Clinico</span>
              </span>
              <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                Que es la
                <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Neurorehabilitacion Fonoaudiologica?</span>
              </h2>
            </div>

            <p class="text-lg text-slate-600 leading-relaxed">
              La neurorehabilitacion fonoaudiologica es una especialidad clinica enfocada en la evaluacion, diagnostico y tratamiento de alteraciones de habla, lenguaje, voz y deglucion derivadas de lesiones o enfermedades del sistema nervioso central y periferico.
            </p>

            <p class="text-lg text-slate-600 leading-relaxed">
              Este abordaje terapeutico se basa en los principios de neuroplasticidad cerebral, permitiendo la recuperacion funcional a traves de intervenciones sistematicas, basadas en evidencia cientifica y adaptadas a las necesidades individuales de cada paciente.
            </p>

            <div class="bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 rounded-xl p-6">
              <h3 class="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Condiciones que abordamos
              </h3>
              <ul class="space-y-2 text-slate-600">
                <li class="flex items-start gap-2">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  Rehabilitacion post Accidente Cerebrovascular (ACV)
                </li>
                <li class="flex items-start gap-2">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  Traumatismo Encefalo Craneano (TEC)
                </li>
                <li class="flex items-start gap-2">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  Lesiones neurologicas centrales y perifericas
                </li>
                <li class="flex items-start gap-2">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  Enfermedades neurodegenerativas (Parkinson, ELA, Esclerosis Multiple)
                </li>
              </ul>
            </div>
          </div>

          <div class="space-y-6">
            <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-slate-900 mb-3">Evaluacion Integral</h3>
              <p class="text-slate-600 text-sm leading-relaxed">Evaluacion fonoaudiologica completa con instrumentos estandarizados y protocolos validados para determinar el diagnostico clinico preciso y el plan de intervencion adecuado.</p>
            </div>

            <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-slate-900 mb-3">Tratamiento Basado en Evidencia</h3>
              <p class="text-slate-600 text-sm leading-relaxed">Intervencion terapeutica fundamentada en investigacion cientifica actualizada, aplicando tecnicas y estrategias con eficacia comprobada en neurorehabilitacion.</p>
            </div>

            <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-slate-900 mb-3">Objetivos Medibles</h3>
              <p class="text-slate-600 text-sm leading-relaxed">Plan terapeutico con metas claras, indicadores de progreso y seguimiento sistematico para asegurar resultados funcionales en cada etapa del proceso.</p>
            </div>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Condiciones Tratadas -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Condiciones Neurologicas
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Condiciones que
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Tratamos</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Abordaje fonoaudiologico especializado en las principales patologias neurologicas que afectan la comunicacion y la deglucion en adultos.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Accidente Cerebrovascular (ACV)</h3>
            <p class="text-slate-400 text-sm">Rehabilitacion de afasia, disartria y disfagia post-ACV isquemico o hemorragico. Recuperacion de funciones comunicativas y deglutorias.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Traumatismo Encefalo Craneano (TEC)</h3>
            <p class="text-slate-400 text-sm">Intervencion en alteraciones cognitivo-comunicativas, disartria y disfagia secundarias a trauma craneal. Enfoque en funcionalidad.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Enfermedad de Parkinson</h3>
            <p class="text-slate-400 text-sm">Rehabilitacion de hipofonia, disartria hipocinetica y disfagia. Programas de entrenamiento vocal y estrategias de deglucion segura.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Esclerosis Lateral Amiotrofica (ELA)</h3>
            <p class="text-slate-400 text-sm">Manejo de disartria progresiva y disfagia. Estrategias de comunicacion aumentativa y alternativa. Manejo de via aerea y traqueostomia.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Esclerosis Multiple</h3>
            <p class="text-slate-400 text-sm">Abordaje de disartria, disfagia y alteraciones cognitivo-linguisticas asociadas. Intervencion adaptada a los ciclos de la enfermedad.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Paralisis Facial</h3>
            <p class="text-slate-400 text-sm">Rehabilitacion de musculatura facial, mejora de la articulacion del habla y abordaje de dificultades en la deglucion por paralisis facial periferica o central.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Metodologia y Enfoque -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Nuestra Metodologia</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Proceso de
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Atencion Clinica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Un enfoque estructurado y personalizado, desde la evaluacion inicial hasta el logro de los objetivos funcionales del paciente.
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

    <!-- FAQ Section -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12 max-w-4xl">
        <div class="text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Preguntas Frecuentes</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Resolvemos tus
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Dudas</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Respuestas a las preguntas mas frecuentes sobre neurorehabilitacion fonoaudiologica en Concepcion.
          </p>
        </div>

        <div class="space-y-4">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="bg-white rounded-2xl border border-slate-200 overflow-hidden"
          >
            <button
              @click="toggleFaq(index)"
              class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-50 transition-colors duration-300 focus:outline-none focus:bg-slate-50"
            >
              <h3 class="text-lg font-bold text-slate-900">{{ faq.question }}</h3>
              <svg
                class="w-5 h-5 text-purple-600 transition-transform duration-300 flex-shrink-0 ml-4"
                :class="{ 'rotate-180': faq.isOpen }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div
              v-show="faq.isOpen"
              class="px-6 pb-4 text-slate-600 leading-relaxed"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Agenda tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Comienza tu Proceso de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Neurorehabilitacion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8">
            Agenda una evaluacion fonoaudiologica con Carolina Henriquez en CENAD, Concepcion. Mas de 13 anos de experiencia clinica en neurorehabilitacion del adulto.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20de%20neurorehabilitaci%C3%B3n%20fonoaudiol%C3%B3gica" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              Agendar por WhatsApp
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>

            <NuxtLink to="/servicios"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 transition-all duration-200 hover:bg-white/20 hover:shadow-md">
              <span class="flex items-center gap-2">
                Ver Todos los Servicios
              </span>
            </NuxtLink>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-8 text-slate-400 text-sm">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              CENAD -- O'Higgins 236, Of. 411, Concepcion
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Lunes a Viernes: 9:00 - 18:00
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

// Process Steps
const processSteps = [
  {
    title: 'Evaluacion Inicial',
    description: 'Evaluacion fonoaudiologica integral con instrumentos estandarizados para determinar el diagnostico clinico y las areas afectadas.'
  },
  {
    title: 'Plan Terapeutico',
    description: 'Diseno de un plan de intervencion personalizado con objetivos medibles, plazos definidos y estrategias basadas en evidencia.'
  },
  {
    title: 'Intervencion Activa',
    description: 'Sesiones de tratamiento individual, aplicando tecnicas de neurorehabilitacion especificas para cada condicion neurologica.'
  },
  {
    title: 'Seguimiento y Alta',
    description: 'Monitoreo sistematico del progreso, ajuste de estrategias y planificacion del alta clinica con pautas de mantenimiento.'
  }
]

// FAQ Data
const faqs = reactive([
  {
    question: 'Que es la neurorehabilitacion fonoaudiologica y en que casos se indica?',
    answer: 'La neurorehabilitacion fonoaudiologica es una especialidad clinica que aborda las alteraciones de habla, lenguaje, voz y deglucion causadas por lesiones o enfermedades del sistema nervioso. Se indica en casos de accidente cerebrovascular (ACV), traumatismo encefalo craneano (TEC), enfermedad de Parkinson, ELA, esclerosis multiple, paralisis facial, entre otras condiciones neurologicas.',
    isOpen: false
  },
  {
    question: 'Cuanto tiempo dura un proceso de neurorehabilitacion fonoaudiologica?',
    answer: 'La duracion del proceso depende de multiples factores: el tipo y severidad de la lesion, el tiempo transcurrido desde el evento neurologico, la condicion general del paciente y los objetivos terapeuticos planteados. En general, los procesos pueden durar desde semanas hasta meses, con sesiones regulares y evaluaciones periodicas del progreso.',
    isOpen: false
  },
  {
    question: 'Donde se realiza la atencion de neurorehabilitacion en Concepcion?',
    answer: 'La atencion clinica se realiza en CENAD (Centro de Neurorehabilitacion del Adulto), ubicado en O\'Higgins 236, Oficina 411, Concepcion. El centro cuenta con la infraestructura y equipamiento necesario para la evaluacion y tratamiento fonoaudiologico especializado.',
    isOpen: false
  },
  {
    question: 'Se puede iniciar neurorehabilitacion meses despues de un ACV?',
    answer: 'Si. Aunque la intervencion temprana es ideal, los principios de neuroplasticidad permiten obtener mejoras funcionales incluso meses o anos despues del evento neurologico. La evaluacion fonoaudiologica determinara el potencial de recuperacion y los objetivos terapeuticos mas apropiados para cada caso.',
    isOpen: false
  },
  {
    question: 'Como puedo agendar una evaluacion fonoaudiologica?',
    answer: 'Puedes agendar tu evaluacion directamente a traves de WhatsApp al +56 9 4261 4585. Tambien puedes escribirnos para resolver cualquier duda antes de agendar. La atencion es con hora previa, de lunes a viernes de 9:00 a 18:00.',
    isOpen: false
  }
])

// Toggle FAQ
const toggleFaq = (index) => {
  faqs[index].isOpen = !faqs[index].isOpen
}

// SEO Meta Tags
useSeoMeta({
  title: 'Neurorehabilitacion Fonoaudiologica en Concepcion - CENAD | FONOCAROH',
  description: 'Neurorehabilitacion fonoaudiologica especializada en Concepcion. Rehabilitacion post-ACV, TEC, Parkinson, ELA, paralisis facial. Carolina Henriquez, 13+ anos experiencia. CENAD, O\'Higgins 236, Of. 411.',
  keywords: 'neurorehabilitacion fonoaudiologica Concepcion, fonoaudiologo neurorehabilitacion, rehabilitacion ACV Concepcion, disfagia neurologica, tratamiento disartria, afasia rehabilitacion, Carolina Henriquez, CENAD Concepcion',
  ogTitle: 'Neurorehabilitacion Fonoaudiologica en Concepcion - Carolina Henriquez',
  ogDescription: 'Rehabilitacion de habla, lenguaje, voz y deglucion tras lesiones neurologicas. Atencion especializada en CENAD, Concepcion. 13+ anos de experiencia clinica.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/servicios/neurorehabilitacion',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Neurorehabilitacion Fonoaudiologica en Concepcion - FONOCAROH',
  twitterDescription: 'Rehabilitacion neurologica de habla, lenguaje y deglucion. CENAD, Concepcion.'
})

// Structured Data - JSON-LD
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Neurorehabilitacion Fonoaudiologica en Concepcion",
        "description": "Servicio especializado de neurorehabilitacion fonoaudiologica. Rehabilitacion post-ACV, TEC, Parkinson, ELA, esclerosis multiple y paralisis facial en CENAD, Concepcion.",
        "url": "https://fonocaroh.com/servicios/neurorehabilitacion",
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
          "name": "Trastornos neurologicos del habla, lenguaje y deglucion",
          "possibleTreatment": {
            "@type": "MedicalTherapy",
            "name": "Neurorehabilitacion Fonoaudiologica"
          }
        },
        "author": {
          "@type": "Person",
          "name": "Carolina Henriquez",
          "jobTitle": "Fonoaudiologa Especialista en Neurorehabilitacion",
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
            "name": "Neurorehabilitacion Fonoaudiologica",
            "item": "https://fonocaroh.com/servicios/neurorehabilitacion"
          }
        ]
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
            "name": "Que es la neurorehabilitacion fonoaudiologica y en que casos se indica?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La neurorehabilitacion fonoaudiologica es una especialidad clinica que aborda las alteraciones de habla, lenguaje, voz y deglucion causadas por lesiones o enfermedades del sistema nervioso. Se indica en casos de accidente cerebrovascular (ACV), traumatismo encefalo craneano (TEC), enfermedad de Parkinson, ELA, esclerosis multiple, paralisis facial, entre otras condiciones neurologicas."
            }
          },
          {
            "@type": "Question",
            "name": "Cuanto tiempo dura un proceso de neurorehabilitacion fonoaudiologica?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La duracion del proceso depende de multiples factores: el tipo y severidad de la lesion, el tiempo transcurrido desde el evento neurologico, la condicion general del paciente y los objetivos terapeuticos planteados. En general, los procesos pueden durar desde semanas hasta meses, con sesiones regulares y evaluaciones periodicas del progreso."
            }
          },
          {
            "@type": "Question",
            "name": "Donde se realiza la atencion de neurorehabilitacion en Concepcion?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La atencion clinica se realiza en CENAD, ubicado en O'Higgins 236, Oficina 411, Concepcion. El centro cuenta con la infraestructura y equipamiento necesario para la evaluacion y tratamiento fonoaudiologico especializado."
            }
          },
          {
            "@type": "Question",
            "name": "Se puede iniciar neurorehabilitacion meses despues de un ACV?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Si. Aunque la intervencion temprana es ideal, los principios de neuroplasticidad permiten obtener mejoras funcionales incluso meses o anos despues del evento neurologico. La evaluacion fonoaudiologica determinara el potencial de recuperacion y los objetivos terapeuticos mas apropiados para cada caso."
            }
          },
          {
            "@type": "Question",
            "name": "Como puedo agendar una evaluacion fonoaudiologica?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Puedes agendar tu evaluacion directamente a traves de WhatsApp al +56 9 4261 4585. La atencion es con hora previa, de lunes a viernes de 9:00 a 18:00."
            }
          }
        ]
      })
    }
  ]
})
</script>



