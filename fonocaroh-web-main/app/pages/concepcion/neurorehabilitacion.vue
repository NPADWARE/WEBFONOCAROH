<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Breadcrumb -->
    <nav class="container mx-auto px-6 lg:px-12 pt-28 pb-4" aria-label="Breadcrumb">
      <ol class="flex items-center gap-2 text-sm text-slate-500">
        <li>
          <NuxtLink to="/" class="hover:text-pink-600 transition-colors">Inicio</NuxtLink>
        </li>
        <li>
          <svg class="w-4 h-4 inline-block mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </li>
        <li>
          <NuxtLink to="/concepcion" class="hover:text-pink-600 transition-colors">Concepcion</NuxtLink>
        </li>
        <li>
          <svg class="w-4 h-4 inline-block mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </li>
        <li class="text-pink-600 font-semibold">Neurorehabilitacion</li>
      </ol>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-8 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Servicio Especializado en Neurorehabilitacion</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Neurorehabilitacion Fonoaudiologica en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Rehabilitacion especializada del habla, lenguaje, deglucion y cognicion tras accidentes cerebrovasculares, traumatismos craneoencefalicos y enfermedades neurologicas. Atencion presencial en {{ clinic.center }}, Concepcion.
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
              <a :href="whatsappNeuro" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Consulta de Neurorehabilitacion
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Conocer mas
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
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Neurorehabilitacion</div>
                    <div class="text-lg font-bold text-slate-900">{{ clinic.center }}, Concepcion</div>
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

    <!-- Que es la Neurorehabilitacion -->
    <section id="que-es" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Informacion para Pacientes</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Entendiendo la
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Neurorehabilitacion Fonoaudiologica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Informacion clara y accesible sobre la rehabilitacion fonoaudiologica en pacientes con dano neurologico. Conoce en que consiste, cuando es necesaria y por que es importante actuar a tiempo.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Que es la Neurorehabilitacion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              La neurorehabilitacion fonoaudiologica es un proceso terapeutico especializado que busca recuperar o compensar las funciones del habla, lenguaje, deglucion y cognicion que se ven afectadas tras una lesion cerebral. Incluye el trabajo con pacientes post-ACV, traumatismos craneoencefalicos, tumores cerebrales y enfermedades neurodegenerativas. El objetivo es maximizar la independencia funcional y mejorar la calidad de vida del paciente y su familia.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Cuando es Necesaria</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Debes consultar a un fonoaudiologo especialista en neurorehabilitacion si despues de un evento neurologico presentas: dificultad para hablar o entender lo que te dicen, problemas para tragar alimentos o liquidos, cambios en la voz, dificultad para leer o escribir, problemas de memoria o atencion que afectan la comunicacion, o si tu equipo medico lo recomienda como parte de tu plan de recuperacion.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Importancia de la Intervencion Temprana</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Iniciar la neurorehabilitacion lo antes posible despues de una lesion cerebral es fundamental para obtener mejores resultados. Durante los primeros meses, el cerebro tiene mayor capacidad de reorganizacion y neuroplasticidad. Una intervencion fonoaudiologica temprana puede acelerar la recuperacion del habla y la deglucion, prevenir complicaciones como la neumonia aspirativa y reducir el impacto emocional tanto en el paciente como en su entorno familiar.
            </p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Enfoques de Tratamiento (Dark Section) -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Enfoques de Tratamiento
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Areas de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Neurorehabilitacion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Abordamos de forma integral las diferentes funciones comunicativas y de deglucion que pueden verse afectadas tras una lesion neurologica. Cada plan de tratamiento se adapta a las necesidades especificas del paciente.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion de Habla y Lenguaje</h3>
            <p class="text-slate-400 text-sm">Tratamiento de afasias, disartrias y apraxias del habla. Trabajo en expresion oral, comprension, lectura, escritura y comunicacion funcional para la vida diaria del paciente.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion de la Deglucion</h3>
            <p class="text-slate-400 text-sm">Evaluacion y tratamiento de la disfagia neurologica. Estrategias compensatorias, ejercicios orofaringeos, adaptacion de consistencias y educacion al paciente y cuidadores para una alimentacion segura.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Terapia Cognitivo-Comunicativa</h3>
            <p class="text-slate-400 text-sm">Rehabilitacion de funciones cognitivas que impactan la comunicacion: atencion, memoria, funciones ejecutivas y habilidades pragmaticas. Estrategias para mejorar la participacion social y la autonomia.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion de Voz Neurologica</h3>
            <p class="text-slate-400 text-sm">Tratamiento de disfonias de origen neurologico, incluyendo paralisis cordal, hipofonia en Parkinson y alteraciones de voz post-ACV. Ejercicios de fuerza vocal, coordinacion respiratoria y proyeccion.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Para quien es -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Poblacion Objetivo</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Para Quien es la
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Neurorehabilitacion</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La neurorehabilitacion fonoaudiologica esta dirigida a pacientes adultos que presentan alteraciones comunicativas o de deglucion de origen neurologico. Estos son los perfiles mas frecuentes que atendemos en Concepcion.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wide mb-4 bg-teal-50 text-teal-700">ACV</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Pacientes post-ACV</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Rehabilitacion integral tras accidente cerebrovascular. Tratamiento de afasias, disartrias, disfagia y alteraciones cognitivo-comunicativas para recuperar la mayor funcionalidad posible.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wide mb-4 bg-deep-blue-50 text-deep-blue-700">TEC</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Traumatismo Craneoencefalico</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Rehabilitacion de las secuelas comunicativas y de deglucion tras un TEC. Abordaje de dificultades cognitivas, de habla, lenguaje y alimentacion segura segun la severidad del caso.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wide mb-4 bg-purple-50 text-purple-700">Neurodegenerativas</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Enfermedades Neurodegenerativas</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Acompanamiento terapeutico en Parkinson, ELA, Esclerosis Multiple y otras enfermedades neurodegenerativas. Mantenimiento de funciones comunicativas y de deglucion el mayor tiempo posible.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wide mb-4 bg-pink-50 text-pink-700">Post-quirurgico</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Pacientes Post-quirurgicos Neurologicos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Rehabilitacion tras cirugias neurologicas como reseccion de tumores cerebrales, clipaje de aneurismas u otras intervenciones. Recuperacion de funciones de habla, lenguaje y deglucion.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Link a informacion clinica detallada -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Informacion Clinica</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Conoce mas sobre
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Neurorehabilitacion Fonoaudiologica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed mb-8">
            Visita nuestra pagina de servicio para obtener informacion clinica detallada sobre las tecnicas, protocolos y enfoques que utilizamos en neurorehabilitacion fonoaudiologica.
          </p>
          <NuxtLink to="/servicios/neurorehabilitacion"
            class="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
            <span class="flex items-center gap-2">
              Ver Informacion Clinica Detallada
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>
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
            Preguntas Frecuentes sobre
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Neurorehabilitacion en Concepcion</span>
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

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-6 border border-pink-500/30">
            Agenda tu Consulta de Neurorehabilitacion
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Inicia tu Proceso de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Neurorehabilitacion en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Da el primer paso hacia tu recuperacion. Agenda tu evaluacion de neurorehabilitacion con Carolina Henriquez en {{ clinic.center }}, {{ clinic.address.street }}, Concepcion. Atencion personalizada basada en evidencia.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="whatsappNeuro" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar por WhatsApp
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

const whatsappNeuro = getWhatsAppLink('Hola, necesito una consulta de neurorehabilitacion en Concepcion')

const faqs = ref([
  {
    question: 'Que incluye una evaluacion de neurorehabilitacion en Concepcion?',
    answer: `La evaluacion de neurorehabilitacion incluye una anamnesis detallada, revision de antecedentes medicos y neurologicos, evaluacion clinica del habla, lenguaje, deglucion y funciones cognitivo-comunicativas con instrumentos estandarizados. Al finalizar, se entrega un informe con diagnostico fonoaudiologico y un plan de tratamiento personalizado. La evaluacion se realiza en ${clinic.center}, ${clinic.address.street}, Concepcion.`,
    open: false
  },
  {
    question: 'Cuantas sesiones de neurorehabilitacion se necesitan?',
    answer: 'La cantidad de sesiones depende del tipo de lesion, la severidad del cuadro y los objetivos del paciente. Generalmente, el proceso de neurorehabilitacion se planifica en bloques de 10 a 12 sesiones con reevaluacion periodica. Algunos pacientes pueden requerir tratamiento intensivo (2-3 veces por semana) durante los primeros meses, mientras que otros pueden beneficiarse de sesiones semanales por un periodo mas prolongado.',
    open: false
  },
  {
    question: 'Atienden pacientes post-ACV en Concepcion?',
    answer: `Si, la neurorehabilitacion post-ACV es una de nuestras principales areas de especializacion. Atendemos pacientes con afasia, disartria, disfagia y alteraciones cognitivo-comunicativas secundarias a accidentes cerebrovasculares. Mientras antes se inicie la rehabilitacion, mejores son los resultados. Puedes agendar tu evaluacion al ${clinic.phoneFormatted}.`,
    open: false
  },
  {
    question: 'Pueden atender en domicilio a pacientes neurologicos?',
    answer: `Actualmente nuestra atencion presencial se realiza en ${clinic.center}, ${clinic.address.street}, Concepcion. Para pacientes con dificultades severas de movilidad, evaluamos caso a caso la posibilidad de atencion domiciliaria. Te invitamos a contactarnos por WhatsApp para conversar sobre tu situacion particular y buscar la mejor alternativa.`,
    open: false
  },
  {
    question: 'Se puede combinar neurorehabilitacion con fotobiomodulacion?',
    answer: 'Si, la fotobiomodulacion (laserterapia de baja potencia) puede ser un complemento valioso en la neurorehabilitacion. Se utiliza para favorecer la recuperacion tisular, reducir la inflamacion y potenciar los resultados de la terapia fonoaudiologica, especialmente en casos de disfagia, paralisis facial y dolor orofacial. Carolina Henriquez es especialista certificada en ambas areas, lo que permite un abordaje integrado.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Neurorehabilitacion Fonoaudiologica en Concepcion | FONOCAROH',
  description: `Neurorehabilitacion fonoaudiologica especializada en Concepcion. Rehabilitacion post-ACV, TEC, Parkinson y enfermedades neurologicas. Habla, lenguaje, deglucion. ${clinic.center}, ${clinic.address.street}.`,
  keywords: 'neurorehabilitacion Concepcion, fonoaudiologia neurologica Concepcion, rehabilitacion post-ACV Concepcion, disfagia neurologica, afasia tratamiento, disartria Concepcion, CENAD, Carolina Henriquez',
  ogTitle: 'Neurorehabilitacion Fonoaudiologica en Concepcion - FONOCAROH',
  ogDescription: `Rehabilitacion especializada del habla, lenguaje y deglucion tras lesiones neurologicas. Atencion presencial en ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/neurorehabilitacion',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Neurorehabilitacion Fonoaudiologica en Concepcion - FONOCAROH',
  twitterDescription: 'Rehabilitacion post-ACV, TEC y enfermedades neurologicas. Atencion especializada en CENAD, Concepcion.'
})

// Structured Data
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/neurorehabilitacion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Neurorehabilitacion Fonoaudiologica en Concepcion",
        "description": "Servicio de neurorehabilitacion fonoaudiologica especializada en Concepcion. Rehabilitacion post-ACV, TEC, enfermedades neurodegenerativas.",
        "url": "https://fonocaroh.com/concepcion/neurorehabilitacion",
        "medicalAudience": {
          "@type": "MedicalAudience",
          "audienceType": "Patient"
        },
        "specialty": {
          "@type": "MedicalSpecialty",
          "name": "Speech-Language Pathology"
        },
        "about": {
          "@type": "MedicalCondition",
          "name": "Trastornos neurologicos del habla, lenguaje y deglucion"
        },
        "mainEntity": {
          "@type": "MedicalBusiness",
          "name": clinic.fullName,
          "url": "https://fonocaroh.com/concepcion/neurorehabilitacion",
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
        },
        "relatedLink": [
          "https://fonocaroh.com/concepcion/disfagia",
          "https://fonocaroh.com/concepcion/parkinson",
          "https://fonocaroh.com/concepcion/fotobiomodulacion"
        ]
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": clinic.fullName,
        "description": "Neurorehabilitacion fonoaudiologica especializada en Concepcion. Rehabilitacion post-ACV, TEC, Parkinson y enfermedades neurologicas.",
        "url": "https://fonocaroh.com/concepcion/neurorehabilitacion",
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
            "name": "Que incluye una evaluacion de neurorehabilitacion en Concepcion?",
            "acceptedAnswer": { "@type": "Answer", "text": `La evaluacion incluye anamnesis detallada, revision de antecedentes, evaluacion clinica del habla, lenguaje, deglucion y funciones cognitivo-comunicativas con instrumentos estandarizados. Se entrega informe con diagnostico y plan de tratamiento personalizado en ${clinic.center}, Concepcion.` }
          },
          {
            "@type": "Question",
            "name": "Cuantas sesiones de neurorehabilitacion se necesitan?",
            "acceptedAnswer": { "@type": "Answer", "text": "La cantidad depende del tipo de lesion y severidad. Generalmente se planifica en bloques de 10 a 12 sesiones con reevaluacion periodica. Algunos pacientes requieren tratamiento intensivo los primeros meses." }
          },
          {
            "@type": "Question",
            "name": "Atienden pacientes post-ACV en Concepcion?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, la neurorehabilitacion post-ACV es una de nuestras principales areas de especializacion. Atendemos afasia, disartria, disfagia y alteraciones cognitivo-comunicativas secundarias a ACV." }
          },
          {
            "@type": "Question",
            "name": "Pueden atender en domicilio a pacientes neurologicos?",
            "acceptedAnswer": { "@type": "Answer", "text": `La atencion presencial se realiza en ${clinic.center}, ${clinic.address.street}, Concepcion. Para pacientes con dificultades severas de movilidad, evaluamos caso a caso la posibilidad de atencion domiciliaria.` }
          },
          {
            "@type": "Question",
            "name": "Se puede combinar neurorehabilitacion con fotobiomodulacion?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, la fotobiomodulacion puede complementar la neurorehabilitacion para favorecer la recuperacion tisular y potenciar los resultados, especialmente en disfagia, paralisis facial y dolor orofacial." }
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
          { "@type": "ListItem", "position": 3, "name": "Neurorehabilitacion", "item": "https://fonocaroh.com/concepcion/neurorehabilitacion" }
        ]
      })
    }
  ]
})
</script>


