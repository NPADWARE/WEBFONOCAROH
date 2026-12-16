<template>
  <div class="font-inter text-gray-800 leading-relaxed overflow-hidden relative">

    <!-- Global floating particles across entire landing -->
    <div class="fixed inset-0 pointer-events-none z-50 hidden md:block" aria-hidden="true">
      <div class="global-particle gp-1"></div>
      <div class="global-particle gp-2"></div>
      <div class="global-particle gp-3"></div>
      <div class="global-particle gp-4"></div>
      <div class="global-particle gp-5"></div>
      <div class="global-particle gp-6"></div>
      <div class="global-particle gp-7"></div>
      <div class="global-particle gp-8"></div>
    </div>

    <!-- ═══════════ HERO (dark premium + 3D laser) ═══════════ -->
    <section class="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#080c14]">
      <!-- Ambient glows -->
      <div class="absolute top-[-200px] right-[-300px] w-[900px] h-[900px] bg-[radial-gradient(ellipse,rgba(236,72,153,0.07)_0%,transparent_70%)] pointer-events-none"></div>
      <div class="absolute bottom-[-100px] left-[-200px] w-[700px] h-[700px] bg-[radial-gradient(ellipse,rgba(99,102,241,0.06)_0%,transparent_70%)] pointer-events-none"></div>

      <!-- Grid pattern overlay -->
      <div class="absolute inset-0 opacity-[0.025] pointer-events-none" style="background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 60px 60px;"></div>

      <div class="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <!-- Breadcrumb -->
        <div class="mb-8 text-center">
          <nav class="inline-flex">
            <ol class="flex items-center space-x-2 text-[#94a3b8] text-sm">
              <li><NuxtLink to="/" class="hover:text-white transition-colors font-medium">Inicio</NuxtLink></li>
              <li><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" /></svg></li>
              <li><NuxtLink to="/courses" class="hover:text-white transition-colors font-medium">Cursos</NuxtLink></li>
              <li><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" /></svg></li>
              <li class="text-white font-semibold">Ruta de Fotobiomodulacion</li>
            </ol>
          </nav>
        </div>

        <!-- Title -->
        <div class="text-center mb-12">
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
            <span class="text-white drop-shadow-lg">Ruta de </span>
            <span class="bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent font-black">
              Fotobiomodulacion
            </span>
          </h1>

          <p class="text-lg md:text-2xl mb-10 max-w-4xl mx-auto font-medium text-[#94a3b8]">
            Tu escalera de valor progresiva: desde los fundamentos del laser hasta la practica clinica supervisada con pacientes reales
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
            <div class="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 border border-white/[0.08] hover:border-pink-500/30 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">4</div>
              <div class="text-[#94a3b8] text-sm uppercase tracking-wide font-medium">Niveles</div>
            </div>
            <div class="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 border border-white/[0.08] hover:border-pink-500/30 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">120+</div>
              <div class="text-[#94a3b8] text-sm uppercase tracking-wide font-medium">Horas</div>
            </div>
            <div class="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 border border-white/[0.08] hover:border-pink-500/30 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent mb-2">SI</div>
              <div class="text-[#94a3b8] text-sm uppercase tracking-wide font-medium">Certificacion</div>
            </div>
            <div class="bg-white/[0.06] backdrop-blur-md rounded-2xl p-6 border border-white/[0.08] hover:border-pink-500/30 transition-all duration-300 transform hover:scale-105">
              <div class="text-4xl md:text-5xl font-black text-white mb-2">1ro</div>
              <div class="text-[#94a3b8] text-sm uppercase tracking-wide font-medium">en LATAM</div>
            </div>
          </div>

          <!-- CTA -->
          <NuxtLink
            to="/quiz-fbm"
            class="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-indigo-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:opacity-90 transition-all duration-300 shadow-lg shadow-pink-500/20 transform hover:-translate-y-1"
          >
            Descubre tu nivel ideal
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg class="w-8 h-8 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>

    <!-- ═══════════ NIVELES (camino vertical progresivo) ═══════════ -->
    <section class="relative py-24 bg-gradient-to-b from-[#080c14] via-gray-900 to-gray-50 overflow-hidden">
      <!-- Vertical connecting line -->
      <div class="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pink-500/30 via-indigo-500/20 to-emerald-500/30 hidden md:block" aria-hidden="true"></div>

      <div class="container mx-auto px-6 relative">
        <!-- Section title -->
        <div class="text-center mb-20">
          <h2 class="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-pink-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
            Tu Camino de Aprendizaje
          </h2>
          <div class="w-32 h-1 bg-gradient-to-r from-pink-500 to-indigo-500 mx-auto rounded-full mb-6"></div>
          <p class="text-xl text-gray-400 max-w-3xl mx-auto">
            Cada nivel construye sobre el anterior. Avanza a tu ritmo y profundiza tu expertise en fotobiomodulacion clinica
          </p>
        </div>

        <!-- ── NIVEL 1 ── -->
        <div id="nivel-1" class="scroll-mt-24 relative mb-24 nivel-card" data-nivel="1">
          <!-- Desktop -->
          <div class="hidden md:flex items-start gap-8 max-w-6xl mx-auto">
            <!-- Marker -->
            <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-orange-300/30 z-10">
              01
            </div>
            <!-- Card -->
            <div class="flex-1 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-8 border border-orange-500/20 hover:border-orange-500/40 transition-all duration-500">
              <div class="flex flex-col lg:flex-row gap-6">
                <div class="lg:w-1/3">
                  <img
                    src="/img/cursos/fotobiomodulacion/fotobiomodulacion-principiantes.png"
                    alt="Curso Fotobiomodulacion para Principiantes"
                    class="w-full h-48 object-cover rounded-2xl shadow-lg"
                    loading="lazy"
                  >
                </div>
                <div class="lg:w-2/3">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="inline-block px-3 py-1 bg-orange-500/20 text-orange-300 text-xs font-bold rounded-full uppercase tracking-wide">Nivel 1</span>
                  </div>
                  <h3 class="text-2xl font-black text-white mb-3">FBM para Principiantes</h3>
                  <p class="text-gray-300 mb-6 leading-relaxed">
                    Tu punto de partida ideal. Adquiere los fundamentos de la fotobiomodulacion aplicada a fonoaudiologia: fisica del laser, seguridad, dosimetria basica y tus primeros protocolos clinicos.
                  </p>

                  <div class="grid grid-cols-2 gap-3 mb-6">
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span class="font-semibold">12h academicas</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span class="font-semibold">100% Online</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                      <span class="font-semibold">Nivel basico</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      <span class="font-semibold">Certificacion</span>
                    </div>
                  </div>

                  <!-- Expandable content -->
                  <button @click="toggleCourse('nivel1')"
                    class="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-full font-bold hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    {{ expandedCourse === 'nivel1' ? 'Ocultar' : 'Ver' }} contenido
                    <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'nivel1' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div v-show="expandedCourse === 'nivel1'" class="mt-4 bg-orange-500/10 rounded-2xl p-6 border border-orange-500/20 animate-slide-down">
                    <ul class="space-y-3">
                      <li v-for="(item, index) in courseContent.nivel1" :key="index" class="flex items-start gap-3 text-gray-300">
                        <span class="flex-shrink-0 w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">{{ index + 1 }}</span>
                        <span class="leading-relaxed">{{ item }}</span>
                      </li>
                    </ul>
                  </div>

                  <!-- CTA link -->
                  <div class="mt-6">
                    <NuxtLink to="/courses/fotobiomodulacion-principiantes" class="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-bold transition-colors">
                      Ver curso completo
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile -->
          <div class="block md:hidden px-2">
            <div class="text-center mb-4">
              <div class="inline-flex w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full items-center justify-center text-white text-lg font-black shadow-xl border-2 border-orange-300/30">01</div>
            </div>
            <div class="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-5 border border-orange-500/20">
              <img src="/img/cursos/fotobiomodulacion/fotobiomodulacion-principiantes.png" alt="FBM para Principiantes" class="w-full h-40 object-cover rounded-xl shadow-lg mb-4" loading="lazy">
              <span class="inline-block px-3 py-1 bg-orange-500/20 text-orange-300 text-xs font-bold rounded-full uppercase tracking-wide mb-2">Nivel 1</span>
              <h3 class="text-lg font-black text-white mb-2">FBM para Principiantes</h3>
              <p class="text-sm text-gray-300 mb-4 leading-relaxed">Fundamentos de FBM: fisica del laser, seguridad, dosimetria basica y primeros protocolos.</p>
              <div class="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-300">
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span class="font-semibold">12h</span></div>
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span class="font-semibold">Online</span></div>
              </div>
              <NuxtLink to="/courses/fotobiomodulacion-principiantes" class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-3 rounded-full font-bold text-sm">
                Ver curso completo
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </NuxtLink>
            </div>
            <div class="flex justify-center mt-6"><div class="text-4xl text-amber-400/60">|</div></div>
          </div>

          <!-- Desktop connector -->
          <div class="hidden md:flex justify-center mt-8">
            <div class="w-px h-16 bg-gradient-to-b from-orange-500/40 to-red-500/40"></div>
          </div>
        </div>

        <!-- ── NIVEL 2 ── -->
        <div id="nivel-2" class="scroll-mt-24 relative mb-24 nivel-card" data-nivel="2">
          <!-- Desktop -->
          <div class="hidden md:flex items-start gap-8 flex-row-reverse max-w-6xl mx-auto">
            <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-red-500 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-red-300/30 z-10">
              02
            </div>
            <div class="flex-1 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-8 border border-red-500/20 hover:border-red-500/40 transition-all duration-500">
              <div class="flex flex-col lg:flex-row gap-6">
                <div class="lg:w-1/3">
                  <img
                    src="/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp"
                    alt="Especializacion en Fotobiomodulacion"
                    class="w-full h-48 object-cover rounded-2xl shadow-lg"
                    loading="lazy"
                  >
                </div>
                <div class="lg:w-2/3">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="inline-block px-3 py-1 bg-red-500/20 text-red-300 text-xs font-bold rounded-full uppercase tracking-wide">Nivel 2</span>
                  </div>
                  <h3 class="text-2xl font-black text-white mb-3">Especializacion en FBM</h3>
                  <p class="text-gray-300 mb-6 leading-relaxed">
                    Ya tienes la base. Ahora domina protocolos clinicos especificos por patologia, dosimetria clinica avanzada y lleva tu practica al siguiente nivel de precision.
                  </p>

                  <div class="grid grid-cols-2 gap-3 mb-6">
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span class="font-semibold">40h academicas</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <span class="font-semibold">8 semanas</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                      <span class="font-semibold">Casos clinicos</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                      <span class="font-semibold">App de protocolos</span>
                    </div>
                  </div>

                  <button @click="toggleCourse('nivel2')"
                    class="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-amber-600 text-white px-6 py-3 rounded-full font-bold hover:from-red-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    {{ expandedCourse === 'nivel2' ? 'Ocultar' : 'Ver' }} contenido
                    <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'nivel2' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div v-show="expandedCourse === 'nivel2'" class="mt-4 bg-red-500/10 rounded-2xl p-6 border border-red-500/20 animate-slide-down">
                    <ul class="space-y-3">
                      <li v-for="(item, index) in courseContent.nivel2" :key="index" class="flex items-start gap-3 text-gray-300">
                        <span class="flex-shrink-0 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">{{ index + 1 }}</span>
                        <span class="leading-relaxed">{{ item }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="mt-6">
                    <NuxtLink to="/courses/especializacion-en-fotobiomodulacion" class="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-bold transition-colors">
                      Ver curso completo
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile -->
          <div class="block md:hidden px-2">
            <div class="text-center mb-4">
              <div class="inline-flex w-14 h-14 bg-gradient-to-br from-red-500 to-amber-600 rounded-full items-center justify-center text-white text-lg font-black shadow-xl border-2 border-red-300/30">02</div>
            </div>
            <div class="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-5 border border-red-500/20">
              <img src="/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp" alt="Especializacion en FBM" class="w-full h-40 object-cover rounded-xl shadow-lg mb-4" loading="lazy">
              <span class="inline-block px-3 py-1 bg-red-500/20 text-red-300 text-xs font-bold rounded-full uppercase tracking-wide mb-2">Nivel 2</span>
              <h3 class="text-lg font-black text-white mb-2">Especializacion en FBM</h3>
              <p class="text-sm text-gray-300 mb-4 leading-relaxed">Protocolos avanzados por patologia, dosimetria clinica y app de protocolos.</p>
              <div class="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-300">
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span class="font-semibold">40h</span></div>
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><span class="font-semibold">8 semanas</span></div>
              </div>
              <NuxtLink to="/courses/especializacion-en-fotobiomodulacion" class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-amber-600 text-white px-4 py-3 rounded-full font-bold text-sm">
                Ver curso completo
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </NuxtLink>
            </div>
            <div class="flex justify-center mt-6"><div class="text-4xl text-red-400/60">|</div></div>
          </div>

          <div class="hidden md:flex justify-center mt-8">
            <div class="w-px h-16 bg-gradient-to-b from-red-500/40 to-indigo-500/40"></div>
          </div>
        </div>

        <!-- ── NIVEL 3 ── -->
        <div id="nivel-3" class="scroll-mt-24 relative mb-24 nivel-card" data-nivel="3">
          <!-- Desktop -->
          <div class="hidden md:flex items-start gap-8 max-w-6xl mx-auto">
            <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-indigo-300/30 z-10">
              03
            </div>
            <div class="flex-1 bg-gradient-to-br from-[#0f1629] to-[#1a1040] rounded-3xl shadow-2xl p-8 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-500">
              <div class="flex flex-col lg:flex-row gap-6">
                <div class="lg:w-1/3">
                  <img
                    src="/img/neurofotobiomodulacion/portada-neurofbm.png"
                    alt="Neurofotobiomodulacion"
                    class="w-full h-48 object-cover rounded-2xl shadow-lg"
                    loading="lazy"
                  >
                </div>
                <div class="lg:w-2/3">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-full uppercase tracking-wide">Nivel 3</span>
                    <span class="inline-block px-3 py-1 bg-pink-500/20 text-pink-300 text-xs font-bold rounded-full uppercase tracking-wide">Avanzado</span>
                  </div>
                  <h3 class="text-2xl font-black text-white mb-3">Neurofotobiomodulacion</h3>
                  <p class="text-gray-300 mb-6 leading-relaxed">
                    La frontera de la fotobiomodulacion: intervencion del sistema nervioso central. El programa mas avanzado de FBM en fonoaudiologia de Latinoamerica.
                  </p>

                  <div class="grid grid-cols-2 gap-3 mb-6">
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span class="font-semibold">3 dias intensivos</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      <span class="font-semibold">Online + presencial</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                      <span class="font-semibold">FBM transcraneal</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-300">
                      <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                      <span class="font-semibold">Neuroplasticidad</span>
                    </div>
                  </div>

                  <button @click="toggleCourse('nivel3')"
                    class="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    {{ expandedCourse === 'nivel3' ? 'Ocultar' : 'Ver' }} contenido
                    <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'nivel3' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div v-show="expandedCourse === 'nivel3'" class="mt-4 bg-indigo-500/10 rounded-2xl p-6 border border-indigo-500/20 animate-slide-down">
                    <ul class="space-y-3">
                      <li v-for="(item, index) in courseContent.nivel3" :key="index" class="flex items-start gap-3 text-gray-300">
                        <span class="flex-shrink-0 w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-sm font-bold">{{ index + 1 }}</span>
                        <span class="leading-relaxed">{{ item }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="mt-6">
                    <NuxtLink to="/neurofotobiomodulacion" class="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-bold transition-colors">
                      Ver programa completo
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile -->
          <div class="block md:hidden px-2">
            <div class="text-center mb-4">
              <div class="inline-flex w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full items-center justify-center text-white text-lg font-black shadow-xl border-2 border-indigo-300/30">03</div>
            </div>
            <div class="bg-gradient-to-br from-[#0f1629] to-[#1a1040] rounded-2xl shadow-xl p-5 border border-indigo-500/20">
              <img src="/img/neurofotobiomodulacion/portada-neurofbm.png" alt="Neurofotobiomodulacion" class="w-full h-40 object-cover rounded-xl shadow-lg mb-4" loading="lazy">
              <div class="flex items-center gap-2 mb-2">
                <span class="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-full uppercase tracking-wide">Nivel 3</span>
                <span class="inline-block px-3 py-1 bg-pink-500/20 text-pink-300 text-xs font-bold rounded-full uppercase tracking-wide">Avanzado</span>
              </div>
              <h3 class="text-lg font-black text-white mb-2">Neurofotobiomodulacion</h3>
              <p class="text-sm text-gray-300 mb-4 leading-relaxed">FBM transcraneal, neuroplasticidad y abordaje multidisciplinario del SNC.</p>
              <div class="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-300">
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span class="font-semibold">3 dias</span></div>
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg><span class="font-semibold">Hibrido</span></div>
              </div>
              <NuxtLink to="/neurofotobiomodulacion" class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-3 rounded-full font-bold text-sm">
                Ver programa completo
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </NuxtLink>
            </div>
            <div class="flex justify-center mt-6"><div class="text-4xl text-indigo-400/60">|</div></div>
          </div>

          <div class="hidden md:flex justify-center mt-8">
            <div class="w-px h-16 bg-gradient-to-b from-indigo-500/40 to-emerald-500/40"></div>
          </div>
        </div>

        <!-- ── NIVEL 4 ── -->
        <div id="nivel-4" class="scroll-mt-24 relative nivel-card" data-nivel="4">
          <!-- Desktop -->
          <div class="hidden md:flex items-start gap-8 flex-row-reverse max-w-6xl mx-auto">
            <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-2xl border-4 border-emerald-300/30 z-10">
              04
            </div>
            <div class="flex-1 bg-white rounded-3xl shadow-2xl p-8 border border-emerald-200 hover:border-emerald-400 transition-all duration-500">
              <div class="flex flex-col lg:flex-row gap-6">
                <div class="lg:w-1/3">
                  <img
                    src="/img/cursos/pasantia/portada-pasantia.png"
                    alt="Pasantia Clinica en Fotobiomodulacion"
                    class="w-full h-48 object-cover rounded-2xl shadow-lg"
                    loading="lazy"
                  >
                </div>
                <div class="lg:w-2/3">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wide">Nivel 4</span>
                    <span class="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full uppercase tracking-wide">Presencial</span>
                  </div>
                  <h3 class="text-2xl font-black text-gray-900 mb-3">Pasantia Clinica</h3>
                  <p class="text-gray-600 mb-6 leading-relaxed">
                    El paso final: practica clinica supervisada con pacientes reales. Aplica todo lo aprendido con mentoria directa y obtiene tu certificacion de competencia practica.
                  </p>

                  <div class="grid grid-cols-2 gap-3 mb-6">
                    <div class="flex items-center gap-2 text-sm text-gray-700">
                      <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      <span class="font-semibold">Presencial</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-700">
                      <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                      <span class="font-semibold">Pacientes reales</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-700">
                      <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      <span class="font-semibold">Supervision directa</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-700">
                      <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span class="font-semibold">Certificacion</span>
                    </div>
                  </div>

                  <button @click="toggleCourse('nivel4')"
                    class="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-full font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    {{ expandedCourse === 'nivel4' ? 'Ocultar' : 'Ver' }} contenido
                    <svg class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': expandedCourse === 'nivel4' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div v-show="expandedCourse === 'nivel4'" class="mt-4 bg-emerald-50 rounded-2xl p-6 border border-emerald-200 animate-slide-down">
                    <ul class="space-y-3">
                      <li v-for="(item, index) in courseContent.nivel4" :key="index" class="flex items-start gap-3 text-gray-700">
                        <span class="flex-shrink-0 w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold">{{ index + 1 }}</span>
                        <span class="leading-relaxed">{{ item }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="mt-6">
                    <NuxtLink to="/courses/pasantia-fonoaudiologia-adulto" class="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-500 font-bold transition-colors">
                      Conocer requisitos y postular
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile -->
          <div class="block md:hidden px-2">
            <div class="text-center mb-4">
              <div class="inline-flex w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full items-center justify-center text-white text-lg font-black shadow-xl border-2 border-emerald-300/30">04</div>
            </div>
            <div class="bg-white rounded-2xl shadow-xl p-5 border border-emerald-200">
              <img src="/img/cursos/pasantia/portada-pasantia.png" alt="Pasantia Clinica" class="w-full h-40 object-cover rounded-xl shadow-lg mb-4" loading="lazy">
              <div class="flex items-center gap-2 mb-2">
                <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wide">Nivel 4</span>
                <span class="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full uppercase tracking-wide">Presencial</span>
              </div>
              <h3 class="text-lg font-black text-gray-900 mb-2">Pasantia Clinica</h3>
              <p class="text-sm text-gray-600 mb-4 leading-relaxed">Practica supervisada con pacientes reales y certificacion de competencia.</p>
              <div class="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-700">
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg><span class="font-semibold">Presencial</span></div>
                <div class="flex items-center gap-1.5"><svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span class="font-semibold">Certificacion</span></div>
              </div>
              <NuxtLink to="/courses/pasantia-fonoaudiologia-adulto" class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-3 rounded-full font-bold text-sm">
                Conocer requisitos
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ POR QUE SEGUIR ESTA RUTA ═══════════ -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-pink-600 to-indigo-600 bg-clip-text text-transparent">
              Por Que Seguir Esta Ruta
            </h2>
            <p class="text-xl text-gray-600">
              Un camino estructurado para convertirte en referente en fotobiomodulacion clinica
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl shadow-lg border border-orange-200">
              <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Progresion Logica</h3>
              <p class="text-gray-700 leading-relaxed">
                Cada nivel construye sobre el anterior, asegurando que domines los fundamentos antes de avanzar a protocolos mas complejos.
              </p>
            </div>

            <div class="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-2xl shadow-lg border border-red-200">
              <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Basado en Evidencia</h3>
              <p class="text-gray-700 leading-relaxed">
                Contenido respaldado por investigacion cientifica actualizada y parametros de dosimetria validados internacionalmente.
              </p>
            </div>

            <div class="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl shadow-lg border border-indigo-200">
              <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Aplicacion Inmediata</h3>
              <p class="text-gray-700 leading-relaxed">
                Protocolos y parametros que puedes implementar directamente en tu practica clinica desde el primer modulo.
              </p>
            </div>

            <div class="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl shadow-lg border border-emerald-200">
              <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Reconocimiento Profesional</h3>
              <p class="text-gray-700 leading-relaxed">
                Certificaciones que respaldan tu expertise y te posicionan como referente en fotobiomodulacion en tu pais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ CTA FINAL ═══════════ -->
    <section class="py-16 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white text-center">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl md:text-5xl font-black mb-6">
            No sabes por donde empezar?
          </h2>
          <p class="text-xl md:text-2xl mb-10 text-pink-100">
            Nuestro quiz de 2 minutos analiza tu experiencia y te recomienda el nivel ideal para ti.
          </p>
          <div class="flex flex-col sm:flex-row gap-6 justify-center">
            <NuxtLink
              to="/quiz-fbm"
              class="group inline-flex items-center justify-center gap-3 bg-white text-purple-600 px-10 py-5 rounded-full text-xl font-black hover:bg-pink-50 transition-all duration-300 shadow-2xl transform hover:-translate-y-2"
            >
              Descubre tu nivel ideal
              <svg class="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </NuxtLink>

            <NuxtLink
              to="/courses"
              class="inline-flex items-center justify-center gap-3 bg-purple-900 bg-opacity-50 backdrop-blur-sm text-white border-2 border-white px-10 py-5 rounded-full text-xl font-bold hover:bg-opacity-70 transition-all duration-300"
            >
              Ver todos los cursos
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Expandable sections
const expandedCourse = ref(null)

const toggleCourse = (courseId) => {
  expandedCourse.value = expandedCourse.value === courseId ? null : courseId
}

// Course content for expandable sections
const courseContent = {
  nivel1: [
    'Fundamentos de la fotobiomodulacion y fisica del laser',
    'Seguridad laser: clasificacion, normas y proteccion',
    'Dosimetria basica: potencia, energia, densidad',
    'Primeros protocolos clinicos en fonoaudiologia',
    'Indicaciones y contraindicaciones fundamentales'
  ],
  nivel2: [
    'Protocolos avanzados: disfagia, voz, paralisis facial',
    'Dosimetria clinica avanzada por caso y patologia',
    'Seleccion de parametros segun tejido objetivo',
    'Combinacion de longitudes de onda y tecnicas',
    'App de protocolos clinicos como bonus exclusivo',
    'Analisis de casos clinicos reales'
  ],
  nivel3: [
    'FBM transcraneal: mecanismos y protocolos',
    'Neuroplasticidad inducida por fotobiomodulacion',
    'Abordaje multidisciplinario del SNC',
    'Protocolos para trastornos neurologicos del habla',
    'Evidencia cientifica en neuro-FBM',
    'Practica clinica con dispositivos especializados'
  ],
  nivel4: [
    'Atencion de pacientes reales supervisada',
    'Evaluacion clinica y seleccion de protocolos',
    'Aplicacion practica de dosimetria avanzada',
    'Retroalimentacion clinica personalizada',
    'Resolucion de casos complejos con mentoria',
    'Certificacion de competencia practica'
  ]
}

// SEO
useSeoMeta({
  title: 'Ruta de Fotobiomodulacion | Escalera de Valor FBM | FONOCAROH',
  description: 'Tu ruta progresiva en fotobiomodulacion clinica: desde principiante hasta pasantia clinica. 4 niveles, 120+ horas, certificacion profesional. El primer programa estructurado de FBM en fonoaudiologia de Latinoamerica.',
  keywords: 'ruta fotobiomodulacion, escalera valor FBM, curso laser fonoaudiologia, especializacion fotobiomodulacion, neurofotobiomodulacion, pasantia clinica FBM, formacion laser terapeutico',
  ogTitle: 'Ruta de Fotobiomodulacion | FONOCAROH',
  ogDescription: 'Programa estructurado de 4 niveles: Principiantes, Especializacion, Neurofotobiomodulacion y Pasantia Clinica. 120+ horas con certificacion.',
  ogUrl: 'https://fonocaroh.com/ruta-fotobiomodulacion',
  ogImage: '/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp',
  twitterTitle: 'Ruta de Fotobiomodulacion - Programa Completo FBM',
  twitterDescription: '4 niveles de formacion: Principiantes, Especializacion, Neurofoto y Pasantia. 120+ horas academicas.',
  twitterCard: 'summary_large_image'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/ruta-fotobiomodulacion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "EducationalOccupationalProgram",
        "name": "Ruta de Fotobiomodulacion Clinica",
        "description": "Programa estructurado de formacion en fotobiomodulacion clinica desde fundamentos hasta practica supervisada",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "hasCourse": [
          {
            "@type": "Course",
            "name": "Fotobiomodulacion para Principiantes",
            "description": "Fundamentos de FBM, seguridad laser y dosimetria basica",
            "courseCode": "FBM-NIVEL-1",
            "timeRequired": "PT12H"
          },
          {
            "@type": "Course",
            "name": "Especializacion en Fotobiomodulacion",
            "description": "Protocolos avanzados por patologia y dosimetria clinica",
            "courseCode": "FBM-NIVEL-2",
            "timeRequired": "PT40H"
          },
          {
            "@type": "Course",
            "name": "Neurofotobiomodulacion",
            "description": "FBM transcraneal y neuroplasticidad",
            "courseCode": "FBM-NIVEL-3"
          },
          {
            "@type": "Course",
            "name": "Pasantia Clinica",
            "description": "Practica supervisada con pacientes reales",
            "courseCode": "FBM-NIVEL-4"
          }
        ],
        "educationalCredentialAwarded": "Certificacion Profesional en Fotobiomodulacion Clinica",
        "occupationalCredentialAwarded": {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "Certificacion Profesional"
        }
      })
    }
  ]
})

// Scroll to hash on mount & IntersectionObserver animations
onMounted(async () => {
  await nextTick()

  const cards = document.querySelectorAll('.nivel-card')

  // Handle hash scroll — make target card visible immediately
  if (route.hash) {
    const target = document.querySelector(route.hash)
    if (target) {
      // Reveal the target card (and all cards above it) instantly so it's visible when we scroll
      cards.forEach(card => {
        const cardNivel = Number(card.dataset.nivel) || 0
        const targetNivel = Number(route.hash.replace('#nivel-', '')) || 0
        if (cardNivel <= targetNivel) {
          card.classList.add('nivel-visible')
        }
      })
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }

  // Animate remaining cards on scroll (threshold 0 = trigger as soon as any part enters viewport)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('nivel-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.05, rootMargin: '0px 0px 50px 0px' })

  cards.forEach(el => {
    if (!el.classList.contains('nivel-visible')) {
      observer.observe(el)
    }
  })
})

</script>

<style scoped>
/* ═══════════ GLOBAL PARTICLES (full page) ═══════════ */
.global-particle {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
}

.gp-1 {
  width: 4px; height: 4px;
  top: 8%; left: 12%;
  background: rgba(236,72,153,0.6);
  box-shadow: 0 0 10px rgba(236,72,153,0.4);
  animation: gp-float-a 12s ease-in-out infinite;
}
.gp-2 {
  width: 3px; height: 3px;
  top: 22%; right: 8%;
  background: rgba(99,102,241,0.5);
  box-shadow: 0 0 8px rgba(99,102,241,0.3);
  animation: gp-float-b 15s ease-in-out infinite;
}
.gp-3 {
  width: 4px; height: 4px;
  top: 38%; left: 5%;
  background: rgba(236,72,153,0.45);
  box-shadow: 0 0 8px rgba(236,72,153,0.25);
  animation: gp-float-c 10s ease-in-out infinite;
}
.gp-4 {
  width: 2px; height: 2px;
  top: 50%; right: 15%;
  background: rgba(165,180,252,0.55);
  box-shadow: 0 0 6px rgba(165,180,252,0.3);
  animation: gp-float-a 18s ease-in-out infinite reverse;
}
.gp-5 {
  width: 3px; height: 3px;
  top: 65%; left: 18%;
  background: rgba(99,102,241,0.4);
  box-shadow: 0 0 8px rgba(99,102,241,0.25);
  animation: gp-float-b 11s ease-in-out infinite reverse;
}
.gp-6 {
  width: 4px; height: 4px;
  top: 75%; right: 10%;
  background: rgba(236,72,153,0.5);
  box-shadow: 0 0 10px rgba(236,72,153,0.3);
  animation: gp-float-c 14s ease-in-out infinite;
}
.gp-7 {
  width: 2px; height: 2px;
  top: 85%; left: 8%;
  background: rgba(165,180,252,0.4);
  box-shadow: 0 0 6px rgba(165,180,252,0.2);
  animation: gp-float-a 16s ease-in-out infinite;
}
.gp-8 {
  width: 3px; height: 3px;
  top: 92%; right: 22%;
  background: rgba(236,72,153,0.35);
  box-shadow: 0 0 8px rgba(236,72,153,0.2);
  animation: gp-float-b 13s ease-in-out infinite reverse;
}

@keyframes gp-float-a {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
  25% { transform: translate(20px, -30px) scale(1.4); opacity: 0.8; }
  50% { transform: translate(-15px, -55px) scale(0.7); opacity: 0.25; }
  75% { transform: translate(25px, -20px) scale(1.2); opacity: 0.7; }
}
@keyframes gp-float-b {
  0%, 100% { transform: translate(0, 0); opacity: 0.25; }
  33% { transform: translate(-25px, -40px); opacity: 0.75; }
  66% { transform: translate(18px, -65px); opacity: 0.35; }
}
@keyframes gp-float-c {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.35; }
  50% { transform: translate(30px, -45px) scale(1.5); opacity: 0.85; }
}

/* ═══════════ NIVEL CARDS ═══════════ */
.nivel-card {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.7s ease-out, transform 0.7s ease-out;
}
.nivel-card.nivel-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Slide down animation ── */
@keyframes slide-down {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}

/* ── Reduced motion ── */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .nivel-card {
    opacity: 1;
    transform: none;
  }
}
</style>
