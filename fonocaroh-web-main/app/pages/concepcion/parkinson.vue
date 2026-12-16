<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Breadcrumb -->
    <nav class="container mx-auto px-6 lg:px-12 pt-28 pb-0" aria-label="Breadcrumb">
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
        <li class="text-slate-900 font-semibold">Parkinson</li>
      </ol>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-8 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Especialidad en Parkinson</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Rehabilitacion Parkinson en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Rehabilitacion especializada de voz, habla y deglucion para pacientes con enfermedad de Parkinson.
              Atencion personalizada con {{ clinic.professional }} en {{ clinic.center }}, Concepcion.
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
              <a :href="whatsappParkinson" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Consultar por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#tratamientos"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Ver Tratamientos
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/5 to-purple-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henriquez - Fonoaudiologa especialista en rehabilitacion de Parkinson en Concepcion"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Atencion Presencial</div>
                    <div class="text-lg font-bold text-slate-900">{{ clinic.center }}, Concepcion</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #7c3aed 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Seccion Educativa: El Parkinson y la Fonoaudiologia -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Informacion para Pacientes y Familias</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Parkinson y
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fonoaudiologia</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La enfermedad de Parkinson afecta mucho mas que el movimiento. La voz, el habla y la deglucion son funciones que se ven comprometidas progresivamente. Conocer estos efectos es el primer paso para buscar ayuda a tiempo.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">El Parkinson y la Comunicacion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              La enfermedad de Parkinson produce cambios progresivos en la voz, el habla y la deglucion. Los pacientes pueden experimentar una voz cada vez mas debil, dificultad para articular palabras y problemas al tragar. Estos sintomas impactan directamente la calidad de vida y la capacidad de comunicarse con familiares y el entorno.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Sintomas Fonoaudiologicos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Los principales sintomas que afectan la comunicacion en Parkinson incluyen hipofonia (voz baja), disartria hipocinetica (habla monotona y poco clara), dificultad en la prosodia y el ritmo del habla, y disfagia (dificultad para tragar alimentos y liquidos de forma segura). Estos sintomas pueden aparecer incluso en etapas tempranas de la enfermedad.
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
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Importancia del Tratamiento Precoz</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Iniciar la rehabilitacion fonoaudiologica de forma temprana permite obtener mejores resultados. La intervencion precoz ayuda a mantener las funciones de voz y deglucion por mas tiempo, previene complicaciones como la aspiracion pulmonar y mejora significativamente la participacion social del paciente. No es necesario esperar a que los sintomas se agraven para consultar.
            </p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Tratamientos (Dark Section) -->
    <section id="tratamientos" class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Abordaje Terapeutico
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Tratamientos Especializados para
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Parkinson en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Programas de rehabilitacion individualizados, basados en evidencia cientifica, para abordar cada dimension afectada por la enfermedad de Parkinson.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion de Voz</h3>
            <p class="text-slate-400 text-sm">Programas intensivos para mejorar el volumen y la calidad vocal, basados en los principios de LSVT. Entrenamiento de esfuerzo fonatorio y retroalimentacion para que el paciente recupere una voz funcional en la vida diaria.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion de Habla</h3>
            <p class="text-slate-400 text-sm">Trabajo en articulacion, prosodia y ritmo del habla. Se entrena la precision articulatoria, la entonacion y la velocidad para lograr una comunicacion mas clara e inteligible en contextos reales del paciente.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion de Deglucion</h3>
            <p class="text-slate-400 text-sm">Evaluacion clinica de la deglucion y manejo terapeutico de la disfagia. Ejercicios de fortalecimiento, maniobras compensatorias y adaptaciones de consistencias para una alimentacion segura y funcional.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Fotobiomodulacion Complementaria</h3>
            <p class="text-slate-400 text-sm">Terapia laser de baja potencia como complemento al tratamiento convencional. Aplicacion en musculatura orofacial y laringea para potenciar la respuesta terapeutica y favorecer la recuperacion tisular.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Para Quien Es -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Quienes Pueden Consultar</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Para Quien es este
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Servicio</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Nuestro programa de rehabilitacion esta disenado para pacientes en distintas etapas de la enfermedad de Parkinson y tambien para sus familias.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Diagnostico Reciente de Parkinson</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes con diagnostico reciente que buscan iniciar la rehabilitacion temprana para preservar funciones de voz, habla y deglucion.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
              <svg class="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Disartria Hipocinetica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes que presentan voz debil, habla monotona o dificultad para que los demas les entiendan al hablar.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-teal-100 to-deep-blue-100 rounded-full flex items-center justify-center">
              <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Dificultades de Deglucion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes con Parkinson que experimentan tos al comer o beber, sensacion de alimento atascado o perdida de peso por problemas al tragar.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Familiares y Cuidadores</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Familias y cuidadores que necesitan orientacion sobre como apoyar la comunicacion y alimentacion segura del paciente con Parkinson en el hogar.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #ec4899 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Link a Especialidades -->
    <section class="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <p class="text-lg text-slate-600 leading-relaxed mb-6">
            La rehabilitacion de Parkinson es una de nuestras especialidades clinicas. Conoce todas nuestras areas de atencion en fonoaudiologia del adulto.
          </p>
          <NuxtLink to="/servicios/especialidades#parkinson"
            class="group inline-flex items-center gap-2 px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
            Ver Todas las Especialidades
            <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Resolvemos tus Dudas</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Preguntas Frecuentes sobre
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Parkinson y Fonoaudiologia</span>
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
            Agenda tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Rehabilitacion de Parkinson
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Especializada en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            No esperes a que los sintomas avancen. Agenda tu hora con {{ clinic.professional }} y comienza un plan de rehabilitacion personalizado para Parkinson. Atencion presencial en {{ clinic.address.street }}, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="whatsappParkinson" target="_blank" rel="noopener noreferrer"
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

          <!-- Related Pages -->
          <div class="mt-12 pt-8 border-t border-white/10">
            <p class="text-sm text-slate-500 mb-4">Servicios relacionados en Concepcion</p>
            <div class="flex flex-wrap justify-center gap-3">
              <NuxtLink to="/concepcion/neurorehabilitacion" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors">Neurorehabilitacion</NuxtLink>
              <NuxtLink to="/concepcion/disfagia" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors">Disfagia</NuxtLink>
              <NuxtLink to="/concepcion/fotobiomodulacion" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors">Fotobiomodulacion</NuxtLink>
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

const whatsappParkinson = getWhatsAppLink('Hola, necesito rehabilitacion para Parkinson en Concepcion')

const faqs = ref([
  {
    question: 'Cuando debe un paciente con Parkinson ir al fonoaudiologo?',
    answer: 'Lo ideal es consultar al fonoaudiologo lo antes posible despues del diagnostico de Parkinson, incluso si aun no presenta sintomas evidentes de voz o deglucion. La evaluacion temprana permite establecer una linea base y comenzar un programa preventivo. Si ya nota que su voz es mas debil, que le cuesta hacerse entender o tiene dificultades al tragar, la consulta es urgente.',
    open: false
  },
  {
    question: 'Se puede mejorar la voz en Parkinson?',
    answer: 'Si, con un programa de rehabilitacion adecuado es posible mejorar significativamente el volumen, la calidad y la proyeccion de la voz. Los programas intensivos basados en los principios de LSVT han demostrado evidencia cientifica solida en mejorar la voz de pacientes con Parkinson. Los resultados son mejores cuando se inicia el tratamiento en etapas tempranas de la enfermedad.',
    open: false
  },
  {
    question: 'Cuantas sesiones de rehabilitacion necesita un paciente con Parkinson?',
    answer: 'La cantidad de sesiones depende de la severidad de los sintomas y los objetivos terapeuticos. Generalmente, los programas intensivos de voz requieren entre 16 y 20 sesiones iniciales. Luego se planifica un seguimiento periodico para mantener los logros. Cada plan es personalizado y se ajusta segun la evolucion del paciente.',
    open: false
  },
  {
    question: 'El tratamiento de fonoaudiologia reemplaza la medicacion?',
    answer: 'No, la rehabilitacion fonoaudiologica es complementaria al tratamiento farmacologico indicado por el neurologo. Ambos enfoques trabajan en conjunto: la medicacion controla los sintomas motores generales, mientras que la fonoaudiologia aborda especificamente las funciones de voz, habla y deglucion. Nunca se debe suspender la medicacion sin indicacion medica.',
    open: false
  },
  {
    question: 'Atienden pacientes con Parkinson avanzado?',
    answer: `Si, atendemos pacientes en todas las etapas de la enfermedad de Parkinson. En etapas mas avanzadas, el enfoque terapeutico se adapta para priorizar la seguridad en la deglucion, la funcionalidad comunicativa y la calidad de vida. Tambien orientamos a familiares y cuidadores sobre como facilitar la alimentacion y la comunicacion en el hogar. Puedes contactarnos al ${clinic.phoneFormatted} para evaluar el caso.`,
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Rehabilitacion Parkinson en Concepcion | FONOCAROH',
  description: `Rehabilitacion especializada de voz, habla y deglucion para pacientes con Parkinson en Concepcion. ${clinic.professional}, 13+ anos de experiencia. ${clinic.center}, ${clinic.address.street}.`,
  keywords: 'Parkinson fonoaudiologia Concepcion, rehabilitacion Parkinson Concepcion, voz Parkinson, disfagia Parkinson, disartria Parkinson, LSVT Concepcion, fonoaudiologa Parkinson, CENAD, Carolina Henriquez',
  ogTitle: 'Rehabilitacion Parkinson en Concepcion - FONOCAROH',
  ogDescription: `Rehabilitacion de voz, habla y deglucion en enfermedad de Parkinson. Atencion especializada en ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/parkinson',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rehabilitacion Parkinson en Concepcion - FONOCAROH',
  twitterDescription: 'Fonoaudiologia especializada en Parkinson. Voz, habla y deglucion. CENAD, Concepcion.'
})

// Structured Data
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/parkinson' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Rehabilitacion Parkinson en Concepcion",
        "description": "Rehabilitacion especializada de voz, habla y deglucion para pacientes con enfermedad de Parkinson en Concepcion, Chile.",
        "url": "https://fonocaroh.com/concepcion/parkinson",
        "about": {
          "@type": "MedicalCondition",
          "name": "Enfermedad de Parkinson",
          "alternateName": "Parkinson",
          "associatedAnatomy": {
            "@type": "AnatomicalStructure",
            "name": "Laringe, faringe, musculatura orofacial"
          }
        },
        "medicalAudience": {
          "@type": "MedicalAudience",
          "audienceType": "Pacientes con enfermedad de Parkinson y sus familias"
        },
        "lastReviewed": "2026-06-01",
        "mainContentOfPage": {
          "@type": "WebPageElement",
          "about": "Rehabilitacion fonoaudiologica en enfermedad de Parkinson"
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "FONOCAROH - Carolina Henriquez Fonoaudiologa",
        "description": "Rehabilitacion fonoaudiologica especializada en enfermedad de Parkinson. Atencion presencial en Concepcion.",
        "url": "https://fonocaroh.com/concepcion/parkinson",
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
            "name": "Cuando debe un paciente con Parkinson ir al fonoaudiologo?",
            "acceptedAnswer": { "@type": "Answer", "text": "Lo ideal es consultar al fonoaudiologo lo antes posible despues del diagnostico de Parkinson, incluso si aun no presenta sintomas evidentes. La evaluacion temprana permite establecer una linea base y comenzar un programa preventivo." }
          },
          {
            "@type": "Question",
            "name": "Se puede mejorar la voz en Parkinson?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, con un programa de rehabilitacion adecuado es posible mejorar significativamente el volumen y la calidad de la voz. Los programas basados en principios de LSVT tienen evidencia cientifica solida." }
          },
          {
            "@type": "Question",
            "name": "Cuantas sesiones de rehabilitacion necesita un paciente con Parkinson?",
            "acceptedAnswer": { "@type": "Answer", "text": "Los programas intensivos de voz requieren entre 16 y 20 sesiones iniciales. Luego se planifica seguimiento periodico. Cada plan es personalizado segun la evolucion del paciente." }
          },
          {
            "@type": "Question",
            "name": "El tratamiento de fonoaudiologia reemplaza la medicacion?",
            "acceptedAnswer": { "@type": "Answer", "text": "No, la rehabilitacion fonoaudiologica es complementaria al tratamiento farmacologico indicado por el neurologo. Ambos enfoques trabajan en conjunto." }
          },
          {
            "@type": "Question",
            "name": "Atienden pacientes con Parkinson avanzado?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, atendemos pacientes en todas las etapas de la enfermedad. En etapas avanzadas, el enfoque se adapta para priorizar seguridad en la deglucion y calidad de vida." }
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
          { "@type": "ListItem", "position": 3, "name": "Parkinson", "item": "https://fonocaroh.com/concepcion/parkinson" }
        ]
      })
    }
  ]
})
</script>


