<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Breadcrumb -->
    <nav aria-label="Breadcrumb" class="bg-white border-b border-slate-200">
      <div class="container mx-auto px-6 lg:px-12 py-4">
        <ol itemscope itemtype="https://schema.org/BreadcrumbList" class="flex items-center space-x-2 text-sm">
          <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <NuxtLink itemprop="item" to="/" class="text-deep-blue-800 hover:text-pink-600 transition-colors">
              <span itemprop="name">Inicio</span>
            </NuxtLink>
            <meta itemprop="position" content="1" />
          </li>
          <span class="text-slate-400">/</span>
          <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <NuxtLink itemprop="item" to="/concepcion" class="text-deep-blue-800 hover:text-pink-600 transition-colors">
              <span itemprop="name">Concepcion</span>
            </NuxtLink>
            <meta itemprop="position" content="2" />
          </li>
          <span class="text-slate-400">/</span>
          <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <span itemprop="name" class="text-slate-500 font-semibold">Fotobiomodulacion</span>
            <meta itemprop="position" content="3" />
          </li>
        </ol>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Laserterapia Especializada</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Fotobiomodulacion en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Fonoaudiologia - Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Terapia laser de baja potencia aplicada a la rehabilitacion orofacial, paralisis facial, disfagia y dolor orofacial. Tratamiento basado en evidencia cientifica en {{ clinic.center }}, Concepcion.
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
              <a :href="getWhatsAppLink('Hola, me interesa la fotobiomodulacion en Concepcion')" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Consulta por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es-pbm"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Conocer Mas
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/5 to-purple-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henriquez - Fonoaudiologa especialista en fotobiomodulacion en Concepcion"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Especialista en PBM</div>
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

    <!-- Que es la Fotobiomodulacion - Educational Section -->
    <section id="que-es-pbm" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Conoce el Tratamiento</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Fotobiomodulacion Aplicada a
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fonoaudiologia</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Entender el tratamiento es el primer paso para tomar una buena decision. Aqui te explicamos de forma clara en que consiste la fotobiomodulacion y como puede ayudarte.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Que es la Fotobiomodulacion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">La fotobiomodulacion, tambien conocida como laserterapia de baja potencia (LLLT), es un tratamiento no invasivo que utiliza luz laser de baja intensidad para estimular la reparacion y regeneracion de los tejidos. No produce dolor, no requiere anestesia y se aplica directamente sobre la zona a tratar. Es una tecnica segura, respaldada por investigacion cientifica y utilizada en centros de rehabilitacion alrededor del mundo.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Como Funciona</h3>
            <p class="text-slate-600 text-sm leading-relaxed">La luz laser penetra en los tejidos y actua a nivel celular, estimulando las mitocondrias para producir mas energia (ATP). Esto activa procesos naturales de regeneracion celular, reduce la inflamacion, mejora la circulacion sanguinea y promueve la reparacion de nervios y musculos danados. En fonoaudiologia, se aplica sobre la musculatura orofacial, el nervio facial y estructuras involucradas en la deglucion y el habla.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Evidencia Cientifica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Los protocolos de fotobiomodulacion que utilizamos estan respaldados por estudios publicados en revistas cientificas indexadas. La evidencia demuestra beneficios en la recuperacion de paralisis facial, manejo del dolor orofacial, rehabilitacion de la deglucion y regeneracion nerviosa. Trabajamos con un enfoque basado en evidencia (EBE), adaptando los parametros a cada paciente segun la mejor investigacion disponible.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Aplicaciones Clinicas - Dark Section -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Aplicaciones Clinicas
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Condiciones Tratadas con
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Fotobiomodulacion en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            La fotobiomodulacion se utiliza como complemento al tratamiento fonoaudiologico convencional en diversas condiciones clinicas del area orofacial y laringea.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Paralisis Facial</h3>
            <p class="text-slate-400 text-sm mb-3">Estimulacion del nervio facial para recuperar la movilidad y simetria del rostro. Tratamiento complementario en paralisis de Bell y paralisis facial post-quirurgica.</p>
            <NuxtLink to="/concepcion/paralisis-facial" class="inline-flex items-center text-pink-400 text-sm font-medium hover:text-pink-300 transition-colors">
              Ver mas
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
            </NuxtLink>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Disfagia y Deglucion</h3>
            <p class="text-slate-400 text-sm mb-3">Complemento en la rehabilitacion de la deglucion para estimular la musculatura supra e infrahioidea. Disfagia post-ACV, neurodegenerativa y post-intubacion.</p>
            <NuxtLink to="/concepcion/disfagia" class="inline-flex items-center text-pink-400 text-sm font-medium hover:text-pink-300 transition-colors">
              Ver mas
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
            </NuxtLink>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Dolor Orofacial / ATM</h3>
            <p class="text-slate-400 text-sm mb-3">Manejo del dolor orofacial cronico y agudo. Tratamiento de disfuncion de la articulacion temporomandibular (ATM), neuralgia del trigemino y dolor miofascial.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-deep-blue-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Regeneracion Nerviosa</h3>
            <p class="text-slate-400 text-sm mb-3">Estimulacion de la neuroplasticidad y regeneracion de fibras nerviosas perifericas. Complemento en la rehabilitacion post-ACV y traumatismo craneoencefalico.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Post-cirugia de Cabeza y Cuello</h3>
            <p class="text-slate-400 text-sm mb-3">Aceleracion de la cicatrizacion y recuperacion tisular post-quirurgica. Manejo de mucositis oral, ulceras y rehabilitacion post-oncologica de cabeza y cuello.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Tinnitus</h3>
            <p class="text-slate-400 text-sm mb-3">Evaluacion y tratamiento complementario para pacientes con acufenos. La fotobiomodulacion puede contribuir a la modulacion de la percepcion del tinnitus.</p>
            <NuxtLink to="/concepcion/tinnitus" class="inline-flex items-center text-pink-400 text-sm font-medium hover:text-pink-300 transition-colors">
              Ver mas
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
            </NuxtLink>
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
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Para Quien Es</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            La Fotobiomodulacion Puede
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Ayudarte Si</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Este tratamiento es adecuado para pacientes adultos con diversas condiciones clinicas del area orofacial y laringea. Conoce si tu caso puede beneficiarse.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3 leading-snug">Pacientes con Paralisis Facial</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Si tienes paralisis de Bell, paralisis facial post-quirurgica o dificultad para mover un lado del rostro, la fotobiomodulacion puede acelerar tu recuperacion.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3 leading-snug">Pacientes con Disfagia</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Si presentas dificultad para tragar alimentos o liquidos tras un ACV, cirugia o condicion neurologica, la fotobiomodulacion complementa tu rehabilitacion.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3 leading-snug">Pacientes con Dolor Orofacial</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Si sufres dolor cronico en la mandibula, articulacion ATM, neuralgia del trigemino o dolor miofascial, la laserterapia puede aliviar tus sintomas de forma segura.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3 leading-snug">Pacientes Oncologicos de Cabeza y Cuello</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Si estas en rehabilitacion post-tratamiento oncologico de cabeza y cuello, la fotobiomodulacion ayuda en la cicatrizacion, mucositis oral y recuperacion funcional.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Link a Servicios Detallados -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-deep-blue-50 to-teal-50 border border-deep-blue-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-deep-blue-700 to-teal-600 bg-clip-text text-transparent">Informacion Detallada</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Conoce Mas Sobre
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Nuestro Servicio de Fotobiomodulacion</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl mx-auto">
            Si quieres conocer en detalle los fundamentos cientificos, parametros tecnicos, equipamiento y protocolos clinicos que utilizamos, visita nuestra pagina de servicio completa.
          </p>
          <NuxtLink to="/servicios/fotobiomodulacion"
            class="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
            <span class="flex items-center gap-2">
              Ver Servicio de Fotobiomodulacion
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Preguntas Frecuentes</span>
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              Dudas Sobre
              <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fotobiomodulacion en Concepcion</span>
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed">
              Respuestas a las preguntas mas comunes que recibimos de nuestros pacientes en Concepcion sobre la fotobiomodulacion.
            </p>
          </div>

          <div class="space-y-4">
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
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-6 border border-pink-500/30">
            Agenda Tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Comienza Tu Tratamiento con
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Fotobiomodulacion en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
            Consulta con {{ clinic.professional }}, fonoaudiologa certificada en fotobiomodulacion, para evaluar si este tratamiento es adecuado para tu caso. Atencion presencial en {{ clinic.center }}, {{ clinic.address.street }}, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="getWhatsAppLink('Hola, me interesa la fotobiomodulacion en Concepcion')" target="_blank" rel="noopener noreferrer"
              class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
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

            <NuxtLink to="/contact"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 transition-all duration-200 hover:bg-white/20 hover:shadow-md">
              <span class="flex items-center gap-2">
                Contactar por Formulario
              </span>
            </NuxtLink>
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

const faqs = ref([
  {
    question: 'Es segura la fotobiomodulacion?',
    answer: 'Si, la fotobiomodulacion es un tratamiento seguro cuando es aplicada por un profesional certificado. Utiliza laseres de clase III y IIIB, clasificados como seguros. No produce calor significativo, no es invasiva y no requiere anestesia. La evidencia cientifica acumulada respalda su uso en rehabilitacion fonoaudiologica. Existen algunas contraindicaciones especificas como embarazo, presencia de tumores activos en la zona de aplicacion y fotosensibilidad, que se evaluan antes de iniciar el tratamiento.',
    open: false
  },
  {
    question: 'Cuantas sesiones de laser se necesitan?',
    answer: 'El numero de sesiones depende de la patologia y la respuesta individual de cada paciente. En general, los protocolos incluyen entre 8 y 20 sesiones, con una frecuencia de 2 a 3 veces por semana. Para paralisis facial, el tratamiento puede extenderse entre 8 y 12 semanas. Carolina Henriquez evalua cada caso de forma individual en CENAD, Concepcion, y disena un plan de tratamiento personalizado con objetivos medibles y plazos definidos.',
    open: false
  },
  {
    question: 'Duele la terapia laser?',
    answer: 'No, la fotobiomodulacion es un procedimiento completamente indoloro. Durante la aplicacion, el paciente puede percibir una leve sensacion de calor en la zona tratada o no sentir nada en absoluto. No requiere anestesia y no produce efectos secundarios conocidos. Las sesiones duran entre 20 y 40 minutos dependiendo del protocolo, y el paciente puede retomar sus actividades normales inmediatamente despues.',
    open: false
  },
  {
    question: 'Que diferencia hay entre fotobiomodulacion y laser estetico?',
    answer: 'Son tratamientos completamente diferentes. La fotobiomodulacion utiliza laser de baja potencia (clase III y IIIB) con el objetivo de estimular la reparacion celular, reducir la inflamacion y promover la regeneracion de tejidos. No produce dano tisular ni calor significativo. El laser estetico, en cambio, utiliza potencias mucho mas altas para producir efectos termicos sobre la piel. En nuestra consulta en CENAD, Concepcion, aplicamos exclusivamente fotobiomodulacion con fines terapeuticos en fonoaudiologia.',
    open: false
  },
  {
    question: 'Se puede combinar con otros tratamientos?',
    answer: 'Si, de hecho la fotobiomodulacion se utiliza como complemento al tratamiento fonoaudiologico convencional, no como reemplazo. Se puede combinar con ejercicios miofuncionales orofaciales, maniobras deglutorias, electroestimulacion neuromuscular y otras tecnicas de rehabilitacion. La combinacion de PBM con terapia convencional ha demostrado mejores resultados clinicos que cualquiera de las dos intervenciones por separado.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Fotobiomodulacion en Fonoaudiologia - Concepcion | FONOCAROH',
  description: `Servicio de fotobiomodulacion (laserterapia) aplicada a fonoaudiologia en Concepcion. Tratamiento de paralisis facial, disfagia, dolor orofacial y tinnitus. ${clinic.professional}, ${clinic.center}, ${clinic.address.street}.`,
  keywords: 'fotobiomodulacion Concepcion, laserterapia fonoaudiologia Concepcion, laser terapeutico Concepcion, paralisis facial laser Concepcion, disfagia fotobiomodulacion, dolor orofacial Concepcion, Carolina Henriquez fotobiomodulacion, CENAD Concepcion',
  ogTitle: 'Fotobiomodulacion en Fonoaudiologia - Concepcion | FONOCAROH',
  ogDescription: `Laserterapia de baja potencia aplicada a rehabilitacion orofacial en Concepcion. Paralisis facial, disfagia, dolor orofacial, tinnitus. ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/fotobiomodulacion',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Fotobiomodulacion en Fonoaudiologia - Concepcion | FONOCAROH',
  twitterDescription: `Servicio de laserterapia aplicada a fonoaudiologia. Tratamiento de paralisis facial, disfagia y dolor orofacial en ${clinic.center}, Concepcion.`
})

// Structured Data - JSON-LD
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/fotobiomodulacion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Fotobiomodulacion en Fonoaudiologia - Concepcion",
        "description": "Servicio de fotobiomodulacion (laserterapia de baja potencia) aplicada a fonoaudiologia en Concepcion. Tratamiento de paralisis facial, disfagia, dolor orofacial y tinnitus.",
        "url": "https://fonocaroh.com/concepcion/fotobiomodulacion",
        "specialty": "Speech-Language Pathology",
        "about": {
          "@type": "MedicalTherapy",
          "name": "Fotobiomodulacion",
          "alternateName": ["Photobiomodulation", "LLLT", "Low-Level Laser Therapy", "Laserterapia de baja potencia"],
          "medicalSpecialty": "Speech-Language Pathology"
        },
        "mainEntity": {
          "@type": "MedicalBusiness",
          "name": clinic.fullName,
          "telephone": clinic.phone,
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
          }
        },
        "relatedLink": [
          "https://fonocaroh.com/concepcion/paralisis-facial",
          "https://fonocaroh.com/concepcion/disfagia",
          "https://fonocaroh.com/concepcion/tinnitus"
        ]
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": clinic.fullName,
        "description": "Fonoaudiologa especialista en fotobiomodulacion aplicada a fonoaudiologia. Atencion clinica presencial en CENAD, Concepcion.",
        "url": "https://fonocaroh.com/concepcion/fotobiomodulacion",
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
        "@type": "MedicalProcedure",
        "name": "Fotobiomodulacion en Fonoaudiologia",
        "alternateName": ["Laserterapia de baja potencia", "Photobiomodulation", "LLLT"],
        "description": "Terapia laser de baja potencia aplicada a la rehabilitacion orofacial, paralisis facial, disfagia y dolor orofacial en fonoaudiologia.",
        "procedureType": "http://schema.org/NoninvasiveProcedure",
        "body": {
          "@type": "AnatomicalStructure",
          "name": "Region orofacial y laringea"
        },
        "indication": [
          {
            "@type": "MedicalIndication",
            "name": "Paralisis facial"
          },
          {
            "@type": "MedicalIndication",
            "name": "Disfagia orofaringea"
          },
          {
            "@type": "MedicalIndication",
            "name": "Dolor orofacial y trastornos ATM"
          },
          {
            "@type": "MedicalIndication",
            "name": "Rehabilitacion post-cirugia de cabeza y cuello"
          },
          {
            "@type": "MedicalIndication",
            "name": "Tinnitus"
          }
        ],
        "howPerformed": "Aplicacion de laser terapeutico de baja potencia sobre tejidos orofaciales y laringeos durante sesiones de 20 a 40 minutos.",
        "status": "http://schema.org/ActiveActionStatus"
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
            "name": "Es segura la fotobiomodulacion?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Si, la fotobiomodulacion es un tratamiento seguro cuando es aplicada por un profesional certificado. Utiliza laseres de clase III y IIIB, clasificados como seguros. No produce calor significativo, no es invasiva y no requiere anestesia."
            }
          },
          {
            "@type": "Question",
            "name": "Cuantas sesiones de laser se necesitan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El numero de sesiones depende de la patologia y la respuesta individual. En general, los protocolos incluyen entre 8 y 20 sesiones, con una frecuencia de 2 a 3 veces por semana. Para paralisis facial, el tratamiento puede extenderse entre 8 y 12 semanas."
            }
          },
          {
            "@type": "Question",
            "name": "Duele la terapia laser?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, la fotobiomodulacion es un procedimiento completamente indoloro. El paciente puede percibir una leve sensacion de calor o no sentir nada. No requiere anestesia y las sesiones duran entre 20 y 40 minutos."
            }
          },
          {
            "@type": "Question",
            "name": "Que diferencia hay entre fotobiomodulacion y laser estetico?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Son tratamientos diferentes. La fotobiomodulacion utiliza laser de baja potencia para estimular la reparacion celular sin producir dano tisular. El laser estetico utiliza potencias mas altas para efectos termicos sobre la piel."
            }
          },
          {
            "@type": "Question",
            "name": "Se puede combinar con otros tratamientos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Si, la fotobiomodulacion se utiliza como complemento al tratamiento fonoaudiologico convencional. Se puede combinar con ejercicios miofuncionales, maniobras deglutorias, electroestimulacion y otras tecnicas de rehabilitacion."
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
            "name": "Concepcion",
            "item": "https://fonocaroh.com/concepcion"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Fotobiomodulacion en Fonoaudiologia",
            "item": "https://fonocaroh.com/concepcion/fotobiomodulacion"
          }
        ]
      })
    }
  ]
})
</script>


