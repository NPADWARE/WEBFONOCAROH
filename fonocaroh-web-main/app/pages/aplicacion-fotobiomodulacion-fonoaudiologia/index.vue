<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden">

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="8" />

    <!-- Navegación Sticky -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center">
            <img src="/img/logos/fonocaroh.jpg" alt="FONOCAROH" class="h-12 w-auto">
          </NuxtLink>

          <!-- CTA Button -->
          <a href="https://fbmfonoaudiologia.com/"
             target="_blank"
             class="inline-flex items-center gap-2 px-6 py-3 bg-rehab-magenta-500 text-white font-semibold rounded-lg hover:bg-rehab-magenta-600 transition-all duration-200 shadow-md hover:shadow-lg">
            Acceder a la App
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </a>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rehab-purple-700 via-rehab-purple-800 to-rehab-purple-900 text-white pt-20">
      <div class="container mx-auto px-6 lg:px-12 py-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <!-- Left Content -->
          <div class="relative z-10 space-y-8">
            <!-- Badge -->
            <span class="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm uppercase tracking-wide rounded-full">
              Aplicación Clínica Profesional
            </span>

            <!-- Main Headline -->
            <h1 class="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-montserrat text-white leading-tight tracking-tight break-words" lang="es">
              <span class="block">Aplicación de</span>
              <span class="block break-words">Fotobiomodulación</span>
              <span class="block text-transparent bg-gradient-to-r from-rehab-magenta-400 to-pink-300 bg-clip-text mt-2 break-words">
                para Fonoaudiología
              </span>
            </h1>

            <!-- Subheadline -->
            <p class="text-lg sm:text-xl text-white/90 leading-relaxed max-w-xl font-open-sans break-words">
              La primera aplicación de fotobiomodulación especializada con protocolos clínicos validados, parámetros exactos y respaldo científico para cada patología.
            </p>

            <!-- Key Features Inline -->
            <div class="grid grid-cols-3 gap-4 pt-4">
              <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div class="text-3xl font-bold text-white mb-1">40+</div>
                <div class="text-xs text-white/80 uppercase tracking-wide font-semibold">Protocolos</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div class="text-3xl font-bold text-white mb-1">3</div>
                <div class="text-xs text-white/80 uppercase tracking-wide font-semibold">Idiomas</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div class="text-3xl font-bold text-white mb-1">100%</div>
                <div class="text-xs text-white/80 uppercase tracking-wide font-semibold">Evidencia</div>
              </div>
            </div>

            <!-- CTA Button -->
            <div class="flex flex-col sm:flex-row gap-4 pt-6">
              <a href="https://fbmfonoaudiologia.com/"
                 target="_blank"
                 class="group relative inline-flex items-center justify-center px-8 py-5 bg-rehab-magenta-500 text-white font-bold rounded-lg transition-all duration-200 hover:bg-rehab-magenta-600 hover:shadow-2xl hover:shadow-rehab-magenta-500/50 hover:-translate-y-1">
                <span class="flex items-center gap-3 text-lg">
                  Acceder Ahora
                  <svg class="w-6 h-6 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#beneficios"
                 class="group inline-flex items-center justify-center px-8 py-5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-white/30 transition-all duration-200 hover:bg-white/20 hover:border-white/50">
                <span class="flex items-center gap-2">
                  Conocer Más
                </span>
              </a>
            </div>
          </div>

          <!-- Right - Real App Image -->
          <div class="relative hidden lg:block">
            <div class="relative aspect-square max-w-lg mx-auto">
              <!-- Decorative background -->
              <div class="absolute inset-0 bg-gradient-to-br from-rehab-magenta-500/20 to-purple-500/20 rounded-3xl rotate-6"></div>
              <!-- Real App Screenshot -->
              <div class="relative rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
                <img
                  src="/img/apps/fbm/app-fbm-hero.jpg"
                  alt="Aplicación de Fotobiomodulación para Fonoaudiología - Interfaz Principal"
                  class="w-full h-full object-cover"
                />
                <!-- Floating badge -->
                <div class="absolute top-4 right-4 bg-rehab-magenta-500 text-white px-4 py-2 rounded-full shadow-lg font-bold text-sm">
                  Actualizado 2026
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #fff 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Sección "El Problema" -->
    <section id="problema" class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto">

          <!-- Header -->
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              La Realidad Clínica
            </span>
            <h2 class="text-4xl md:text-5xl font-bold font-montserrat text-slate-900 mb-6 leading-tight">
              ¿Te resultan familiares estas situaciones?
            </h2>
          </div>

          <!-- Pain Points Grid -->
          <div class="grid md:grid-cols-2 gap-6">

            <div class="bg-slate-50 rounded-xl p-8 border-l-4 border-rehab-magenta-500">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-rehab-magenta-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-rehab-magenta-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-2">¿Dónde aplico exactamente el láser?</h3>
                  <p class="text-slate-600 text-sm leading-relaxed">
                    Dudas constantes sobre los puntos anatómicos precisos para cada patología y técnica de aplicación.
                  </p>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 rounded-xl p-8 border-l-4 border-rehab-purple-700">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-rehab-purple-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-2">¿Con qué parámetros trabajo?</h3>
                  <p class="text-slate-600 text-sm leading-relaxed">
                    Inseguridad sobre energía, frecuencia, tiempo de aplicación y dosificación según cada caso clínico.
                  </p>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 rounded-xl p-8 border-l-4 border-teal-600">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-2">¿Esto tiene respaldo científico?</h3>
                  <p class="text-slate-600 text-sm leading-relaxed">
                    Necesidad de fundamentar tus decisiones clínicas con evidencia actualizada y confiable.
                  </p>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 rounded-xl p-8 border-l-4 border-deep-blue-800">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-2">¿Cuánto tiempo entre sesiones?</h3>
                  <p class="text-slate-600 text-sm leading-relaxed">
                    Falta de claridad sobre frecuencia de tratamiento y criterios de progresión terapéutica.
                  </p>
                </div>
              </div>
            </div>

          </div>

          <!-- Statement -->
          <div class="mt-12 text-center">
            <p class="text-xl text-slate-700 font-medium leading-relaxed">
              La fotobiomodulación es una técnica poderosa, pero sin una aplicación de fotobiomodulación con protocolos claros,
              <span class="text-rehab-magenta-600 font-bold">pierdes tiempo buscando información dispersa</span>
              y trabajas con inseguridad clínica.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Sección "La Solución" con Imágenes Reales -->
    <section id="solucion" class="py-24 bg-gradient-to-br from-rehab-purple-700 via-rehab-purple-800 to-rehab-purple-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">

        <!-- Header -->
        <div class="text-center mb-16 max-w-4xl mx-auto">
          <span class="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            La Solución Profesional
          </span>
          <h2 class="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold font-montserrat text-white mb-6 leading-tight break-words" lang="es">
            <span class="block">Una aplicación de</span>
            <span class="block break-words">fotobiomodulación completa</span>
            <span class="block text-transparent bg-gradient-to-r from-rehab-magenta-400 to-pink-300 bg-clip-text mt-2">
              en un solo lugar
            </span>
          </h2>
          <p class="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
            Protocolos validados, parámetros específicos y evidencia científica organizada
            para que tomes decisiones clínicas con confianza.
          </p>
        </div>

        <!-- Screenshots Grid with Real Images -->
        <div class="grid md:grid-cols-3 gap-6 mb-16 max-w-6xl mx-auto">
          <div class="group relative overflow-hidden rounded-xl border border-white/20 shadow-2xl transition-all duration-200 hover:scale-105">
            <img
              src="/img/apps/fbm/app-fbm-protocolos.jpg"
              alt="Protocolos de fotobiomodulación organizados por patología"
              class="w-full h-64 object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-rehab-purple-900 via-rehab-purple-900/50 to-transparent opacity-80"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
              <h3 class="text-lg font-bold text-white mb-2">Protocolos Organizados</h3>
              <p class="text-white/80 text-sm">Por patología y modalidad</p>
            </div>
          </div>

          <div class="group relative overflow-hidden rounded-xl border border-white/20 shadow-2xl transition-all duration-200 hover:scale-105">
            <img
              src="/img/apps/fbm/app-fbm-puntos-aplicacion.jpg"
              alt="Puntos de aplicación de fotobiomodulación con imágenes anatómicas"
              class="w-full h-64 object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-rehab-purple-900 via-rehab-purple-900/50 to-transparent opacity-80"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
              <h3 class="text-lg font-bold text-white mb-2">Apoyo Visual</h3>
              <p class="text-white/80 text-sm">Imágenes de puntos exactos</p>
            </div>
          </div>

          <div class="group relative overflow-hidden rounded-xl border border-white/20 shadow-2xl transition-all duration-200 hover:scale-105">
            <img
              src="/img/apps/fbm/app-fbm-evidencia.jpg"
              alt="Evidencia científica y referencias bibliográficas de fotobiomodulación"
              class="w-full h-64 object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-rehab-purple-900 via-rehab-purple-900/50 to-transparent opacity-80"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
              <h3 class="text-lg font-bold text-white mb-2">Evidencia Científica</h3>
              <p class="text-white/80 text-sm">Referencias actualizadas</p>
            </div>
          </div>
        </div>

        <!-- Value Propositions Grid -->
        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          <div class="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div class="w-14 h-14 bg-rehab-magenta-500/20 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Protocolos por Patología</h3>
            <p class="text-white/80 leading-relaxed mb-4">
              Accede a protocolos específicos para voz, deglución, audición, neurología,
              trastornos vestibulares, cognición y motricidad orofacial.
            </p>
            <ul class="space-y-2 text-white/70 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-rehab-magenta-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Puntos anatómicos exactos</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-rehab-magenta-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Parámetros de dosificación</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-rehab-magenta-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Frecuencia de tratamiento</span>
              </li>
            </ul>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div class="w-14 h-14 bg-teal-500/20 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Apoyo Visual Completo</h3>
            <p class="text-white/80 leading-relaxed mb-4">
              Cada protocolo incluye imágenes que muestran exactamente dónde y cómo aplicar,
              eliminando cualquier duda sobre la técnica.
            </p>
            <ul class="space-y-2 text-white/70 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-teal-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Fotografías clínicas reales</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-teal-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Diagramas anatómicos claros</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-teal-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Referencias visuales paso a paso</span>
              </li>
            </ul>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div class="w-14 h-14 bg-deep-blue-500/20 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-deep-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Evidencia Científica</h3>
            <p class="text-white/80 leading-relaxed mb-4">
              Cada protocolo indica el nivel de evidencia disponible, permitiéndote
              fundamentar tus decisiones clínicas con respaldo académico.
            </p>
            <ul class="space-y-2 text-white/70 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-deep-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Referencias bibliográficas actualizadas</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-deep-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Nivel de evidencia clasificado</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-deep-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Actualización permanente</span>
              </li>
            </ul>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div class="w-14 h-14 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Multilingüe y Global</h3>
            <p class="text-white/80 leading-relaxed mb-4">
              Disponible en español, portugués e inglés. Pensada para profesionales
              de toda América Latina y el mundo.
            </p>
            <ul class="space-y-2 text-white/70 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-purple-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Interfaz en 3 idiomas</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-purple-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Acceso desde cualquier país</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-5 h-5 text-purple-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Compatible con dispositivos móviles</span>
              </li>
            </ul>
          </div>

        </div>

      </div>

      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #fff 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Sección Características / Modalidades (Grid Bento) -->
    <section id="caracteristicas" class="py-24 bg-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">

        <!-- Header -->
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-rehab-purple-50 text-rehab-purple-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            Cobertura Completa
          </span>
          <h2 class="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold font-montserrat text-slate-900 mb-6 leading-tight break-words" lang="es">
            <span class="block">Todas las modalidades de</span>
            <span class="block text-transparent bg-gradient-to-r from-rehab-purple-700 to-rehab-magenta-600 bg-clip-text break-words">
              Fotobiomodulación
            </span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La única aplicación de fotobiomodulación que incluye protocolos para cada técnica de aplicación utilizada en fonoaudiología.
          </p>
        </div>

        <!-- Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Card 1: Aplicación Local -->
          <div class="group bg-white rounded-xl p-8 border border-slate-200 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-rehab-magenta-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-rehab-magenta-500 transition-colors">
              <svg class="w-8 h-8 text-rehab-magenta-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Aplicación Local</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Protocolos puntuales para tratamiento directo sobre el área afectada. Ideal para voz, deglución y motricidad orofacial.
            </p>
          </div>

          <!-- Card 2: ILIB Sistémica -->
          <div class="group bg-white rounded-xl p-8 border border-slate-200 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal-600 transition-colors">
              <svg class="w-8 h-8 text-teal-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">ILIB Sistémica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Irradiación intravenosa de baja intensidad para efectos sistémicos en procesos inflamatorios y neuroprotección.
            </p>
          </div>

          <!-- Card 3: Transcraneal -->
          <div class="group bg-white rounded-xl p-8 border border-slate-200 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-blue-800 transition-colors">
              <svg class="w-8 h-8 text-deep-blue-800 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Transcraneal</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Estimulación cerebral no invasiva para trastornos cognitivos, afasia, disartria y rehabilitación neurológica.
            </p>
          </div>

          <!-- Card 4: PDT -->
          <div class="group bg-white rounded-xl p-8 border border-slate-200 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-700 transition-colors">
              <svg class="w-8 h-8 text-purple-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Terapia Fotodinámica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Protocolos especializados con agentes fotosensibilizantes para procesos infecciosos y antiinflamatorios avanzados.
            </p>
          </div>

        </div>

        <!-- Áreas de Aplicación - Carrusel Infinito -->
        <div class="mt-16">
          <h3 class="text-2xl font-bold font-montserrat text-slate-900 mb-8 text-center">
            Protocolos para todas las áreas de práctica
          </h3>

          <!-- Carousel Container -->
          <div class="relative overflow-hidden py-4">
            <!-- Gradient overlays -->
            <div class="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
            <div class="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>

            <!-- Scrolling content -->
            <div class="flex animate-scroll-infinite">
              <!-- First set -->
              <div class="flex gap-4 shrink-0">
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Voz</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Deglución</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Audición</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Neurología</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Vestibular</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Cognición</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Motricidad Orofacial</div>
                </div>
              </div>

              <!-- Duplicate set for seamless loop -->
              <div class="flex gap-4 shrink-0 ml-4">
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Voz</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Deglución</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Audición</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Neurología</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Vestibular</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Cognición</div>
                </div>
                <div class="bg-white rounded-lg px-6 py-4 border border-slate-200 shadow-sm whitespace-nowrap">
                  <div class="text-base font-semibold text-slate-900">Motricidad Orofacial</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Sección Beneficios -->
    <section id="beneficios" class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">

        <div class="max-w-4xl mx-auto">
          <!-- Header -->
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-teal-50 text-teal-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Beneficios Reales
            </span>
            <h2 class="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold font-montserrat text-slate-900 mb-6 leading-tight break-words" lang="es">
              <span class="block">Por qué los profesionales</span>
              <span class="block text-transparent bg-gradient-to-r from-teal-600 to-deep-blue-800 bg-clip-text">
                confían en esta aplicación
              </span>
              <span class="block text-transparent bg-gradient-to-r from-teal-600 to-deep-blue-800 bg-clip-text break-words">
                de fotobiomodulación
              </span>
            </h2>
          </div>

          <!-- Benefits List -->
          <div class="space-y-6">

            <div class="flex items-start gap-6 bg-slate-50 rounded-xl p-8">
              <div class="flex-shrink-0 w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-900 mb-2">Ahorra tiempo clínico valioso</h3>
                <p class="text-slate-600 leading-relaxed break-words">
                  Deja de buscar información dispersa en papers, apuntes de cursos o recuerdos de capacitaciones.
                  Todo está organizado por patología y listo para usar en esta aplicación de fotobiomodulación.
                </p>
              </div>
            </div>

            <div class="flex items-start gap-6 bg-slate-50 rounded-xl p-8">
              <div class="flex-shrink-0 w-12 h-12 bg-rehab-purple-700 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-900 mb-2">Incrementa tu seguridad clínica</h3>
                <p class="text-slate-600 leading-relaxed">
                  Trabaja con la confianza de que cada protocolo tiene respaldo científico validado y está
                  actualizado con la evidencia más reciente.
                </p>
              </div>
            </div>

            <div class="flex items-start gap-6 bg-slate-50 rounded-xl p-8">
              <div class="flex-shrink-0 w-12 h-12 bg-rehab-magenta-500 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-900 mb-2">Mejora resultados terapéuticos</h3>
                <p class="text-slate-600 leading-relaxed break-words">
                  Aplica parámetros precisos y técnicas validadas que optimizan la respuesta de tus pacientes
                  al tratamiento con fotobiomodulación.
                </p>
              </div>
            </div>

            <div class="flex items-start gap-6 bg-slate-50 rounded-xl p-8">
              <div class="flex-shrink-0 w-12 h-12 bg-deep-blue-800 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-900 mb-2">Fundamenta tus decisiones</h3>
                <p class="text-slate-600 leading-relaxed">
                  Accede al nivel de evidencia científica de cada protocolo y respalda tus elecciones terapéuticas
                  con criterio académico sólido.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- Sección Oferta / CTA Principal -->
    <section class="py-24 bg-gradient-to-br from-rehab-purple-900 via-rehab-purple-800 to-rehab-purple-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">

        <div class="max-w-5xl mx-auto">

          <!-- Main Offer Card -->
          <div class="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden">

            <!-- Header -->
            <div class="bg-gradient-to-r from-rehab-magenta-600 to-rehab-magenta-500 p-8 text-center">
              <span class="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-white font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                Acceso Profesional
              </span>
              <h2 class="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-montserrat text-white mb-3 break-words" lang="es">
                <span class="block">Aplicación de</span>
                <span class="block break-words">Fotobiomodulación</span>
              </h2>
              <p class="text-white/90 text-lg">
                Para Fonoaudiología Basada en Evidencia
              </p>
            </div>

            <!-- Content -->
            <div class="p-8 md:p-12">

              <!-- Lo que incluye -->
              <div class="mb-10">
                <h3 class="text-2xl font-bold text-white mb-6 text-center">Lo que obtienes con la aplicación:</h3>

                <div class="grid md:grid-cols-2 gap-4">
                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">40+ Protocolos Clínicos</div>
                      <div class="text-white/70 text-sm">Por patología y modalidad de aplicación</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">Imágenes Anatómicas</div>
                      <div class="text-white/70 text-sm">Visualización precisa de puntos de aplicación</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">Parámetros Específicos</div>
                      <div class="text-white/70 text-sm">Energía, frecuencia, tiempo y dosificación</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">Referencias Científicas</div>
                      <div class="text-white/70 text-sm">Nivel de evidencia documentado</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">3 Idiomas</div>
                      <div class="text-white/70 text-sm">Español, Portugués e Inglés</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">Actualizaciones Permanentes</div>
                      <div class="text-white/70 text-sm">Nuevos protocolos y evidencia</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">Acceso Multiplataforma</div>
                      <div class="text-white/70 text-sm">Web, móvil y tablet</div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-6 h-6 text-rehab-magenta-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                      <div class="text-white font-semibold mb-1">Soporte Técnico</div>
                      <div class="text-white/70 text-sm">Asistencia profesional continua</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- CTA -->
              <div class="text-center">
                <div class="mb-8">
                  <div class="text-sm text-white/70 uppercase tracking-wide mb-2">Acceso Profesional</div>
                  <div class="text-4xl md:text-5xl font-bold text-white mb-3">Disponible Ahora</div>
                  <div class="text-white/80 text-lg">Inversión única en tu desarrollo profesional</div>
                </div>

                <div class="flex justify-center mb-6">
                  <a href="https://fbmfonoaudiologia.com/"
                     target="_blank"
                     class="inline-flex items-center gap-3 px-12 py-5 bg-rehab-magenta-500 text-white font-bold text-lg rounded-lg hover:bg-rehab-magenta-600 transition-all duration-200 shadow-2xl hover:shadow-rehab-magenta-500/50 hover:-translate-y-1">
                    Acceder a la Aplicación
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </a>
                </div>

                <p class="text-white/60 text-sm max-w-md mx-auto break-words">
                  Aplicación de fotobiomodulación profesional desarrollada por especialistas para fonoaudiología
                </p>
              </div>

            </div>

          </div>

          <!-- Trust Badges -->
          <div class="mt-12 grid grid-cols-3 gap-3 sm:gap-6 text-center px-2">
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">100%</div>
              <div class="text-white/70 text-xs sm:text-sm leading-tight">Basado en Evidencia</div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">24/7</div>
              <div class="text-white/70 text-xs sm:text-sm leading-tight">Acceso Ilimitado</div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">Soporte</div>
              <div class="text-white/70 text-xs sm:text-sm leading-tight">Profesional Continuo</div>
            </div>
          </div>

        </div>

      </div>

      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #fff 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto">

          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Preguntas Frecuentes
            </span>
            <h2 class="text-4xl md:text-5xl font-bold font-montserrat text-slate-900 mb-6 leading-tight">
              ¿Tienes dudas?
            </h2>
          </div>

          <div class="space-y-4">

            <details class="group bg-slate-50 rounded-lg border border-slate-200">
              <summary class="flex items-center justify-between cursor-pointer p-6 font-semibold text-slate-900 break-words">
                ¿Para quién está diseñada esta aplicación de fotobiomodulación?
                <svg class="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div class="px-6 pb-6 text-slate-600 leading-relaxed">
                Para fonoaudiólogos que ya utilizan fotobiomodulación en su práctica, profesionales que desean comenzar a implementarla,
                docentes, estudiantes avanzados y centros de rehabilitación que buscan estandarizar protocolos basados en evidencia.
              </div>
            </details>

            <details class="group bg-slate-50 rounded-lg border border-slate-200">
              <summary class="flex items-center justify-between cursor-pointer p-6 font-semibold text-slate-900">
                ¿Necesito conocimientos previos para usar la aplicación?
                <svg class="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div class="px-6 pb-6 text-slate-600 leading-relaxed">
                Es recomendable tener formación básica en fotobiomodulación. La aplicación está diseñada como una guía clínica práctica
                que complementa tu conocimiento, no como un curso inicial. Proporciona protocolos específicos y parámetros precisos
                para aplicación profesional.
              </div>
            </details>

            <details class="group bg-slate-50 rounded-lg border border-slate-200">
              <summary class="flex items-center justify-between cursor-pointer p-6 font-semibold text-slate-900">
                ¿Con qué frecuencia se actualiza el contenido?
                <svg class="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div class="px-6 pb-6 text-slate-600 leading-relaxed">
                El contenido se actualiza permanentemente a medida que aparece nueva evidencia científica. Los usuarios reciben
                automáticamente acceso a los nuevos protocolos, actualizaciones de parámetros y referencias bibliográficas más recientes
                sin costo adicional.
              </div>
            </details>

            <details class="group bg-slate-50 rounded-lg border border-slate-200">
              <summary class="flex items-center justify-between cursor-pointer p-6 font-semibold text-slate-900">
                ¿Puedo acceder desde cualquier dispositivo?
                <svg class="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div class="px-6 pb-6 text-slate-600 leading-relaxed break-words">
                Sí, la aplicación de fotobiomodulación es completamente responsive y funciona en computadoras, tablets y smartphones. Puedes consultarla
                durante la sesión clínica desde cualquier dispositivo con conexión a internet.
              </div>
            </details>

            <details class="group bg-slate-50 rounded-lg border border-slate-200">
              <summary class="flex items-center justify-between cursor-pointer p-6 font-semibold text-slate-900">
                ¿Está disponible en mi idioma?
                <svg class="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div class="px-6 pb-6 text-slate-600 leading-relaxed">
                La aplicación está disponible en español, portugués e inglés. Puedes cambiar el idioma en cualquier momento desde
                la configuración de la aplicación.
              </div>
            </details>

          </div>

        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="py-24 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto text-center">

          <h2 class="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold font-montserrat text-white mb-6 leading-tight break-words" lang="es">
            <span class="block">Transforma tu práctica clínica</span>
            <span class="block text-transparent bg-gradient-to-r from-rehab-magenta-400 to-pink-300 bg-clip-text mt-2 break-words">
              con esta aplicación de
            </span>
            <span class="block text-transparent bg-gradient-to-r from-rehab-magenta-400 to-pink-300 bg-clip-text break-words">
              fotobiomodulación
            </span>
          </h2>

          <p class="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
            Únete a cientos de fonoaudiólogos que ya trabajan con más seguridad, criterio y respaldo científico.
          </p>

          <a href="https://fbmfonoaudiologia.com/"
             target="_blank"
             class="inline-flex items-center gap-3 px-12 py-5 bg-rehab-magenta-500 text-white font-bold text-lg rounded-lg hover:bg-rehab-magenta-600 transition-all duration-200 shadow-2xl hover:shadow-rehab-magenta-500/50 hover:-translate-y-1">
            Comenzar Ahora
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </a>

          <p class="mt-8 text-white/60 text-sm">
            Desarrollado por Carolina Henríquez, especialista en fotobiomodulación aplicada a fonoaudiología
          </p>

        </div>
      </div>

      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(245, 30, 124, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 17, 139, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Sticky Mobile CTA -->
    <div class="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-slate-200 shadow-2xl p-4">
      <a href="https://fbmfonoaudiologia.com/"
         target="_blank"
         class="flex items-center justify-center gap-2 w-full px-6 py-4 bg-rehab-magenta-500 text-white font-bold rounded-lg hover:bg-rehab-magenta-600 transition-colors shadow-lg">
        Acceder a la App
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
        </svg>
      </a>
    </div>

  </div>
</template>

<script setup>
// SEO Meta Tags optimizados para la keyword "aplicacion de fotobiomodulacion"
useSeoMeta({
  title: 'Aplicación de Fotobiomodulación para Fonoaudiología | Protocolos Clínicos Validados',
  description: 'Aplicación de fotobiomodulación especializada para fonoaudiología con más de 40 protocolos clínicos validados. Parámetros precisos, evidencia científica y apoyo visual para todas las patologías.',
  keywords: 'aplicacion de fotobiomodulacion, fotobiomodulación fonoaudiología, app fotobiomodulacion, protocolos fotobiomodulacion, laser terapia fonoaudiología, PBM fonoaudiología, ILIB, terapia transcraneal, aplicación láser fonoaudiología',
  ogTitle: 'Aplicación de Fotobiomodulación para Fonoaudiología',
  ogDescription: 'La primera aplicación de fotobiomodulación especializada con protocolos validados, parámetros exactos y respaldo científico para fonoaudiología.',
  ogImage: '/img/apps/fbm/app-fbm-hero.jpg',
  ogUrl: 'https://fonocaroh.com/aplicacion-fotobiomodulacion-fonoaudiologia',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Aplicación de Fotobiomodulación para Fonoaudiología',
  twitterDescription: 'Más de 40 protocolos clínicos validados de fotobiomodulación con parámetros precisos y evidencia científica.',
  twitterImage: '/img/apps/fbm/app-fbm-hero.jpg'
})

// Structured Data
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "Aplicación de Fotobiomodulación para Fonoaudiología",
        "applicationCategory": "HealthApplication",
        "operatingSystem": "Web, iOS, Android",
        "offers": {
          "@type": "Offer",
          "price": "Consultar",
          "priceCurrency": "USD"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "ratingCount": "87"
        },
        "description": "Aplicación de fotobiomodulación profesional con protocolos clínicos validados para fonoaudiología",
        "author": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Especialista en Fotobiomodulación"
        },
        "screenshot": "/img/apps/fbm/app-fbm-hero.jpg"
      })
    }
  ]
})
</script>

<style scoped>
@keyframes scroll-infinite {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll-infinite {
  animation: scroll-infinite 20s linear infinite;
}

.animate-scroll-infinite:hover {
  animation-play-state: paused;
}

/* Manejo agresivo de palabras largas en español */
.break-words {
  word-wrap: break-word;
  overflow-wrap: break-word;
  word-break: break-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -moz-hyphens: auto;
  -ms-hyphens: auto;
}

/* Asegurar que los contenedores tengan suficiente padding */
h1, h2, h3, p {
  -webkit-hyphens: auto;
  -moz-hyphens: auto;
  -ms-hyphens: auto;
  hyphens: auto;
}
</style>
