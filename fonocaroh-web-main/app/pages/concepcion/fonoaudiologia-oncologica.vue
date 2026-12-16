<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Breadcrumb -->
    <nav class="container mx-auto px-6 lg:px-12 pt-28 pb-4" aria-label="Breadcrumb">
      <ol class="flex items-center gap-2 text-sm text-slate-500">
        <li>
          <NuxtLink to="/" class="hover:text-pink-600 transition-colors">Inicio</NuxtLink>
        </li>
        <li class="flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          <NuxtLink to="/concepcion" class="hover:text-pink-600 transition-colors">Concepcion</NuxtLink>
        </li>
        <li class="flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          <span class="text-slate-900 font-medium">Fonoaudiologia Oncologica</span>
        </li>
      </ol>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 py-32">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Rehabilitacion Oncologica</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Fonoaudiologia Oncologica en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Rehabilitacion especializada de voz, habla y deglucion para pacientes oncologicos de cabeza y cuello.
              Atencion integral con {{ clinic.professional }} en {{ clinic.center }}, Concepcion.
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
              <a :href="whatsappOnco" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Consulta por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#areas-tratamiento"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Ver Areas de Tratamiento
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-pink-600/10 via-purple-600/5 to-pink-600/10"></div>
              <div class="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-50 to-pink-100 flex items-center justify-center">
                <div class="text-center p-8">
                  <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full flex items-center justify-center">
                    <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                  </div>
                  <h2 class="text-2xl font-bold text-slate-900 mb-2">Rehabilitacion Oncologica</h2>
                  <p class="text-slate-600">Voz, habla y deglucion</p>
                </div>
              </div>
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-pink-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Ubicacion</div>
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

    <!-- Seccion Educativa -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Informacion para el Paciente</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Entendiendo la
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fonoaudiologia Oncologica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La fonoaudiologia oncologica se enfoca en la rehabilitacion de las funciones de voz, habla y deglucion
            que pueden verse afectadas por el cancer de cabeza y cuello o sus tratamientos.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center bg-pink-100">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Que es la Fonoaudiologia Oncologica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Es la especialidad fonoaudiologica dedicada a la rehabilitacion de pacientes que han sido diagnosticados
              con cancer de cabeza y cuello. Su objetivo es restaurar las funciones de deglucion, voz y habla
              afectadas por la enfermedad o por los tratamientos como cirugia, radioterapia o quimioterapia.
              El abordaje es integral y se adapta a cada etapa del proceso oncologico.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center bg-purple-100">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Efectos del Tratamiento Oncologico</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              La cirugia de cabeza y cuello puede alterar las estructuras necesarias para tragar y hablar.
              La radioterapia genera fibrosis, xerostomia (boca seca) y mucositis que dificultan la deglucion.
              La quimioterapia puede provocar neuropatia y debilidad muscular orofacial.
              Cada tratamiento tiene efectos especificos que requieren un abordaje fonoaudiologico personalizado.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center bg-teal-100">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Rol del Fonoaudiologo</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              El fonoaudiologo cumple un rol fundamental en el equipo oncologico, participando desde la evaluacion
              preoperatoria hasta la rehabilitacion post-tratamiento. Su trabajo incluye evaluar y tratar
              alteraciones de la deglucion, rehabilitar la voz (incluyendo voz alaringea), manejar secuelas
              como mucositis y fibrosis, y orientar al paciente y su familia durante todo el proceso de recuperacion.
            </p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Areas de Tratamiento (Dark) -->
    <section id="areas-tratamiento" class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Areas de Tratamiento
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Rehabilitacion
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Oncologica Integral</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Abordaje especializado en cada area afectada por el cancer de cabeza y cuello y sus tratamientos.
            Protocolos basados en evidencia cientifica y adaptados a cada paciente.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-14 h-14 mb-6 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-white mb-3">Rehabilitacion de Deglucion Post-oncologica</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Evaluacion y tratamiento de la disfagia secundaria a cirugia o radioterapia de cabeza y cuello.
              Trabajo con ejercicios compensatorios, maniobras de proteccion de via aerea, adaptacion de consistencias
              alimentarias y fortalecimiento de la musculatura orofaringea para recuperar una deglucion segura y funcional.
            </p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-14 h-14 mb-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-white mb-3">Rehabilitacion de Voz</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Tratamiento de disfonias post-quirurgicas y post-radioterapia. Incluye rehabilitacion de voz alaringea
              en pacientes laringectomizados mediante tecnicas de voz esofagica, protesis fonatoria o electrolaringe.
              Trabajo en proyeccion vocal, calidad de voz y estrategias comunicativas funcionales.
            </p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-14 h-14 mb-6 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-white mb-3">Manejo de Mucositis y Xerostomia</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Abordaje terapeutico de la mucositis oral y la xerostomia (sequedad bucal) causadas por radioterapia
              y quimioterapia. Estrategias para mantener la hidratacion oral, facilitar la deglucion, reducir el dolor
              y mejorar la calidad de vida durante y despues del tratamiento oncologico.
            </p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-14 h-14 mb-6 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-white mb-3">Fotobiomodulacion en Oncologia</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Aplicacion de terapia laser de baja potencia (LLLT) como complemento en la rehabilitacion oncologica.
              La fotobiomodulacion ha demostrado beneficios en el manejo de mucositis oral, reduccion de dolor,
              control de edema post-quirurgico y promocion de la cicatrizacion tisular en pacientes oncologicos.
            </p>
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
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Para Quien Es</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Pacientes que Pueden
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Beneficiarse</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La rehabilitacion fonoaudiologica oncologica esta dirigida a pacientes en distintas etapas
            del proceso oncologico de cabeza y cuello.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div class="bg-gradient-to-br from-pink-50 to-white rounded-lg border border-pink-100 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes Post-cirugia de Cabeza y Cuello</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Personas que han sido operadas por tumores en lengua, laringe, faringe, cavidad oral o estructuras
              cervicales y necesitan rehabilitar funciones de deglucion, voz o habla.
            </p>
          </div>

          <div class="bg-gradient-to-br from-purple-50 to-white rounded-lg border border-purple-100 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes en Radioterapia</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Pacientes que reciben o han completado radioterapia en region de cabeza y cuello, con secuelas
              como mucositis, fibrosis, xerostomia o dificultad para tragar.
            </p>
          </div>

          <div class="bg-gradient-to-br from-teal-50 to-white rounded-lg border border-teal-100 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-teal-600 to-deep-blue-600 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes con Laringectomia</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Personas que han sido sometidas a laringectomia total o parcial y requieren rehabilitacion
              de voz alaringea mediante voz esofagica, protesis fonatoria o electrolaringe.
            </p>
          </div>

          <div class="bg-gradient-to-br from-deep-blue-50 to-white rounded-lg border border-deep-blue-100 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-deep-blue-600 to-teal-600 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes con Disfagia Oncologica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Personas con dificultad para tragar como consecuencia directa del tumor o de los efectos
              secundarios de quimioterapia, radioterapia o cirugia oncologica.
            </p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Link a Especialidades -->
    <section class="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <p class="text-lg text-slate-600 mb-6">
            Conoce todas nuestras areas de atencion fonoaudiologica especializada.
          </p>
          <NuxtLink to="/servicios/especialidades#oncologia"
            class="group inline-flex items-center gap-3 px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md hover:-translate-y-1">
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
            Agenda tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Rehabilitacion Oncologica
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Especializada en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Agenda tu hora con {{ clinic.professional }}. Evaluacion integral y plan de rehabilitacion personalizado
            para pacientes oncologicos de cabeza y cuello. Atencion presencial en {{ clinic.address.street }}, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="whatsappOnco" target="_blank" rel="noopener noreferrer"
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

          <!-- Related Services -->
          <div class="mt-12 pt-8 border-t border-white/10">
            <p class="text-sm text-slate-400 mb-4">Servicios relacionados en Concepcion:</p>
            <div class="flex flex-wrap justify-center gap-3">
              <NuxtLink to="/concepcion/disfagia" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200">
                Disfagia
              </NuxtLink>
              <NuxtLink to="/concepcion/fotobiomodulacion" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200">
                Fotobiomodulacion
              </NuxtLink>
              <NuxtLink to="/concepcion/neurorehabilitacion" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200">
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

const whatsappOnco = getWhatsAppLink('Hola, necesito atencion de fonoaudiologia oncologica en Concepcion')

const faqs = ref([
  {
    question: 'Cuando debo consultar al fonoaudiologo durante mi tratamiento oncologico?',
    answer: 'Lo ideal es consultar al fonoaudiologo lo antes posible, incluso antes de iniciar el tratamiento oncologico. La evaluacion previa permite establecer una linea base de las funciones de deglucion y voz, anticipar posibles dificultades y comenzar con ejercicios preventivos. Durante y despues del tratamiento, el seguimiento fonoaudiologico es clave para una rehabilitacion oportuna y efectiva.',
    open: false
  },
  {
    question: 'La fotobiomodulacion es segura para pacientes oncologicos?',
    answer: 'La fotobiomodulacion (terapia laser de baja potencia) es un tratamiento seguro y respaldado por evidencia cientifica para el manejo de mucositis oral, dolor y edema en pacientes oncologicos. Se aplica con parametros especificos y protocolos validados. Es importante que sea realizada por un profesional capacitado que conozca las indicaciones y contraindicaciones segun cada caso clinico particular.',
    open: false
  },
  {
    question: 'Se puede recuperar la voz despues de una laringectomia?',
    answer: 'Si, existen distintas alternativas para recuperar la comunicacion verbal despues de una laringectomia total. Las opciones incluyen la voz esofagica (aprender a producir sonido con el esofago), la protesis fonatoria (un dispositivo que se coloca quirurgicamente) y la electrolaringe (un aparato externo). El fonoaudiologo evalua cada caso y entrena al paciente en la tecnica mas adecuada segun sus condiciones.',
    open: false
  },
  {
    question: 'Cuanto dura la rehabilitacion de deglucion post-radioterapia?',
    answer: 'La duracion de la rehabilitacion depende de cada paciente, la dosis de radioterapia recibida, las estructuras afectadas y la severidad de la disfagia. Algunos pacientes mejoran en semanas, mientras que otros requieren meses de tratamiento. Lo importante es iniciar la rehabilitacion de forma temprana y mantener la constancia con los ejercicios indicados. El fonoaudiologo ajusta el plan segun la evolucion de cada persona.',
    open: false
  },
  {
    question: 'Trabajan en coordinacion con el equipo oncologico?',
    answer: `Si, el trabajo en equipo multidisciplinario es fundamental en oncologia. En ${clinic.center} trabajamos en coordinacion con oncologos, cirujanos de cabeza y cuello, radioterapeutas, nutricionistas y otros profesionales del equipo de salud. Esta coordinacion permite un abordaje integral del paciente y mejores resultados en la rehabilitacion.`,
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Fonoaudiologia Oncologica en Concepcion | FONOCAROH',
  description: `Fonoaudiologia oncologica en Concepcion. Rehabilitacion de voz, deglucion y habla para pacientes con cancer de cabeza y cuello. ${clinic.professional}, ${clinic.center}. ${clinic.address.street}.`,
  keywords: 'fonoaudiologia oncologica Concepcion, rehabilitacion oncologica cabeza cuello, disfagia oncologica, voz alaringea, laringectomia fonoaudiologia, mucositis oral tratamiento, fotobiomodulacion oncologia, CENAD Concepcion',
  ogTitle: 'Fonoaudiologia Oncologica en Concepcion - FONOCAROH',
  ogDescription: `Rehabilitacion especializada de voz, habla y deglucion para pacientes oncologicos. ${clinic.professional}, ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/fonoaudiologia-oncologica',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Fonoaudiologia Oncologica en Concepcion - FONOCAROH',
  twitterDescription: 'Rehabilitacion de voz y deglucion para pacientes oncologicos de cabeza y cuello. CENAD, Concepcion.'
})

// Structured Data
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/fonoaudiologia-oncologica' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Fonoaudiologia Oncologica en Concepcion",
        "description": "Rehabilitacion fonoaudiologica especializada para pacientes oncologicos de cabeza y cuello. Tratamiento de disfagia, voz alaringea, mucositis y fotobiomodulacion.",
        "url": "https://fonocaroh.com/concepcion/fonoaudiologia-oncologica",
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
          "name": "Cancer de cabeza y cuello - Rehabilitacion fonoaudiologica"
        },
        "lastReviewed": "2026-06-10"
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": clinic.fullName,
        "description": "Fonoaudiologa especialista en rehabilitacion oncologica de cabeza y cuello. Atencion clinica presencial en Concepcion.",
        "url": "https://fonocaroh.com/concepcion/fonoaudiologia-oncologica",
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
            "name": "Cuando debo consultar al fonoaudiologo durante mi tratamiento oncologico?",
            "acceptedAnswer": { "@type": "Answer", "text": "Lo ideal es consultar al fonoaudiologo lo antes posible, incluso antes de iniciar el tratamiento oncologico. La evaluacion previa permite establecer una linea base y comenzar con ejercicios preventivos." }
          },
          {
            "@type": "Question",
            "name": "La fotobiomodulacion es segura para pacientes oncologicos?",
            "acceptedAnswer": { "@type": "Answer", "text": "La fotobiomodulacion es un tratamiento seguro y respaldado por evidencia cientifica para el manejo de mucositis oral, dolor y edema en pacientes oncologicos, aplicada con parametros especificos y protocolos validados." }
          },
          {
            "@type": "Question",
            "name": "Se puede recuperar la voz despues de una laringectomia?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, existen alternativas como la voz esofagica, la protesis fonatoria y la electrolaringe. El fonoaudiologo evalua cada caso y entrena al paciente en la tecnica mas adecuada." }
          },
          {
            "@type": "Question",
            "name": "Cuanto dura la rehabilitacion de deglucion post-radioterapia?",
            "acceptedAnswer": { "@type": "Answer", "text": "La duracion depende de cada paciente, la dosis de radioterapia, las estructuras afectadas y la severidad. Algunos pacientes mejoran en semanas, otros requieren meses de tratamiento." }
          },
          {
            "@type": "Question",
            "name": "Trabajan en coordinacion con el equipo oncologico?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, trabajamos en coordinacion con oncologos, cirujanos de cabeza y cuello, radioterapeutas, nutricionistas y otros profesionales para un abordaje integral del paciente." }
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
          { "@type": "ListItem", "position": 3, "name": "Fonoaudiologia Oncologica", "item": "https://fonocaroh.com/concepcion/fonoaudiologia-oncologica" }
        ]
      })
    }
  ]
})
</script>


