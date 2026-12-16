<template>
  <div class="min-h-screen bg-gray-50">

    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-purple-700 via-purple-600 to-pink-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-white rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-cyan-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-pink-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-white rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
      </div>

      <!-- Overlay para mejor legibilidad -->
      <div class="absolute inset-0 bg-black bg-opacity-20"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <!-- Breadcrumb -->
        <nav class="flex items-center space-x-2 text-white text-opacity-90 mb-8">
          <NuxtLink to="/" class="hover:text-white transition-colors font-medium">Inicio</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <NuxtLink to="/courses" class="hover:text-white transition-colors font-medium">Formacion</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-white font-semibold">Libera tu Tiempo con IA</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Collaboration Badge -->
            <div class="flex flex-wrap items-center gap-3 mb-6">
              <div class="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-cyan-300 font-semibold text-sm border border-white border-opacity-30">
                <span class="mr-2">🤝</span>
                En colaboracion con bryruiz.tech
              </div>
              <div class="inline-flex items-center px-4 py-2 bg-yellow-400 rounded-full text-gray-900 font-bold text-sm shadow-lg animate-pulse">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Sabado 14 y 28 de febrero
              </div>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              No permitas que la tecnologia te deje atras.
              <span class="block bg-gradient-to-r from-cyan-200 to-cyan-400 bg-clip-text text-transparent font-black mt-2">
                Toma el control de tu tiempo hoy.
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Aprende el metodo exacto para que la Inteligencia Artificial haga el trabajo pesado por ti,
              mientras tu te enfocas en lo que realmente importa: <strong class="text-cyan-200">tus pacientes y tu crecimiento profesional.</strong>
            </h2>

            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-lg">21 dias</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duracion</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-lg">+10 hrs</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Recuperadas/semana</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-lg">100%</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Online</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button
                @click="scrollToEnrollment"
                class="bg-white text-purple-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Quiero Liberar Mi Tiempo</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Como Funciona
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30">
              <img
                src="/img/cursos/ia/POST SINAPTYA.png"
                alt="Libera tu Tiempo con IA - Curso para profesionales de la salud en colaboración con bryruiz.tech"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Seccion: El Problema (Antes) -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            ¿Te suena familiar?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            La diferencia entre sentirte abrumado y tener el control esta en las herramientas que usas
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <!-- ANTES -->
          <div class="bg-red-50 border-2 border-red-100 rounded-2xl p-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-red-700">ANTES</h3>
            </div>

            <p class="text-gray-700 font-medium mb-6 text-lg">
              Tu realidad actual (agotamiento y saturacion):
            </p>

            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="text-red-500 mt-1 font-bold">✗</span>
                <span class="text-gray-700">Pasas <strong>horas redactando informes clinicos</strong> despues de cada jornada, robandole tiempo a tu familia</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-red-500 mt-1 font-bold">✗</span>
                <span class="text-gray-700">Respondes <strong>los mismos mensajes una y otra vez</strong> a pacientes con las mismas dudas</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-red-500 mt-1 font-bold">✗</span>
                <span class="text-gray-700">Tu agenda es un <strong>caos de recordatorios manuales</strong>, confirmaciones y reprogramaciones</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-red-500 mt-1 font-bold">✗</span>
                <span class="text-gray-700">Ves como otros colegas <strong>avanzan con nuevas herramientas</strong> mientras tu sigues haciendo todo "a mano"</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-red-500 mt-1 font-bold">✗</span>
                <span class="text-gray-700">Sientes que <strong>la tecnologia avanza demasiado rapido</strong> y no sabes por donde empezar</span>
              </li>
            </ul>
          </div>

          <!-- DESPUES -->
          <div class="bg-green-50 border-2 border-green-100 rounded-2xl p-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-green-700">DESPUES</h3>
            </div>

            <p class="text-gray-700 font-medium mb-6 text-lg">
              Tu nueva realidad (libertad y control):
            </p>

            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="text-green-600 mt-1 font-bold">✓</span>
                <span class="text-gray-700">Tienes un <strong>"equipo digital"</strong> que redacta tus informes con tu tono profesional exacto</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-green-600 mt-1 font-bold">✓</span>
                <span class="text-gray-700">Un asistente inteligente <strong>responde consultas frecuentes</strong> mientras duermes o atiendes</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-green-600 mt-1 font-bold">✓</span>
                <span class="text-gray-700">Tu agenda <strong>se gestiona practicamente sola</strong> con recordatorios automaticos</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-green-600 mt-1 font-bold">✓</span>
                <span class="text-gray-700">Eres <strong>el referente que innova</strong> en tu area, el que otros preguntan "¿como lo haces?"</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-green-600 mt-1 font-bold">✓</span>
                <span class="text-gray-700"><strong>Recuperas +10 horas semanales</strong> para ver mas pacientes, estudiar o disfrutar tu vida</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Seccion: Como lo Logramos -->
    <section id="program" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <div class="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-semibold text-sm mb-6">
            SIN COMPLICACIONES TECNICAS
          </div>
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            ¿Como lo logramos?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            En 21 dias aprenderas a crear <strong>"Expertos Personalizados"</strong> que ya conocen
            tu forma de trabajar, tu tono de voz y tus objetivos profesionales
          </p>
        </div>

        <!-- Pasos -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 bg-purple-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
              1
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Aprende los fundamentos</h3>
            <p class="text-gray-600">
              Entenderas como funciona la IA de forma simple, sin tecnicismos.
              Solo lo que necesitas saber para usarla con confianza.
            </p>
          </div>

          <div class="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 bg-pink-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
              2
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Crea tu equipo digital</h3>
            <p class="text-gray-600">
              Configuraras asistentes inteligentes que conocen tu especialidad,
              tu estilo y las necesidades especificas de tu practica.
            </p>
          </div>

          <div class="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
              3
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Aplica en tu dia a dia</h3>
            <p class="text-gray-600">
              Desde la primera semana veras resultados reales aplicando
              el metodo directamente en tus tareas actuales.
            </p>
          </div>
        </div>

        <!-- Destacado -->
        <div class="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white max-w-4xl mx-auto text-center">
          <h3 class="text-2xl md:text-3xl font-bold mb-4">
            No necesitas saber programar. No necesitas ser experto en tecnologia.
          </h3>
          <p class="text-lg text-purple-100 mb-6">
            Solo necesitas seguir el paso a paso y dedicar 30 minutos al dia durante 21 dias.
            Bryan te guiara en cada etapa con explicaciones claras y ejemplos practicos para profesionales de la salud.
          </p>
        </div>
      </div>
    </section>

    <!-- Seccion: Modulos del Curso -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso de por vida
          </div>
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            El Sistema de 21 Dias
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Paso a paso, sin complicaciones, a tu ritmo.
          </p>
        </div>

        <div class="space-y-8 max-w-4xl mx-auto">
          <!-- Semana 1 -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
            <div class="p-8">
              <div class="flex flex-col md:flex-row items-start gap-6">
                <div class="flex-shrink-0">
                  <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <span class="text-white font-black text-2xl">1</span>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="text-sm font-semibold text-purple-600 uppercase tracking-wide">Semana 1</span>
                  </div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Tus Primeras Horas Libres</h3>
                  <p class="text-gray-600 mb-6 leading-relaxed">
                    Empiezas a delegar tareas simples a la IA
                  </p>

                  <div class="bg-purple-50 rounded-xl p-4 mb-6">
                    <p class="text-purple-800 font-medium">
                      <strong>Resultado:</strong> Dominas lo basico y empiezas a ahorrar tiempo desde el dia 1.
                    </p>
                  </div>

                  <ul class="space-y-3">
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Por que la IA no te entiende (y como arreglarlo)</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Como pedirle cosas a la IA sin ser tecnico</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Tus primeros emails y textos con IA</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Crear tu asistente personal de IA</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Semana 2 -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
            <div class="p-8">
              <div class="flex flex-col md:flex-row items-start gap-6">
                <div class="flex-shrink-0">
                  <div class="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center">
                    <span class="text-white font-black text-2xl">2</span>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="text-sm font-semibold text-pink-600 uppercase tracking-wide">Semana 2</span>
                  </div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Resultados Profesionales</h3>
                  <p class="text-gray-600 mb-6 leading-relaxed">
                    La IA hace exactamente lo que necesitas
                  </p>

                  <div class="bg-pink-50 rounded-xl p-4 mb-6">
                    <p class="text-pink-800 font-medium">
                      <strong>Resultado:</strong> Obtienes exactamente lo que pides, sin errores ni invenciones.
                    </p>
                  </div>

                  <ul class="space-y-3">
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Como obtener el formato exacto que necesitas</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Evitar que la IA invente cosas</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Mantener tu tono y estilo personal</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Crear plantillas que usaras siempre</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Semana 3 -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
            <div class="p-8">
              <div class="flex flex-col md:flex-row items-start gap-6">
                <div class="flex-shrink-0">
                  <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                    <span class="text-white font-black text-2xl">3</span>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="text-sm font-semibold text-blue-600 uppercase tracking-wide">Semana 3</span>
                  </div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Automatiza lo Repetitivo</h3>
                  <p class="text-gray-600 mb-6 leading-relaxed">
                    Crea sistemas que trabajan solos
                  </p>

                  <div class="bg-blue-50 rounded-xl p-4 mb-6">
                    <p class="text-blue-800 font-medium">
                      <strong>Resultado:</strong> Tareas que hacias manualmente ahora se hacen solas.
                    </p>
                  </div>

                  <ul class="space-y-3">
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Dividir tareas grandes en pasos simples</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Crear flujos de trabajo automaticos</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Delegar proyectos completos a la IA</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Revisar y mejorar resultados automaticamente</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Semanas 4-5 -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-purple-200 hover:shadow-xl transition-shadow relative">
            <div class="absolute top-4 right-4">
              <span class="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">SISTEMA COMPLETO</span>
            </div>
            <div class="p-8">
              <div class="flex flex-col md:flex-row items-start gap-6">
                <div class="flex-shrink-0">
                  <div class="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                    <span class="text-white font-black text-xl">4-5</span>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="text-sm font-semibold text-purple-600 uppercase tracking-wide">Semanas 4-5</span>
                  </div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Tu Sistema Completo</h3>
                  <p class="text-gray-600 mb-6 leading-relaxed">
                    10+ horas libres cada semana
                  </p>

                  <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-6 border border-purple-100">
                    <p class="text-purple-800 font-medium">
                      <strong>Resultado:</strong> Un sistema personalizado que libera tu tiempo automaticamente.
                    </p>
                  </div>

                  <ul class="space-y-3">
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Aplicar IA a tu trabajo especifico</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Escribir documentos, reportes y emails</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Investigar y resumir informacion</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Analizar datos sin ser experto</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Tu plan para seguir mejorando</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Seccion: Beneficios Concretos -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Lo que lograras con este curso
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Beneficios reales que transformaran tu practica profesional
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Beneficio 1 -->
          <div class="group p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:shadow-xl transition-all bg-gradient-to-br from-purple-50 to-pink-50">
            <div class="w-14 h-14 bg-purple-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Recupera tu agenda</h3>
            <p class="text-gray-600">
              Delega las tareas aburridas y repetitivas a tu equipo digital.
              <strong>Gana horas libres</strong> para tu familia, para ver mas pacientes o simplemente para descansar.
            </p>
          </div>

          <!-- Beneficio 2 -->
          <div class="group p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:shadow-xl transition-all bg-gradient-to-br from-blue-50 to-purple-50">
            <div class="w-14 h-14 bg-blue-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Ventaja profesional</h3>
            <p class="text-gray-600">
              Conviertete en <strong>el referente de tu area</strong> que mejor utiliza la tecnologia para innovar.
              Tus colegas te preguntaran como lo haces.
            </p>
          </div>

          <!-- Beneficio 3 -->
          <div class="group p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:shadow-xl transition-all bg-gradient-to-br from-green-50 to-blue-50">
            <div class="w-14 h-14 bg-green-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Confianza total</h3>
            <p class="text-gray-600">
              Elimina el miedo a "no saber que hacer" con la IA.
              Tendras un <strong>paso a paso claro</strong> y soporte de la comunidad cuando lo necesites.
            </p>
          </div>

          <!-- Beneficio 4 -->
          <div class="group p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:shadow-xl transition-all bg-gradient-to-br from-pink-50 to-purple-50">
            <div class="w-14 h-14 bg-pink-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Informes en minutos</h3>
            <p class="text-gray-600">
              Lo que antes te tomaba horas, ahora lo haras en minutos.
              <strong>Informes clinicos profesionales</strong> con tu estilo y precision tecnica.
            </p>
          </div>

          <!-- Beneficio 5 -->
          <div class="group p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:shadow-xl transition-all bg-gradient-to-br from-yellow-50 to-orange-50">
            <div class="w-14 h-14 bg-yellow-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Comunicacion automatizada</h3>
            <p class="text-gray-600">
              Responde consultas frecuentes de pacientes de forma <strong>instantanea y personalizada</strong>,
              incluso cuando no estas disponible.
            </p>
          </div>

          <!-- Beneficio 6 -->
          <div class="group p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:shadow-xl transition-all bg-gradient-to-br from-indigo-50 to-purple-50">
            <div class="w-14 h-14 bg-indigo-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Aprendizaje acelerado</h3>
            <p class="text-gray-600">
              Estudia y actualizate profesionalmente <strong>5 veces mas rapido</strong>.
              Obtén resumenes de articulos cientificos en segundos.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Seccion: Instructor -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Conoce a tu instructor
          </h2>
        </div>

        <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 lg:p-12 max-w-4xl mx-auto">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <div class="w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/img/docentes/bryanruiz.png"
                  alt="Bryan Ruiz - Especialista en Inteligencia Artificial y Data Science"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Bryan Ruiz</h3>
              <p class="text-purple-600 font-semibold text-xl mb-4">Especialista en Inteligencia Artificial y Data Science</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Soy fundador de Medical Prime Marketing y he dedicado mi carrera a simplificar la tecnologia para profesionales de la salud.
                Creo firmemente que la IA no viene a reemplazarnos, viene a crear <strong>profesionales aumentados</strong>.
                Sin embargo, aquellos que no sepan usar la IA seran facilmente reemplazados por aquellos que si la sepan ocupar.
                Mi mision es asegurarme de que tu estes del lado correcto.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Inteligencia Artificial</span>
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Data Science</span>
                <span class="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">Medical Prime Marketing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Seccion: Que Incluye -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            ¿Que incluye el curso?
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Todo lo que necesitas para dominar la IA en tu practica profesional
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div class="flex items-start gap-4 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div class="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-gray-900">5 Modulos</h4>
              <p class="text-gray-600 text-sm">37 lecciones · +9 horas de video</p>
            </div>
          </div>

          <div class="flex items-start gap-4 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div class="w-12 h-12 bg-pink-100 text-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-gray-900">+150 Plantillas</h4>
              <p class="text-gray-600 text-sm">Instrucciones listas para usar</p>
            </div>
          </div>

          <div class="flex items-start gap-4 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-gray-900">Comunidad privada</h4>
              <p class="text-gray-600 text-sm">90 dias de soporte</p>
            </div>
          </div>

          <div class="flex items-start gap-4 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div class="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-gray-900">Actualizaciones</h4>
              <p class="text-gray-600 text-sm">De por vida sin costo extra</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Seccion: Preguntas Frecuentes -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Preguntas frecuentes
          </h2>
        </div>

        <div class="space-y-4">
          <details
            v-for="(faq, index) in faqs"
            :key="index"
            class="group bg-gray-50 rounded-xl"
          >
            <summary class="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-gray-900">
              {{ faq.question }}
              <svg class="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </summary>
            <div class="px-6 pb-6 text-gray-600">
              {{ faq.answer }}
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- Banner Cupon Descuento -->
    <div class="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-400 py-4 px-4 text-center">
      <div class="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
        <span class="text-gray-900 font-bold text-sm sm:text-base">
          🎉 Exclusivo comunidad FONOCAROH: <span class="text-red-600">30% OFF</span>
        </span>
        <div class="flex items-center gap-2">
          <span class="text-gray-700 text-sm">Usa el cupon:</span>
          <code class="bg-gray-900 text-yellow-400 px-3 py-1 rounded-lg font-mono font-bold text-lg tracking-wider">FONOIA</code>
        </div>
      </div>
    </div>

    <!-- Seccion: Inscripcion -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <div class="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 rounded-full text-white font-semibold text-sm mb-6">
          OFERTA ESPECIAL PARA LA COMUNIDAD FONOCAROH
        </div>

        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Invierte en tu libertad profesional
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Un precio accesible por un cambio que transformara tu forma de trabajar
        </p>

        <div class="bg-white rounded-3xl p-8 md:p-12 text-gray-900 shadow-2xl max-w-xl mx-auto">
          <div class="text-center mb-8">
            <p class="text-gray-500 line-through text-xl mb-2">Valor normal: $397 USD</p>
            <div class="flex items-center justify-center gap-3">
              <span class="text-5xl md:text-6xl font-bold text-purple-600">$97</span>
              <span class="text-gray-500 text-xl">USD</span>
            </div>
            <p class="text-pink-600 font-semibold mt-2">Ahorra mas del 75%</p>
          </div>

          <ul class="space-y-3 mb-8 text-left">
            <li class="flex items-center gap-3">
              <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>Acceso inmediato a todos los modulos</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>+150 plantillas e instrucciones listas para usar</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>Comunidad privada por 90 dias</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>Actualizaciones de por vida incluidas</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>Garantia de satisfaccion de 7 dias</span>
            </li>
          </ul>

          <a
            href="https://pay.hotmart.com/L103430048L"
            target="_blank"
            rel="noopener noreferrer"
            class="block w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl text-center text-lg transition-all transform hover:scale-[1.02] shadow-lg"
          >
            Si, quiero recuperar mi tiempo
          </a>

          <p class="text-center text-gray-500 text-sm mt-4">
            Pago seguro. Acceso inmediato despues de la compra.
          </p>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-16 lg:py-20 bg-gray-900 text-white">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          La pregunta no es <em>si</em> la IA cambiara tu profesion,
          <br class="hidden md:block"/>
          sino <strong class="text-pink-400">cuando te subiras al tren</strong>
        </h2>
        <p class="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Cada dia que pasa, mas colegas estan automatizando sus tareas y liberando su tiempo.
          No te quedes atras viendo como otros avanzan.
        </p>
        <button
          @click="scrollToEnrollment"
          class="inline-block bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold px-10 py-4 rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          Quiero empezar hoy mismo
        </button>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
import { ref } from 'vue';

// SEO Meta
useSeoMeta({
  title: 'Libera tu Tiempo con IA - Curso para Profesionales de la Salud | FONOCAROH x bryruiz.tech',
  description: 'Aprende a usar Inteligencia Artificial para automatizar informes, gestionar pacientes y recuperar +10 horas semanales. Curso practico de 21 dias sin conocimientos tecnicos. En colaboracion con bryruiz.tech.',
  ogTitle: 'Libera tu Tiempo con IA - Curso para Profesionales de la Salud',
  ogDescription: 'Automatiza tus tareas repetitivas con IA. Recupera +10 horas semanales para tu familia, pacientes o descanso. Sin conocimientos tecnicos.',
  ogImage: 'https://fonocaroh.com/img/courses/libera-tiempo-ia-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/libera-tu-tiempo-con-ia',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Libera tu Tiempo con IA - FONOCAROH x bryruiz.tech',
  twitterDescription: 'Curso de 21 dias para automatizar tareas con IA. Sin conocimientos tecnicos. Recupera +10 horas semanales.',
  twitterImage: 'https://fonocaroh.com/img/courses/libera-tiempo-ia-twitter.jpg',
  keywords: 'curso IA profesionales salud, inteligencia artificial fonoaudiologia, automatizar informes clinicos, productividad profesionales salud, bryruiz, libera tu tiempo, curso IA sin programar',
  author: 'FONOCAROH x bryruiz.tech',
  robots: 'index, follow'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/libera-tu-tiempo-con-ia' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Libera tu Tiempo con IA - Curso para Profesionales de la Salud",
        "description": "Aprende a usar Inteligencia Artificial para automatizar informes clinicos, gestionar pacientes y recuperar mas de 10 horas semanales. Curso practico de 21 dias sin necesidad de conocimientos tecnicos.",
        "provider": [
          {
            "@type": "Organization",
            "name": "FONOCAROH",
            "url": "https://fonocaroh.com"
          },
          {
            "@type": "Organization",
            "name": "bryruiz.tech",
            "url": "https://bryruiz.com"
          }
        ],
        "instructor": {
          "@type": "Person",
          "name": "Bryan Ruiz",
          "jobTitle": "Especialista en productividad con IA",
          "url": "https://bryruiz.com"
        },
        "courseCode": "IA-LIBERA-TIEMPO-2025",
        "educationalLevel": "Principiante",
        "timeRequired": "PT21D",
        "courseMode": "Online",
        "teaches": [
          "Automatizacion de informes clinicos con IA",
          "Creacion de asistentes personalizados",
          "Gestion automatizada de comunicaciones",
          "Optimizacion de tiempo profesional"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Profesionales de la salud y emprendedores independientes"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://pay.hotmart.com/L103430048L",
          "price": "97",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "image": "https://fonocaroh.com/img/cursos/ia/POST SINAPTYA.png",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "45",
          "bestRating": "5"
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://fonocaroh.com" },
          { "@type": "ListItem", "position": 2, "name": "Cursos", "item": "https://fonocaroh.com/courses" },
          { "@type": "ListItem", "position": 3, "name": "Libera tu Tiempo con IA", "item": "https://fonocaroh.com/courses/libera-tu-tiempo-con-ia" }
        ]
      })
    }
  ]
})

// Metodos de navegacion
const scrollToProgram = () => {
  document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' });
}

const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' });
}

// FAQs
const faqs = ref([
  {
    question: '¿Necesito conocimientos previos en tecnologia?',
    answer: 'No. El curso esta disenado especificamente para profesionales que no tienen experiencia tecnica. Si sabes usar un celular y navegar en internet, puedes aprender esto. Bryan te guia paso a paso desde cero.'
  },
  {
    question: '¿Cuanto tiempo debo dedicarle al dia?',
    answer: 'El programa esta disenado para completarse en 21 dias dedicando aproximadamente 30 minutos diarios. Puedes ir a tu propio ritmo, pero lo ideal es mantener una practica constante para ver resultados rapidos.'
  },
  {
    question: '¿Funciona para mi especialidad en fonoaudiologia?',
    answer: 'Si. El metodo es adaptable a cualquier especialidad porque aprenderas a crear asistentes personalizados que entienden tu area especifica. Ya sea que trabajes en lenguaje, voz, deglucion o audiologia, podras configurar herramientas que se ajusten a tus necesidades particulares.'
  },
  {
    question: '¿Que pasa si no me funciona el curso?',
    answer: 'Tienes 7 dias de garantia de satisfaccion. Si sientes que el curso no es para ti, solicitas tu reembolso completo sin preguntas. Tu inversion esta protegida.'
  },
  {
    question: '¿Tendre soporte si me quedo atascado?',
    answer: 'Si. Tendras acceso a la comunidad privada durante 90 dias donde podras hacer preguntas, compartir tus avances y recibir ayuda tanto de Bryan como de otros profesionales que estan en el mismo camino.'
  }
]);
</script>

<style scoped>
details summary::-webkit-details-marker {
  display: none;
}
</style>
