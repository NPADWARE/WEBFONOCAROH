<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-indigo-800 via-purple-700 to-pink-700 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-indigo-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-purple-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-pink-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-indigo-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <NuxtLink to="/" class="hover:text-white transition-colors font-medium">Formación</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-white font-semibold">Fotobiomodulación Transcraneal</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">🧠</span>
              Curso Intensivo Avanzado
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Fotobiomodulación
              <span class="block sm:inline">
                <span class="bg-gradient-to-r from-indigo-200 to-purple-300 bg-clip-text text-transparent font-black">
                  Transcraneal
                </span>
              </span>
              <span class="block sm:inline">
                <span class="bg-gradient-to-r from-purple-200 to-pink-300 bg-clip-text text-transparent font-black">
                  y Sistémica
                </span>
              </span>
            </h1>

            <h2 class="text-base sm:text-lg lg:text-xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Aplicada a Fonoaudiología • Técnicas Avanzadas de Neuroplasticidad
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-indigo-400 drop-shadow-lg">9h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Intensivo</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-indigo-400 drop-shadow-lg">Experto</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Nivel</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-indigo-400 drop-shadow-lg">1 Día</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
            </div>

            <!-- Course Highlights -->
            <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white border-opacity-30">
              <div class="flex items-center gap-3 mb-3">
                <svg class="w-6 h-6 text-purple-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                <h3 class="text-pink-700 font-bold">Curso de Alto Nivel</h3>
              </div>
              <p class="text-black text-opacity-90 text-sm">
                Sistema 10/20 • tFBM e ILIB • Protocolos específicos por patología • Neuroplasticidad avanzada
              </p>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button 
                @click="scrollToEnrollment"
                class="bg-white text-indigo-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button 
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-indigo-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Cronograma Detallado
              </button>
            </div>
          </div>

          <!-- Course Visual -->

        </div>
      </div>
    </section>

    <!-- Course Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Domina las Técnicas Más Avanzadas de Fotobiomodulación
          </h2>

          
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Curso intensivo de un día completo que combina Fotobiomodulación Transcraneal (tFBM) 
            y Sistémica (ILIB) aplicada específicamente a patologías fonoaudiológicas.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl">
            <div class="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Neuroplasticidad Dirigida</h3>
            <p class="text-gray-600">Técnicas transcraneas para estimular áreas específicas del cerebro</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
            <div class="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Sistema 10/20</h3>
            <p class="text-gray-600">Localización anatómica precisa para aplicaciones transcraneas</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-pink-50 to-indigo-50 rounded-2xl">
            <div class="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">ILIB Sistémica</h3>
            <p class="text-gray-600">Fotobiomodulación sistémica para efectos neuroprotectores</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Prerequisites Section -->
    <section class="py-16 bg-gradient-to-br from-amber-50 to-orange-50 border-t border-b border-amber-200">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
          <div class="inline-flex items-center px-4 py-2 bg-amber-100 rounded-full text-amber-800 font-semibold text-sm mb-6">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/>
            </svg>
            Requisitos de Participación
          </div>
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Formación Previa Requerida
          </h2>
          <p class="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Este es un curso de nivel avanzado que requiere conocimientos previos sólidos en fotobiomodulación
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="bg-white rounded-2xl shadow-lg border border-amber-200 overflow-hidden">
            <div class="bg-gradient-to-r from-amber-500 to-orange-500 p-6">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-white">Requisito Obligatorio</h3>
                  <p class="text-amber-100">Para garantizar el máximo aprovechamiento del curso</p>
                </div>
              </div>
            </div>
            
            <div class="p-8">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div class="flex items-center gap-3 mb-6">
                    <div class="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center">
                      <span class="text-white font-black text-2xl">21h</span>
                    </div>
                    <div>
                      <h4 class="text-2xl font-bold text-gray-900">Formación Previa Mínima</h4>
                      <p class="text-amber-600 font-semibold">en Fotobiomodulación</p>
                    </div>
                  </div>
                  
                  <p class="text-gray-600 leading-relaxed mb-6">
                    Los participantes deben haber completado <strong>al menos 21 horas</strong> de formación previa 
                    en fotobiomodulación básica o intermedia antes de inscribirse en este curso avanzado.
                  </p>
                  
                  <div class="bg-amber-50 rounded-xl p-4 border border-amber-200">
                    <h5 class="font-bold text-gray-900 mb-2">¿Por qué es necesario?</h5>
                    <p class="text-sm text-gray-600">
                      Este curso utiliza conceptos avanzados que requieren comprensión previa de fundamentos 
                      como biofísica de la luz, dosimetría básica y protocolos clínicos fundamentales.
                    </p>
                  </div>
                </div>

                <div class="space-y-4">
                  <h5 class="font-bold text-gray-900 mb-4">Conocimientos previos esperados:</h5>
                  <div class="space-y-3">
                    <div class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Fundamentos de biofísica de la luz</span>
                    </div>
                    <div class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Dosimetría básica en FBM</span>
                    </div>
                    <div class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Protocolos clínicos fundamentales</span>
                    </div>
                    <div class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Manejo básico de equipos</span>
                    </div>
                    <div class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">Contraindicaciones y seguridad</span>
                    </div>
                  </div>
                  
                  <div class="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                    <p class="text-sm text-blue-800 font-medium">
                      💡 <strong>¿No tienes la formación previa?</strong> Consulta nuestros cursos introductorios en fotobiomodulación.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Detailed Schedule -->
    <section id="program" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Cronograma Intensivo del Día
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            9 horas de formación avanzada con contenido científico de alto nivel
          </p>
          <p class="text-xl text-black-600 max-w-3xl mx-auto">
            Fecha sábado 25 de octubre
          </p>

        </div>

        <div class="space-y-6">
          <div 
            v-for="session in schedule" 
            :key="session.id" 
            class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
          >
            <div class="p-8">
              <div class="flex flex-col lg:flex-row gap-6">
                
                <div class="flex-shrink-0">
                  <div class="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-center min-w-[120px]">
                    <div class="text-white font-bold text-lg">{{ session.time }}</div>
                    <div class="text-indigo-100 text-sm">{{ session.duration }}</div>
                  </div>
                </div>

                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span class="text-white font-bold">{{ session.id }}</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900">{{ session.title }}</h3>
                    <span v-if="session.isBreak" class="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">Pausa</span>
                  </div>

                  <div v-if="!session.isBreak" class="space-y-4">
                    <p class="text-gray-600 leading-relaxed">
                      {{ session.description }}
                    </p>
                    
                    <div v-if="session.topics" class="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <ul class="space-y-2">
                        <li v-for="(topic, index) in session.topics.slice(0, Math.ceil(session.topics.length / 2))" :key="index" class="flex items-start gap-3">
                          <svg class="w-4 h-4 text-indigo-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                          </svg>
                          <span class="text-gray-700 text-sm">{{ topic }}</span>
                        </li>
                      </ul>
                      <ul v-if="session.topics.length > 1" class="space-y-2">
                        <li v-for="(topic, index) in session.topics.slice(Math.ceil(session.topics.length / 2))" :key="index" class="flex items-start gap-3">
                          <svg class="w-4 h-4 text-indigo-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                          </svg>
                          <span class="text-gray-700 text-sm">{{ topic }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Clinical Applications -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Aplicaciones Clínicas Específicas
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="application in clinicalApplications" :key="application.id" class="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
            <div class="text-4xl mb-4">{{ application.icon }}</div>
            <h3 class="text-lg font-bold text-gray-900 mb-3">{{ application.area }}</h3>
            <ul class="space-y-2">
              <li v-for="condition in application.conditions" :key="condition" class="text-sm text-gray-600 flex items-start gap-2">
                <span class="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></span>
                {{ condition }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Instructors Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Equipo de Instructores Expertos
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprende de especialistas reconocidos en fotobiomodulación avanzada
          </p>
        </div>

        <div class="space-y-8">
          <!-- Joel Valenzuela Cires -->
          <div class="bg-gradient-to-br from-pink-50 to-indigo-50 rounded-2xl p-8 lg:p-12">
            <div class="flex flex-col lg:flex-row items-center gap-8">
              <div class="flex-shrink-0">
                <img 
                  src="/img/instructors/joel-valenzuela.jpeg" 
                  alt="Joel Valenzuela Cires - Instructor"
                  class="w-48 h-48 rounded-2xl object-cover shadow-lg"
                  @error="handleImageError"
                >
              </div>
              <div class="flex-1 text-center lg:text-left">
                <h3 class="text-3xl font-bold text-gray-900 mb-2">Joel Valenzuela Cires</h3>
                <p class="text-pink-600 font-semibold text-xl mb-6">Flgo. Experto Nacional en Fotobiomodulación</p>
                <p class="text-gray-600 leading-relaxed mb-6">
                  Fonoaudiólogo pionero en la implementación de fotobiomodulación transcraneal y sistémica en Chile. 
                  Referente nacional en técnicas avanzadas de estimulación cerebral no invasiva 
                  aplicada a trastornos de la comunicación y deglución.
                </p>
                <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <span class="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">Pionero Nacional</span>
                  <span class="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Técnicas Avanzadas</span>
                  <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Estimulación Cerebral</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-indigo-700 to-purple-700">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Domina las Técnicas Más Avanzadas de Neuroplasticidad
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Únete a este curso intensivo y revoluciona tu práctica con fotobiomodulación transcraneal y sistémica
        </p>
        
        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">9 horas</div>
              <div class="text-white text-opacity-90">curso intensivo</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">tFBM + ILIB</div>
              <div class="text-white text-opacity-90">técnicas combinadas</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Certificado</div>
              <div class="text-white text-opacity-90">de especialización avanzada</div>
            </div>
          </div>
        </div>

<a 
  href="https://pay.hotmart.com/R101423093Q"
  target="_blank"
  rel="noopener noreferrer"
  class="inline-block bg-white text-indigo-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl text-center"
>
  Inscribirse al Curso Intensivo
</a>
        
        <p class="text-white text-opacity-80 text-sm mt-4">
          ⚡ Técnicas de neuroplasticidad de vanguardia
        </p>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
import { ref } from 'vue';

// SEO Optimizado
useSeoMeta({
  title: 'Fotobiomodulación Transcraneal y Sistémica | Curso Intensivo tFBM + ILIB | FONOCAROH',
  description: 'Curso intensivo de 9 horas en fotobiomodulación transcraneal (tFBM) y sistémica (ILIB) para fonoaudiología. Técnicas avanzadas de neuroplasticidad, sistema 10/20 y protocolos clínicos específicos.',
  keywords: 'fotobiomodulación transcraneal, tFBM, ILIB, neuroplasticidad, sistema 10/20, curso avanzado fonoaudiología, láser transcraneal, Joel Valenzuela, estimulación cerebral',
  author: 'FONOCAROH - Joel Valenzuela',
  robots: 'index, follow',

  // Open Graph
  ogTitle: 'Fotobiomodulación Transcraneal y Sistémica | Curso Intensivo | FONOCAROH',
  ogDescription: 'Domina técnicas avanzadas de tFBM e ILIB aplicadas a patologías fonoaudiológicas. 9 horas intensivas con Joel Valenzuela. Certificación incluida.',
  ogImage: '/img/cursos/tfbm/portada-transcraneal.png',
  ogUrl: 'https://fonocaroh.com/courses/curso-fotobiomodulacion-transcraneal',
  ogType: 'website',

  // Twitter
  twitterCard: 'summary_large_image',
  twitterTitle: 'Fotobiomodulación Transcraneal (tFBM + ILIB) | FONOCAROH',
  twitterDescription: 'Curso intensivo de 9 horas. Técnicas avanzadas de neuroplasticidad para fonoaudiología.',
  twitterImage: '/img/cursos/tfbm/portada-transcraneal.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/curso-fotobiomodulacion-transcraneal' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Fotobiomodulación Transcraneal y Sistémica Aplicada a Fonoaudiología",
        "description": "Curso intensivo avanzado de 9 horas en fotobiomodulación transcraneal (tFBM) y sistémica (ILIB). Aprende técnicas de neuroplasticidad, sistema 10/20 y protocolos clínicos específicos para patologías fonoaudiológicas.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": {
          "@type": "Person",
          "name": "Joel Valenzuela Cires",
          "jobTitle": "Fonoaudiólogo Especialista en Fotobiomodulación",
          "description": "Pionero nacional en fotobiomodulación transcraneal y sistémica"
        },
        "courseMode": "Presencial",
        "educationalLevel": "Avanzado",
        "timeRequired": "PT9H",
        "coursePrerequisites": "Mínimo 21 horas de formación previa en fotobiomodulación",
        "teaches": [
          "Fotobiomodulación transcraneal (tFBM)",
          "Fotobiomodulación sistémica (ILIB)",
          "Sistema 10/20",
          "Neuroplasticidad avanzada",
          "Protocolos clínicos por patología",
          "Dosimetría avanzada"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Fonoaudiólogos con experiencia en FBM"
        },
        "inLanguage": "es-CL",
        "availableLanguage": "Español",
        "courseCode": "FBM-TC-2026",
        "image": "https://fonocaroh.com/img/cursos/fotobiomodulacion/transcraneal.png",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "42",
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
          { "@type": "ListItem", "position": 3, "name": "Fotobiomodulación Transcraneal y Sistémica", "item": "https://fonocaroh.com/courses/curso-fotobiomodulacion-transcraneal" }
        ]
      })
    }
  ]
})

// Métodos de la Página
const scrollToProgram = () => {
  document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' });
}

const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' });
}

const handleEnrollment = () => {
  navigateTo('/contacto?curso=fotobiomodulacion-transcraneal');
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Cronograma del Curso
const schedule = ref([
  {
    id: 1,
    time: '09:00-10:00',
    duration: '1 hora',
    title: 'Nivelación Técnica en FBM',
    description: 'Fundamentos científicos sólidos para comprender las bases de la fotobiomodulación.',
    topics: [
      'Fundamentos físicos y biológicos del espectro rojo/NIR',
      'Absorción por citocromo c oxidasa y producción de ATP',
      'Liberación de óxido nítrico (NO) y modulación redox',
      'Seguridad general y contraindicaciones',
      'Contexto histórico y avances recientes'
    ]
  },
  {
    id: 2,
    time: '10:00-11:00',
    duration: '1 hora',
    title: 'Neurofisiología de la tFBM',
    description: 'Comprende los efectos específicos de la fotobiomodulación transcraneal en el sistema nervioso.',
    topics: [
      'Efectos intracraneales: neuroplasticidad y neurogénesis',
      'Modulación inflamatoria cerebral',
      'Regulación neurovascular',
      'Cambios en conectividad funcional',
      'Implicancias para patologías fonoaudiológicas'
    ]
  },
  {
    id: 3,
    time: '11:00-11:45',
    duration: '45 min',
    title: 'Sistema 10/20',
    description: 'Domina la localización anatómica precisa para aplicaciones transcraneas efectivas.',
    topics: [
      'Descripción del sistema y puntos de referencia',
      'Localización anatómica precisa',
      'Relevancia en la aplicación de tPBM',
      'Adaptación según grosor craneal y profundidad'
    ]
  },
  {
    id: 4,
    time: '11:45-12:00',
    duration: '15 min',
    title: 'Pausa',
    isBreak: true
  },
  {
    id: 5,
    time: '12:00-13:00',
    duration: '1 hora',
    title: 'Factores Anatómicos y Dosimetría',
    description: 'Aprende a ajustar parámetros según las características anatómicas individuales.',
    topics: [
      'Capas a atravesar: piel, tejido conectivo, músculo epicraneal',
      'Hueso craneal, duramadre y LCR',
      'Variaciones de grosor y densidad ósea regional',
      'Ajuste de parámetros para homogeneidad según biofotónica'
    ]
  },
  {
    id: 6,
    time: '14:00-15:45',
    duration: '1h 45min',
    title: 'Alteraciones Fonoaudiológicas y Protocolos Clínicos',
    description: 'Protocolos específicos para cada patología fonoaudiológica con parámetros detallados.',
    topics: [
      'Lenguaje: afasias, dislexia, trastornos neurológicos',
      'Habla: disartria, apraxia del habla',
      'Voz: disfonías neurológicas',
      'Audición: tinnitus, hipoacusia súbita',
      'Deglución: disfagia neurogénica',
      'Cognición: TDAH, Alzheimer, deterioro cognitivo leve',
      'Protocolos con parámetros, frecuencia y duración específicos'
    ]
  },
  {
    id: 7,
    time: '15:45-16:00',
    duration: '15 min',
    title: 'Pausa',
    isBreak: true
  },
  {
    id: 8,
    time: '16:00-17:30',
    duration: '1h 30min',
    title: 'Fotobiomodulación Sistémica (ILIB)',
    description: 'Técnicas sistémicas para efectos neuroprotectores y modulación general.',
    topics: [
      'Fundamentos fisiológicos y bioquímicos',
      'Mejora de microcirculación',
      'Modulación inflamatoria sistémica',
      'Efectos neuroprotectores indirectos',
      'Regulación del estrés oxidativo',
      'Protocolos ILIB y consideraciones de seguridad'
    ]
  },
  {
    id: 9,
    time: '17:30-18:00',
    duration: '30 min',
    title: 'Cierre y Conclusiones',
    description: 'Integración de conocimientos y proyección a la práctica clínica.',
    topics: [
      'Resumen de conceptos clave',
      'Resolución de dudas',
      'Bibliografía recomendada',
      'Proyección a la práctica clínica'
    ]
  }
]);

// Aplicaciones Clínicas
const clinicalApplications = ref([
  {
    id: 1,
    icon: '🗣️',
    area: 'Lenguaje',
    conditions: ['Afasias', 'Dislexia', 'Trastornos neurológicos del lenguaje']
  },
  {
    id: 2,
    icon: '🎵',
    area: 'Habla',
    conditions: ['Disartria', 'Apraxia del habla', 'Trastornos motores del habla']
  },
  {
    id: 3,
    icon: '🎤',
    area: 'Voz',
    conditions: ['Disfonías neurológicas', 'Parálisis de cuerdas vocales']
  },
  {
    id: 4,
    icon: '👂',
    area: 'Audición',
    conditions: ['Tinnitus', 'Trastornos auditivos centrales']
  },
  {
    id: 5,
    icon: '🍽️',
    area: 'Deglución',
    conditions: ['Disfagia neurogénica', 'Trastornos deglutorios centrales']
  },
  {
    id: 6,
    icon: '🧠',
    area: 'Cognición',
    conditions: ['TDAH', 'Alzheimer', 'Deterioro cognitivo leve', 'Demencias']
  }
]);
</script>