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
            <li class="text-deep-blue-800 font-semibold">Disfagia</li>
          </ol>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Atencion Presencial en Concepcion</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Tratamiento de
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Disfagia en Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Si a ti o a un familiar le cuesta tragar alimentos o liquidos, no estas solo.
              En {{ clinic.center }}, Concepcion, te ayudamos a recuperar una deglucion segura
              con un tratamiento cercano y basado en evidencia.
            </p>

            <div class="flex flex-wrap gap-6 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">{{ clinic.experience }}</div>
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
                  <div class="text-2xl font-bold text-slate-900">{{ clinic.center }}</div>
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
              <a :href="getWhatsAppLink('Hola, necesito consultar por tratamiento de disfagia en Concepcion')" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Consultar por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es-disfagia"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Quiero saber mas
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-teal-600/10 via-deep-blue-600/5 to-teal-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henriquez - Fonoaudiologa especialista en tratamiento de disfagia en Concepcion"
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
                    <div class="text-lg font-bold text-slate-900">Disfagia Orofaringea</div>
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

    <!-- Que es la Disfagia -->
    <section id="que-es-disfagia" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Informacion para Pacientes</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Que es la
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Disfagia?</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La disfagia es cuando tragar alimentos, liquidos o incluso la propia saliva se vuelve
            dificil o peligroso. Es mas comun de lo que se piensa y puede aparecer despues de un
            accidente cerebrovascular, una cirugia, o simplemente con el paso de los anos. Lo
            importante es que tiene tratamiento.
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
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Neumonia por Aspiracion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Cuando alimentos o liquidos pasan a los pulmones sin que nos demos cuenta, pueden provocar infecciones respiratorias graves. Es una de las complicaciones mas serias si la disfagia no se trata a tiempo.</p>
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
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Desnutricion y Deshidratacion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Cuando comer se vuelve dificil, el cuerpo deja de recibir los nutrientes y liquidos que necesita. Esto puede llevar a perdida de peso, debilidad y una recuperacion mucho mas lenta.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
            <span class="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">Clave</span>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Intervencion Temprana</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Mientras antes se detecte y se comience el tratamiento, mejores son los resultados. Un diagnostico a tiempo puede evitar hospitalizaciones y mejorar mucho tu calidad de vida o la de tu familiar.</p>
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
            Como te Ayudamos
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Nuestro Enfoque de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Tratamiento</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Cada persona es diferente, por eso combinamos distintas estrategias para armar un
            plan de tratamiento que se ajuste a tus necesidades. Todo lo que hacemos esta
            respaldado por la mejor evidencia cientifica disponible.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Ejercicios de Rehabilitacion Deglutoria</h3>
            <p class="text-slate-400 text-sm">Trabajamos con ejercicios especificos para fortalecer los musculos que participan al tragar. Son ejercicios progresivos que se adaptan a tu nivel y que puedes practicar tambien en casa para avanzar mas rapido.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Maniobras Compensatorias</h3>
            <p class="text-slate-400 text-sm">Te ensenamos tecnicas y posturas que hacen mas seguro el momento de tragar. Son estrategias sencillas que puedes aplicar en cada comida mientras avanzas en tu rehabilitacion.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Modificacion de Dieta y Consistencias</h3>
            <p class="text-slate-400 text-sm">Adaptamos las texturas de tus alimentos y la consistencia de los liquidos para que puedas comer de forma segura. Seguimos estandares internacionales (IDDSI) y trabajamos junto con nutricionistas.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Estimulacion Sensorial y Fotobiomodulacion</h3>
            <p class="text-slate-400 text-sm">Utilizamos estimulacion termica y tactil junto con fotobiomodulacion (laserterapia) para activar y potenciar la respuesta muscular al tragar. Es una tecnologia avanzada que complementa tu tratamiento.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Para Quien Es -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Personas que Atendemos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Para Quien es
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Este Tratamiento?</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Atendemos a pacientes adultos con dificultades para tragar, sin importar la causa.
            Si tienes dudas sobre si este servicio es para ti, escribenos y te orientamos.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-teal-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes Neurologicos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Personas que sufrieron un ACV, traumatismo craneal, o que viven con Parkinson, ELA u otra condicion neurologica que afecta su capacidad de tragar.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-pink-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Pacientes Oncologicos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Personas con dificultad para tragar despues de cirugias, radioterapia o quimioterapia en la zona de cabeza y cuello.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Adultos Mayores</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Personas mayores que notan que les cuesta mas tragar, que tosen al comer o que han perdido peso. La disfagia del envejecimiento es tratable y mejorable.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-deep-blue-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">Post-UCI y Hospitalizados</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Pacientes que estuvieron intubados o con traqueostomia y necesitan recuperar la capacidad de alimentarse por boca de forma segura.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- Link a Pagina Detallada -->
    <section class="py-20 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200 p-10 lg:p-14">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-1">
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Informacion Profesional</span>
              </span>
              <h2 class="text-2xl lg:text-3xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Quieres conocer mas detalles tecnicos sobre la disfagia?
              </h2>
              <p class="text-slate-600 leading-relaxed">
                Visita nuestra pagina de servicio de disfagia donde encontraras informacion
                mas detallada sobre metodos de evaluacion, protocolos clinicos y enfoques de
                tratamiento que utilizamos.
              </p>
            </div>
            <div class="flex-shrink-0">
              <NuxtLink to="/servicios/disfagia"
                class="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Ver Pagina Completa
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Servicios Relacionados -->
    <section class="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
            Otros Servicios en
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Concepcion</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Conoce los demas servicios de fonoaudiologia que ofrecemos en nuestra consulta.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <NuxtLink to="/concepcion/evaluacion-deglucion" class="bg-white rounded-lg border border-slate-200 p-6 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group">
            <div class="w-12 h-12 mx-auto mb-4 bg-teal-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 group-hover:text-pink-600 transition-colors">Evaluacion de Deglucion</h3>
            <p class="text-slate-500 text-sm">Diagnostico clinico e instrumental de tu capacidad para tragar.</p>
          </NuxtLink>

          <NuxtLink to="/concepcion/neurorehabilitacion" class="bg-white rounded-lg border border-slate-200 p-6 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group">
            <div class="w-12 h-12 mx-auto mb-4 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path></svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 group-hover:text-pink-600 transition-colors">Neurorehabilitacion</h3>
            <p class="text-slate-500 text-sm">Rehabilitacion fonoaudiologica para condiciones neurologicas del adulto.</p>
          </NuxtLink>

          <NuxtLink to="/concepcion/fotobiomodulacion" class="bg-white rounded-lg border border-slate-200 p-6 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group">
            <div class="w-12 h-12 mx-auto mb-4 bg-pink-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 group-hover:text-pink-600 transition-colors">Fotobiomodulacion</h3>
            <p class="text-slate-500 text-sm">Laserterapia aplicada a la rehabilitacion orofacial y deglutoria.</p>
          </NuxtLink>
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
            Las dudas mas comunes que nos hacen pacientes y familias en Concepcion.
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
            Da el Primer Paso
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Necesitas Ayuda con la
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Disfagia en Concepcion?</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Escribenos por WhatsApp y te orientamos. {{ clinic.professional }} te atendera
            personalmente en {{ clinic.center }}, {{ clinic.address.full }}.
            Mas de {{ clinic.experience }} anos ayudando a personas a recuperar una deglucion segura.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="getWhatsAppLink('Hola, me gustaria agendar una consulta por disfagia en Concepcion')" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar por WhatsApp
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>

            <NuxtLink to="/concepcion"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-200">
              <span class="flex items-center gap-2">
                Ver Todos los Servicios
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

const { clinic, getWhatsAppLink, getSchemaAddress, getSchemaGeo, getSchemaOpeningHours } = useClinicInfo()

const faqs = ref([
  {
    question: 'Donde puedo tratar la disfagia en Concepcion?',
    answer: 'En FONOCAROH atendemos en el centro CENAD, ubicado en O\'Higgins 236, 5to piso, Of. 510, en pleno centro de Concepcion. Nuestra fonoaudiologa Carolina Henriquez cuenta con mas de 13 anos de experiencia en evaluacion y tratamiento de trastornos de la deglucion. Puedes agendar tu consulta directamente por WhatsApp.',
    open: false
  },
  {
    question: 'Como se que mi familiar podria tener disfagia?',
    answer: 'Hay varias senales que pueden alertarte: tos frecuente al comer o beber, sensacion de que la comida se queda pegada en la garganta, voz ronca o humeda despues de tragar, perdida de peso sin explicacion, y comidas que duran mucho mas de lo habitual. Si notas alguna de estas senales, es importante consultar con una fonoaudiologa especialista lo antes posible.',
    open: false
  },
  {
    question: 'Cuanto dura el tratamiento de disfagia y cada cuanto son las sesiones?',
    answer: 'La duracion depende de cada caso. Normalmente comenzamos con un plan de 8 a 16 sesiones, con una frecuencia de 1 a 2 veces por semana. En la primera consulta realizamos una evaluacion completa y te explicamos con claridad cuanto tiempo estimamos que necesitaras. Algunos pacientes mejoran rapidamente, mientras que otros con condiciones cronicas pueden necesitar un seguimiento mas prolongado.',
    open: false
  },
  {
    question: 'Se puede mejorar la disfagia en personas mayores?',
    answer: 'Si, definitivamente. Muchas personas creen que las dificultades para tragar son parte normal del envejecimiento y que no se puede hacer nada. Esto no es asi. Con ejercicios de fortalecimiento, estrategias para tragar de forma segura y ajustes en la alimentacion, la gran mayoria de los adultos mayores logran mejorar significativamente. Lo importante es no dejar pasar el tiempo.',
    open: false
  },
  {
    question: 'Necesito una orden medica para consultar por disfagia en Concepcion?',
    answer: 'No necesitas una orden medica para agendar tu primera consulta con nosotros. Puedes escribirnos directamente por WhatsApp y coordinamos una hora. Sin embargo, si ya cuentas con informes medicos, examenes previos o indicaciones de tu medico tratante, te pedimos que los traigas a la consulta para que podamos tener una vision completa de tu situacion.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Tratamiento de Disfagia en Concepcion | FONOCAROH',
  description: 'Tratamiento especializado de disfagia en Concepcion. Rehabilitacion de la deglucion para adultos con Carolina Henriquez en CENAD. Evaluacion clinica, ejercicios, maniobras compensatorias y fotobiomodulacion. Agenda por WhatsApp.',
  keywords: 'tratamiento disfagia Concepcion, disfagia Concepcion, fonoaudiologa disfagia Concepcion, rehabilitacion deglucion, dificultad para tragar, CENAD Concepcion, Carolina Henriquez, fonoaudiologia adultos',
  ogTitle: 'Tratamiento de Disfagia en Concepcion | FONOCAROH',
  ogDescription: 'Tratamiento de disfagia en Concepcion con Carolina Henriquez. Rehabilitacion de la deglucion basada en evidencia en CENAD. Agenda tu consulta.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/disfagia',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Tratamiento de Disfagia en Concepcion | FONOCAROH',
  twitterDescription: 'Rehabilitacion de disfagia en Concepcion. Carolina Henriquez, fonoaudiologa especialista. CENAD, O\'Higgins 236.'
})

// Canonical URL
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/disfagia' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Tratamiento de Disfagia en Concepcion",
        "description": "Tratamiento especializado de disfagia y rehabilitacion de la deglucion para pacientes adultos en Concepcion, Chile.",
        "url": "https://fonocaroh.com/concepcion/disfagia",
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
          "name": "Disfagia Orofaringea",
          "alternateName": "Trastorno de la Deglucion",
          "description": "Dificultad para tragar alimentos, liquidos o saliva de manera segura y eficiente."
        },
        "provider": {
          "@type": "MedicalBusiness",
          "name": "FONOCAROH - Carolina Henriquez Fonoaudiologa",
          "url": "https://fonocaroh.com",
          "telephone": "+56942614585",
          "email": "fonocaroh@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "O'Higgins 236, 5to piso, Of. 510",
            "addressLocality": "Concepcion",
            "addressRegion": "Bio Bio",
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
            "name": "Carolina Henriquez",
            "jobTitle": "Fonoaudiologa Especialista en Neurorehabilitacion"
          },
          "image": "https://fonocaroh.com/img/logos/fonocaroh-og-image.jpg",
          "priceRange": "$$"
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalProcedure",
        "name": "Tratamiento de Disfagia",
        "description": "Rehabilitacion integral de trastornos de la deglucion que incluye ejercicios deglutorios, maniobras compensatorias, modificacion de dieta y fotobiomodulacion.",
        "procedureType": "TherapeuticProcedure",
        "bodyLocation": "Oropharynx",
        "howPerformed": "Sesiones presenciales de rehabilitacion fonoaudiologica con ejercicios especificos, tecnicas compensatorias y tecnologia de fotobiomodulacion.",
        "preparation": "Evaluacion clinica inicial de la deglucion para determinar el plan de tratamiento personalizado.",
        "status": "EventScheduled"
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
            "name": "Donde puedo tratar la disfagia en Concepcion?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "En FONOCAROH atendemos en el centro CENAD, ubicado en O'Higgins 236, 5to piso, Of. 510, en pleno centro de Concepcion. Nuestra fonoaudiologa Carolina Henriquez cuenta con mas de 13 anos de experiencia en evaluacion y tratamiento de trastornos de la deglucion."
            }
          },
          {
            "@type": "Question",
            "name": "Como se que mi familiar podria tener disfagia?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Hay varias senales que pueden alertarte: tos frecuente al comer o beber, sensacion de que la comida se queda pegada en la garganta, voz ronca o humeda despues de tragar, perdida de peso sin explicacion, y comidas que duran mucho mas de lo habitual."
            }
          },
          {
            "@type": "Question",
            "name": "Cuanto dura el tratamiento de disfagia y cada cuanto son las sesiones?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Normalmente comenzamos con un plan de 8 a 16 sesiones, con una frecuencia de 1 a 2 veces por semana. La duracion depende de cada caso y se evalua en la primera consulta."
            }
          },
          {
            "@type": "Question",
            "name": "Se puede mejorar la disfagia en personas mayores?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Si, definitivamente. Con ejercicios de fortalecimiento, estrategias para tragar de forma segura y ajustes en la alimentacion, la gran mayoria de los adultos mayores logran mejorar significativamente."
            }
          },
          {
            "@type": "Question",
            "name": "Necesito una orden medica para consultar por disfagia en Concepcion?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No necesitas una orden medica para agendar tu primera consulta. Puedes escribirnos directamente por WhatsApp y coordinamos una hora. Si ya cuentas con informes medicos o examenes previos, te pedimos que los traigas a la consulta."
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
            "name": "Disfagia",
            "item": "https://fonocaroh.com/concepcion/disfagia"
          }
        ]
      })
    }
  ]
})
</script>


