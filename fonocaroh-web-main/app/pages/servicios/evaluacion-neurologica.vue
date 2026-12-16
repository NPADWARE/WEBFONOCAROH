<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">

        <!-- Breadcrumb -->
        <nav class="mb-8" aria-label="Breadcrumb">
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
            <li class="text-deep-blue-800 font-semibold">Evaluaci&oacute;n Neurol&oacute;gica</li>
          </ol>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Servicio Cl&iacute;nico Especializado</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Evaluaci&oacute;n Fonoaudiol&oacute;gica
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Neurol&oacute;gica</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Evaluaci&oacute;n integral y especializada de las funciones comunicativas y deglutorias
              en pacientes con patolog&iacute;a neurol&oacute;gica. Diagn&oacute;stico preciso con instrumentos estandarizados
              para definir un plan de rehabilitaci&oacute;n basado en evidencia.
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
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">A&ntilde;os Experiencia</div>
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
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Concepci&oacute;n</div>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20evaluaci%C3%B3n%20fonoaudiol%C3%B3gica%20neurol%C3%B3gica" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Evaluaci&oacute;n por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Conocer M&aacute;s
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-teal-600/10 via-deep-blue-600/5 to-teal-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henr&iacute;quez realizando evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica en CENAD, Concepci&oacute;n"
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
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Evaluaci&oacute;n Integral</div>
                    <div class="text-lg font-bold text-slate-900">Protocolos Estandarizados</div>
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

    <!-- Qu&eacute; es la Evaluaci&oacute;n Fonoaudiol&oacute;gica Neurol&oacute;gica -->
    <section id="que-es" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-16 items-center">

          <div class="space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Definici&oacute;n y Alcance</span>
              </span>
              <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                &iquest;Qu&eacute; es la Evaluaci&oacute;n Fonoaudiol&oacute;gica
                <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Neurol&oacute;gica?</span>
              </h2>
            </div>

            <p class="text-lg text-slate-600 leading-relaxed">
              La evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica es un proceso cl&iacute;nico integral que permite identificar,
              caracterizar y cuantificar las alteraciones en el habla, lenguaje, voz, degluci&oacute;n y funciones
              cognitivo-comunicativas derivadas de patolog&iacute;as neurol&oacute;gicas como accidentes cerebrovasculares (ACV),
              traumatismos craneoencef&aacute;licos (TEC), enfermedades neurodegenerativas y otras condiciones del sistema nervioso.
            </p>

            <p class="text-lg text-slate-600 leading-relaxed">
              Esta evaluaci&oacute;n constituye el <strong class="text-slate-900">primer paso fundamental</strong> para
              establecer un diagn&oacute;stico fonoaudiol&oacute;gico preciso, definir la severidad de las alteraciones y
              dise&ntilde;ar un plan de intervenci&oacute;n terap&eacute;utico personalizado y basado en evidencia cient&iacute;fica.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <p class="text-slate-700 text-sm">Diagn&oacute;stico cl&iacute;nico preciso y diferencial</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <p class="text-slate-700 text-sm">Determinaci&oacute;n de severidad y pron&oacute;stico</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <p class="text-slate-700 text-sm">Plan terap&eacute;utico personalizado</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <p class="text-slate-700 text-sm">L&iacute;nea base para medir avances</p>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <div class="bg-gradient-to-br from-slate-50 to-teal-50 rounded-2xl p-8 border border-teal-100">
              <h3 class="text-xl font-bold text-slate-900 mb-4">&iquest;Cu&aacute;ndo se necesita esta evaluaci&oacute;n?</h3>
              <ul class="space-y-3">
                <li v-for="(item, index) in indicaciones" :key="index" class="flex items-start gap-3">
                  <div class="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-pink-600 text-xs font-bold">{{ index + 1 }}</span>
                  </div>
                  <p class="text-slate-700 text-sm leading-relaxed">{{ item }}</p>
                </li>
              </ul>
            </div>

            <div class="bg-gradient-to-br from-deep-blue-50 to-purple-50 rounded-2xl p-8 border border-deep-blue-100">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 mb-2">Importancia Cl&iacute;nica</h4>
                  <p class="text-slate-600 text-sm leading-relaxed">
                    Una evaluaci&oacute;n neurol&oacute;gica oportuna y precisa permite iniciar la rehabilitaci&oacute;n en el momento
                    adecuado, optimizando la neuroplasticidad y maximizando las posibilidades de recuperaci&oacute;n funcional del paciente.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Tipos de Evaluaci&oacute;n -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">&Aacute;reas de Evaluaci&oacute;n</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Tipos de Evaluaci&oacute;n
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fonoaudiol&oacute;gica Neurol&oacute;gica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La evaluaci&oacute;n abarca m&uacute;ltiples dimensiones de la comunicaci&oacute;n y la degluci&oacute;n, adaptando los protocolos
            al cuadro cl&iacute;nico y necesidades espec&iacute;ficas de cada paciente.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div v-for="(tipo, index) in tiposEvaluacion" :key="index"
            class="group bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center" :class="tipo.iconBg">
                <svg class="w-7 h-7" :class="tipo.iconColor" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="tipo.iconPath"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wide mb-4" :class="tipo.badgeClass">{{ tipo.badge }}</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">{{ tipo.title }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-4">{{ tipo.description }}</p>
            <ul class="space-y-2">
              <li v-for="(item, i) in tipo.items" :key="i" class="flex items-start gap-2 text-sm text-slate-600">
                <svg class="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>

    <!-- Instrumentos y Protocolos -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-white/10 border border-white/20 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="text-teal-300">Instrumentos y Protocolos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Herramientas de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Evaluaci&oacute;n Cl&iacute;nica</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Utilizamos instrumentos estandarizados y protocolos validados internacionalmente para garantizar
            evaluaciones objetivas, confiables y replicables.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="(instrumento, index) in instrumentos" :key="index"
            class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-12 h-12 mb-4 rounded-lg flex items-center justify-center" :class="instrumento.iconBg">
              <svg class="w-6 h-6" :class="instrumento.iconColor" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="instrumento.iconPath"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">{{ instrumento.title }}</h3>
            <p class="text-slate-400 text-sm mb-3">{{ instrumento.description }}</p>
            <ul class="space-y-1.5">
              <li v-for="(item, i) in instrumento.items" :key="i" class="flex items-start gap-2 text-xs text-slate-400">
                <svg class="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Qu&eacute; Esperar Durante la Evaluaci&oacute;n -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Proceso de Evaluaci&oacute;n</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            &iquest;Qu&eacute; Esperar Durante la
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Evaluaci&oacute;n?</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Conoce el proceso paso a paso de una evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica completa,
            desde la entrevista inicial hasta la entrega de resultados.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(paso, index) in procesoPasos" :key="index" class="relative text-center">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {{ index + 1 }}
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">{{ paso.title }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ paso.description }}</p>
            <div class="mt-4 px-4 py-2 bg-slate-50 rounded-lg">
              <span class="text-xs font-semibold text-deep-blue-800">{{ paso.detail }}</span>
            </div>
          </div>
        </div>

        <!-- Informaci&oacute;n adicional -->
        <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-gradient-to-br from-teal-50 to-deep-blue-50 rounded-2xl p-8 border border-teal-100 text-center">
            <div class="w-14 h-14 mx-auto mb-4 bg-teal-100 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h4 class="font-bold text-slate-900 mb-2">Duraci&oacute;n</h4>
            <p class="text-slate-600 text-sm">La evaluaci&oacute;n completa tiene una duraci&oacute;n aproximada de <strong>60 a 90 minutos</strong>, dependiendo del cuadro cl&iacute;nico.</p>
          </div>

          <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 border border-pink-100 text-center">
            <div class="w-14 h-14 mx-auto mb-4 bg-pink-100 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h4 class="font-bold text-slate-900 mb-2">Informe Cl&iacute;nico</h4>
            <p class="text-slate-600 text-sm">Se entrega un <strong>informe detallado</strong> con diagn&oacute;stico, resultados cuantitativos y plan de intervenci&oacute;n sugerido.</p>
          </div>

          <div class="bg-gradient-to-br from-deep-blue-50 to-teal-50 rounded-2xl p-8 border border-deep-blue-100 text-center">
            <div class="w-14 h-14 mx-auto mb-4 bg-deep-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h4 class="font-bold text-slate-900 mb-2">Trabajo Interdisciplinario</h4>
            <p class="text-slate-600 text-sm">Coordinaci&oacute;n con <strong>neur&oacute;logos, kinesi&oacute;logos y terapeutas ocupacionales</strong> para un abordaje integral.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Preguntas Frecuentes</span>
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              Resuelve tus
              <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Dudas</span>
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed">
              Respuestas a las consultas m&aacute;s comunes sobre la evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica.
            </p>
          </div>

          <div class="space-y-4">
            <div v-for="(faq, index) in faqs" :key="index"
              class="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-200"
              :class="{ 'shadow-md border-pink-200': faq.open }">
              <button
                @click="toggleFaq(index)"
                class="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-pink-300 rounded-xl">
                <span class="text-lg font-semibold text-slate-900 pr-4">{{ faq.question }}</span>
                <svg class="w-5 h-5 text-pink-600 flex-shrink-0 transition-transform duration-200"
                  :class="{ 'rotate-180': faq.open }"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div v-show="faq.open" class="px-6 pb-6">
                <p class="text-slate-600 leading-relaxed">{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center space-y-8">
          <span class="inline-block px-4 py-2 bg-white/10 border border-white/20 font-semibold text-sm uppercase tracking-wide rounded-full">
            <span class="text-teal-300">Agenda tu Evaluaci&oacute;n</span>
          </span>

          <h2 class="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Comienza tu Proceso de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Evaluaci&oacute;n Neurol&oacute;gica</span>
          </h2>

          <p class="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Agenda tu hora de evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica con Carolina Henr&iacute;quez en CENAD, Concepci&oacute;n.
            M&aacute;s de 11 a&ntilde;os de experiencia cl&iacute;nica en neurorehabilitaci&oacute;n.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a href="https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20evaluaci%C3%B3n%20fonoaudiol%C3%B3gica%20neurol%C3%B3gica" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
              <span class="flex items-center gap-2">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Agendar por WhatsApp
                <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </span>
            </a>

            <NuxtLink to="/servicios"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 transition-all duration-200 hover:bg-white/20 hover:shadow-md">
              <span class="flex items-center gap-2">
                Ver Todos los Servicios
              </span>
            </NuxtLink>
          </div>

          <!-- Ubicaci&oacute;n -->
          <div class="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-400 text-sm">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span>CENAD &mdash; O'Higgins 236, Of. 411, Concepci&oacute;n</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>Lunes a Viernes, 9:00 - 18:00</span>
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
import { ref, reactive } from 'vue'

// Indicaciones para evaluaci&oacute;n
const indicaciones = ref([
  'Post accidente cerebrovascular (ACV) isqu&eacute;mico o hemorr&aacute;gico',
  'Traumatismo craneoencef&aacute;lico (TEC) leve, moderado o severo',
  'Enfermedades neurodegenerativas: Parkinson, ELA, esclerosis m&uacute;ltiple',
  'Tumores cerebrales pre y post cirug&iacute;a',
  'Par&aacute;lisis facial perif&eacute;rica o central',
  'Dificultades para tragar (disfagia) de origen neurol&oacute;gico',
  'Alteraciones del habla o lenguaje de inicio s&uacute;bito'
])

// Tipos de evaluaci&oacute;n
const tiposEvaluacion = ref([
  {
    title: 'Evaluaci&oacute;n del Habla',
    badge: 'Habla',
    badgeClass: 'bg-teal-50 text-teal-700',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    iconPath: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
    description: 'Evaluaci&oacute;n de los mecanismos motores del habla, articulaci&oacute;n, prosodia, fluidez y programaci&oacute;n motora del habla.',
    items: [
      'Disartria: clasificaci&oacute;n y severidad',
      'Apraxia del habla: evaluaci&oacute;n sistem&aacute;tica',
      'Inteligibilidad y naturalidad del habla',
      'Velocidad, ritmo y prosodia'
    ]
  },
  {
    title: 'Evaluaci&oacute;n del Lenguaje',
    badge: 'Lenguaje',
    badgeClass: 'bg-deep-blue-50 text-deep-blue-700',
    iconBg: 'bg-deep-blue-100',
    iconColor: 'text-deep-blue-800',
    iconPath: 'M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129',
    description: 'An&aacute;lisis de las capacidades ling&uuml;&iacute;sticas receptivas y expresivas, incluyendo comprensi&oacute;n, denominaci&oacute;n, repetici&oacute;n y discurso.',
    items: [
      'Afasia: tipo, severidad y perfil ling&uuml;&iacute;stico',
      'Comprensi&oacute;n auditiva y lectora',
      'Expresi&oacute;n oral y escrita',
      'Denominaci&oacute;n y fluencia verbal'
    ]
  },
  {
    title: 'Evaluaci&oacute;n de la Voz',
    badge: 'Voz',
    badgeClass: 'bg-purple-50 text-purple-700',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    iconPath: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3',
    description: 'Valoraci&oacute;n de la calidad vocal, par&aacute;metros ac&uacute;sticos y funcionalidad de la fonaci&oacute;n en contexto neurol&oacute;gico.',
    items: [
      'Disfon&iacute;a neurol&oacute;gica: tipo y origen',
      'Calidad vocal: soprosidad, aspereza, tensi&oacute;n',
      'Tiempo m&aacute;ximo de fonaci&oacute;n',
      'Coordinaci&oacute;n fonorespiratoria'
    ]
  },
  {
    title: 'Evaluaci&oacute;n de la Degluci&oacute;n',
    badge: 'Degluci&oacute;n',
    badgeClass: 'bg-pink-50 text-pink-700',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    iconPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
    description: 'Evaluaci&oacute;n cl&iacute;nica de la degluci&oacute;n para identificar disfagia orofar&iacute;ngea, riesgo de aspiraci&oacute;n y necesidad de modificaciones diet&eacute;ticas.',
    items: [
      'Evaluaci&oacute;n cl&iacute;nica de la degluci&oacute;n (ECD)',
      'Screening de disfagia y riesgo aspirativo',
      'Evaluaci&oacute;n de consistencias y vol&uacute;menes',
      'Recomendaciones diet&eacute;ticas IDDSI'
    ]
  },
  {
    title: 'Funciones Cognitivo-Comunicativas',
    badge: 'Cognici&oacute;n',
    badgeClass: 'bg-teal-50 text-teal-700',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    description: 'Valoraci&oacute;n de las funciones cognitivas que impactan la comunicaci&oacute;n: atenci&oacute;n, memoria, funciones ejecutivas y pragm&aacute;tica.',
    items: [
      'Atenci&oacute;n sostenida y selectiva',
      'Memoria de trabajo y verbal',
      'Funciones ejecutivas comunicativas',
      'Pragm&aacute;tica y habilidades discursivas'
    ]
  }
])

// Instrumentos y protocolos
const instrumentos = ref([
  {
    title: 'Tests Estandarizados de Lenguaje',
    description: 'Bater&iacute;as de evaluaci&oacute;n validadas para diagn&oacute;stico de afasia y trastornos del lenguaje.',
    iconBg: 'bg-teal-500/20',
    iconColor: 'text-teal-400',
    iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    items: [
      'Test de Boston para diagn&oacute;stico de afasia',
      'Western Aphasia Battery (WAB)',
      'Token Test',
      'Test de Denominaci&oacute;n de Boston'
    ]
  },
  {
    title: 'Protocolos de Evaluaci&oacute;n del Habla',
    description: 'Instrumentos cl&iacute;nicos para evaluar disartria, apraxia y otros trastornos motores del habla.',
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    iconPath: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
    items: [
      'Protocolo de evaluaci&oacute;n de disartria',
      'Escala de inteligibilidad del habla',
      'Evaluaci&oacute;n de apraxia del habla',
      'An&aacute;lisis perceptual de voz'
    ]
  },
  {
    title: 'Evaluaci&oacute;n de Degluci&oacute;n',
    description: 'Protocolos cl&iacute;nicos e instrumentales para screening y evaluaci&oacute;n de la disfagia.',
    iconBg: 'bg-pink-500/20',
    iconColor: 'text-pink-400',
    iconPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
    items: [
      'EAT-10 (Eating Assessment Tool)',
      'GUSS (Gugging Swallowing Screen)',
      'Evaluaci&oacute;n cl&iacute;nica con consistencias IDDSI',
      'Auscultaci&oacute;n cervical'
    ]
  },
  {
    title: 'Escalas Funcionales',
    description: 'Medidas de resultado para cuantificar el impacto funcional y monitorear avances terap&eacute;uticos.',
    iconBg: 'bg-deep-blue-500/20',
    iconColor: 'text-deep-blue-400',
    iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    items: [
      'FOIS (Functional Oral Intake Scale)',
      'ASHA NOMS (National Outcome Measures)',
      'Escala de Severidad de Afasia',
      'FIM (Functional Independence Measure)'
    ]
  },
  {
    title: 'Evaluaci&oacute;n Cognitivo-Comunicativa',
    description: 'Tests para valorar las funciones cognitivas que subyacen a la comunicaci&oacute;n efectiva.',
    iconBg: 'bg-teal-500/20',
    iconColor: 'text-teal-400',
    iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    items: [
      'MoCA (Montreal Cognitive Assessment)',
      'Trail Making Test A y B',
      'Fluencia verbal fon&eacute;mica y sem&aacute;ntica',
      'Test de Stroop'
    ]
  },
  {
    title: 'Tecnolog&iacute;a Complementaria',
    description: 'Herramientas tecnol&oacute;gicas para complementar la evaluaci&oacute;n cl&iacute;nica y aumentar la precisi&oacute;n diagn&oacute;stica.',
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    iconPath: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    items: [
      'Electromiograf&iacute;a de superficie (sEMG)',
      'Ecograf&iacute;a submental&oacute;n',
      'Registro audiovisual para an&aacute;lisis',
      'Software de an&aacute;lisis ac&uacute;stico vocal'
    ]
  }
])

// Proceso de evaluaci&oacute;n - pasos
const procesoPasos = ref([
  {
    title: 'Entrevista Cl&iacute;nica',
    description: 'Recolecci&oacute;n de antecedentes m&eacute;dicos, historia cl&iacute;nica y motivo de consulta con paciente y familia.',
    detail: '15-20 minutos aprox.'
  },
  {
    title: 'Evaluaci&oacute;n Espec&iacute;fica',
    description: 'Aplicaci&oacute;n de tests estandarizados y protocolos cl&iacute;nicos seg&uacute;n el cuadro neurol&oacute;gico del paciente.',
    detail: '30-45 minutos aprox.'
  },
  {
    title: 'An&aacute;lisis e Integraci&oacute;n',
    description: 'Interpretaci&oacute;n de resultados, diagn&oacute;stico diferencial y correlaci&oacute;n con la condici&oacute;n neurol&oacute;gica.',
    detail: 'An&aacute;lisis profesional'
  },
  {
    title: 'Devoluci&oacute;n y Plan',
    description: 'Comunicaci&oacute;n de resultados al paciente y familia, con plan de intervenci&oacute;n terap&eacute;utica detallado.',
    detail: 'Informe escrito incluido'
  }
])

// FAQ
const faqs = reactive([
  {
    question: '&iquest;Qu&eacute; diferencia hay entre una evaluaci&oacute;n fonoaudiol&oacute;gica general y una neurol&oacute;gica?',
    answer: 'La evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica se enfoca espec&iacute;ficamente en las alteraciones de la comunicaci&oacute;n y degluci&oacute;n causadas por lesiones o enfermedades del sistema nervioso central o perif&eacute;rico. Utiliza protocolos e instrumentos especializados que permiten identificar el tipo, severidad y localizaci&oacute;n de la alteraci&oacute;n, correlacion&aacute;ndola con el diagn&oacute;stico neurol&oacute;gico. A diferencia de una evaluaci&oacute;n general, se requiere un conocimiento profundo de neuroanatom&iacute;a, neuropatolog&iacute;a y los mecanismos de recuperaci&oacute;n neural.',
    open: false
  },
  {
    question: '&iquest;Cu&aacute;nto tiempo dura la evaluaci&oacute;n y cu&aacute;ntas sesiones se necesitan?',
    answer: 'La evaluaci&oacute;n completa tiene una duraci&oacute;n aproximada de 60 a 90 minutos, aunque puede variar seg&uacute;n la complejidad del cuadro cl&iacute;nico y la tolerancia del paciente. En la mayor&iacute;a de los casos, una sola sesi&oacute;n es suficiente. Sin embargo, en pacientes con fatiga marcada o cuadros complejos que requieren m&uacute;ltiples &aacute;reas de evaluaci&oacute;n, puede dividirse en dos sesiones para garantizar la fiabilidad de los resultados.',
    open: false
  },
  {
    question: '&iquest;Necesito derivaci&oacute;n m&eacute;dica para realizar la evaluaci&oacute;n?',
    answer: 'No es estrictamente necesaria una derivaci&oacute;n m&eacute;dica para agendar una evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica. Sin embargo, es recomendable contar con informes m&eacute;dicos previos (informes de neurolog&iacute;a, im&aacute;genes, ex&aacute;menes complementarios) que aporten contexto sobre la condici&oacute;n neurol&oacute;gica del paciente. Esto permite una evaluaci&oacute;n m&aacute;s precisa y un mejor diagn&oacute;stico diferencial.',
    open: false
  },
  {
    question: '&iquest;Qu&eacute; debo llevar el d&iacute;a de la evaluaci&oacute;n?',
    answer: 'Es importante traer todos los informes m&eacute;dicos disponibles: epicrisis, informes de neurolog&iacute;a, resultados de im&aacute;genes (TAC, resonancia magn&eacute;tica), informes de otros profesionales y listado de medicamentos actuales. Si el paciente utiliza pr&oacute;tesis dental, lentes &oacute;pticos o aud&iacute;fonos, debe asistir con ellos. Es recomendable asistir acompa&ntilde;ado por un familiar o cuidador que conozca la historia cl&iacute;nica del paciente.',
    open: false
  },
  {
    question: '&iquest;Se entrega un informe escrito de los resultados?',
    answer: 'S&iacute;, tras la evaluaci&oacute;n se elabora un informe cl&iacute;nico completo que incluye: antecedentes relevantes, resultados cuantitativos y cualitativos de cada &aacute;rea evaluada, diagn&oacute;stico fonoaudiol&oacute;gico, nivel de severidad, pron&oacute;stico y plan de intervenci&oacute;n terap&eacute;utica sugerido. Este informe puede ser compartido con el equipo m&eacute;dico tratante para coordinar el abordaje interdisciplinario del paciente.'
  }
])

// Toggle FAQ
const toggleFaq = (index) => {
  faqs[index].open = !faqs[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Evaluaci&oacute;n Fonoaudiol&oacute;gica Neurol&oacute;gica en Concepci&oacute;n | FONOCAROH',
  description: 'Evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica especializada en Concepci&oacute;n. Diagn&oacute;stico de habla, lenguaje, voz, degluci&oacute;n y funciones cognitivo-comunicativas con protocolos estandarizados. Carolina Henr&iacute;quez, CENAD.',
  keywords: 'evaluaci&oacute;n fonoaudiol&oacute;gica neurol&oacute;gica Concepci&oacute;n, evaluaci&oacute;n neurorehabilitaci&oacute;n, diagn&oacute;stico fonoaudiol&oacute;gico, afasia evaluaci&oacute;n, disfagia evaluaci&oacute;n, disartria, fonoaudi&oacute;loga Concepci&oacute;n, CENAD, Carolina Henr&iacute;quez',
  ogTitle: 'Evaluaci&oacute;n Fonoaudiol&oacute;gica Neurol&oacute;gica Especializada - Concepci&oacute;n',
  ogDescription: 'Evaluaci&oacute;n integral de habla, lenguaje, voz, degluci&oacute;n y cognici&oacute;n en pacientes neurol&oacute;gicos. Protocolos estandarizados. CENAD, Concepci&oacute;n.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/servicios/evaluacion-neurologica',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Evaluaci&oacute;n Fonoaudiol&oacute;gica Neurol&oacute;gica en Concepci&oacute;n - FONOCAROH',
  twitterDescription: 'Diagn&oacute;stico especializado de alteraciones comunicativas y deglutorias de origen neurol&oacute;gico. CENAD, Concepci&oacute;n.'
})

// Structured Data - JSON-LD
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Evaluaci\u00f3n Fonoaudiol\u00f3gica Neurol\u00f3gica en Concepci\u00f3n",
        "description": "Evaluaci\u00f3n fonoaudiol\u00f3gica neurol\u00f3gica especializada. Diagn\u00f3stico de habla, lenguaje, voz, degluci\u00f3n y funciones cognitivo-comunicativas con instrumentos estandarizados.",
        "url": "https://fonocaroh.com/servicios/evaluacion-neurologica",
        "medicalAudience": {
          "@type": "MedicalAudience",
          "audienceType": "Patient"
        },
        "specialty": {
          "@type": "MedicalSpecialty",
          "name": "Speech-Language Pathology"
        },
        "mainEntity": {
          "@type": "MedicalProcedure",
          "name": "Evaluaci\u00f3n Fonoaudiol\u00f3gica Neurol\u00f3gica",
          "procedureType": "DiagnosticProcedure",
          "description": "Evaluaci\u00f3n integral de las funciones comunicativas y deglutorias en pacientes con patolog\u00eda neurol\u00f3gica.",
          "howPerformed": "Entrevista cl\u00ednica, aplicaci\u00f3n de tests estandarizados, an\u00e1lisis e integraci\u00f3n de resultados, devoluci\u00f3n y plan terap\u00e9utico.",
          "preparation": "Llevar informes m\u00e9dicos, im\u00e1genes y listado de medicamentos. Asistir acompa\u00f1ado de familiar o cuidador.",
          "followup": "Informe cl\u00ednico detallado con diagn\u00f3stico, resultados y plan de intervenci\u00f3n.",
          "status": "EventScheduled"
        },
        "provider": {
          "@type": "Person",
          "name": "Carolina Henr\u00edquez",
          "jobTitle": "Fonoaudi\u00f3loga Especialista en Neurorehabilitaci\u00f3n",
          "worksFor": {
            "@type": "MedicalBusiness",
            "name": "FONOCAROH",
            "url": "https://fonocaroh.com"
          }
        },
        "locationCreated": {
          "@type": "Place",
          "name": "CENAD",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Libertador Gral. Bernardo O'Higgins 236, Oficina 411",
            "addressLocality": "Concepci\u00f3n",
            "addressRegion": "B\u00edo B\u00edo",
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
            "name": "\u00bfQu\u00e9 diferencia hay entre una evaluaci\u00f3n fonoaudiol\u00f3gica general y una neurol\u00f3gica?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La evaluaci\u00f3n fonoaudiol\u00f3gica neurol\u00f3gica se enfoca espec\u00edficamente en las alteraciones de la comunicaci\u00f3n y degluci\u00f3n causadas por lesiones o enfermedades del sistema nervioso central o perif\u00e9rico. Utiliza protocolos e instrumentos especializados que permiten identificar el tipo, severidad y localizaci\u00f3n de la alteraci\u00f3n, correlacion\u00e1ndola con el diagn\u00f3stico neurol\u00f3gico."
            }
          },
          {
            "@type": "Question",
            "name": "\u00bfCu\u00e1nto tiempo dura la evaluaci\u00f3n y cu\u00e1ntas sesiones se necesitan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La evaluaci\u00f3n completa tiene una duraci\u00f3n aproximada de 60 a 90 minutos. En la mayor\u00eda de los casos, una sola sesi\u00f3n es suficiente. En pacientes con cuadros complejos, puede dividirse en dos sesiones."
            }
          },
          {
            "@type": "Question",
            "name": "\u00bfNecesito derivaci\u00f3n m\u00e9dica para realizar la evaluaci\u00f3n?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No es estrictamente necesaria una derivaci\u00f3n m\u00e9dica. Sin embargo, es recomendable contar con informes m\u00e9dicos previos que aporten contexto sobre la condici\u00f3n neurol\u00f3gica del paciente."
            }
          },
          {
            "@type": "Question",
            "name": "\u00bfQu\u00e9 debo llevar el d\u00eda de la evaluaci\u00f3n?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Informes m\u00e9dicos disponibles (epicrisis, informes de neurolog\u00eda, im\u00e1genes), listado de medicamentos actuales, pr\u00f3tesis dental, lentes o aud\u00edfonos si los utiliza, y asistir acompa\u00f1ado por un familiar o cuidador."
            }
          },
          {
            "@type": "Question",
            "name": "\u00bfSe entrega un informe escrito de los resultados?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "S\u00ed, se elabora un informe cl\u00ednico completo con antecedentes, resultados cuantitativos y cualitativos, diagn\u00f3stico fonoaudiol\u00f3gico, nivel de severidad, pron\u00f3stico y plan de intervenci\u00f3n terap\u00e9utica sugerido."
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
            "name": "Evaluaci\u00f3n Neurol\u00f3gica",
            "item": "https://fonocaroh.com/servicios/evaluacion-neurologica"
          }
        ]
      })
    }
  ]
})
</script>


