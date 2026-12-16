<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-emerald-700 via-teal-600 to-cyan-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-emerald-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-teal-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-cyan-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-emerald-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <NuxtLink to="/formacion" class="hover:text-white transition-colors font-medium">Formación</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-white font-semibold">Pasantía en Fonoaudiología del Adulto</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">👩‍⚕️</span>
              Formación Práctica Integral
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Pasantía en 
              <span class="bg-gradient-to-r from-emerald-200 to-cyan-300 bg-clip-text text-transparent font-black">
                Fonoaudiología
              </span>
              <span class="block sm:inline">
                <span class="bg-gradient-to-r from-teal-200 to-emerald-300 bg-clip-text text-transparent font-black">
                  del Adulto
                </span>
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Experiencia práctica supervisada en el ámbito clínico real
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-emerald-400 drop-shadow-lg">120h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-emerald-400 drop-shadow-lg">Práctico</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Modalidad</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-emerald-400 drop-shadow-lg">Presencial</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Formato</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button
                @click="scrollToEnrollment"
                class="bg-white text-emerald-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Postular Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-emerald-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>

            <div class="flex items-center gap-2 mt-5 px-4 sm:px-0">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span class="text-white text-opacity-90 text-sm font-medium">Postulaciones abiertas — cupos por rotación clínica</span>
            </div>
          </div>

         <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white border-opacity-30">
              <img
                src="/img/cursos/pasantia/portada-pasantia.png"
                alt="Pasantía en Fonoaudiología del Adulto - Formación Práctica Integral"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Course Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Formación Práctica en Ambiente Clínico Real
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desarrolla competencias clínicas especializadas en fonoaudiología del adulto 
            a través de una experiencia práctica supervisada en centros de atención real.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
            <div class="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Supervisión Experta</h3>
            <p class="text-gray-600">Cada evaluación y cada sesión es revisada en el momento por un fonoaudiólogo supervisor, no semanas después en un informe</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl">
            <div class="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Casos Reales</h3>
            <p class="text-gray-600">Pacientes reales en contexto hospitalario, no simulaciones ni role-playing entre compañeros</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-cyan-50 to-emerald-50 rounded-2xl">
            <div class="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Certificación</h3>
            <p class="text-gray-600">Certificado de competencias clínicas que respalda horas reales de práctica supervisada, no solo asistencia</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ¿Qué Incluye la Pasantía? Section -->
<section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-6">
    <!-- Header -->
    <div class="text-center mb-16">
      <div class="inline-flex items-center gap-3 mb-6">
        <div class="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900">¿Qué Incluye la Pasantía?</h2>
      </div>
      <p class="text-xl text-gray-600 max-w-3xl mx-auto">
        Programa integral de formación práctica y teórica
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <!-- Contenido Académico -->
      <div class="space-y-8">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <span class="text-2xl">📚</span>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Contenido Académico</h3>
            
            <div class="space-y-6">
              <div>
                <h4 class="font-semibold text-gray-900 mb-3 text-lg">Áreas de Evaluación y Terapia:</h4>
                <ul class="space-y-2">
                  <li class="flex items-center gap-3">
                    <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span class="text-gray-700">Cognición</span>
                  </li>
                  <li class="flex items-center gap-3">
                    <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span class="text-gray-700">Comunicación</span>
                  </li>
                  <li class="flex items-center gap-3">
                    <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span class="text-gray-700">Deglución</span>
                  </li>
                  <li class="flex items-center gap-3">
                    <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span class="text-gray-700">Fonación</span>
                  </li>
                  <li class="flex items-center gap-3">
                    <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span class="text-gray-700">Motricidad Orofacial</span>
                  </li>
                </ul>
              </div>

              <div class="grid grid-cols-1 gap-4">
                <div class="flex items-center gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                  <svg class="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  <span class="font-medium text-gray-900">Práctica clínica supervisada con pacientes reales, día a día en centro hospitalario</span>
                </div>

                <div class="flex items-center gap-3 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
                  <svg class="w-5 h-5 text-teal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  <span class="font-medium text-gray-900">Integración con equipo interdisciplinario: neurología, kinesiología, terapia ocupacional</span>
                </div>

                <div class="flex items-center gap-3 p-4 bg-gradient-to-r from-cyan-50 to-emerald-50 rounded-xl border border-cyan-100">
                  <svg class="w-5 h-5 text-cyan-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                  <span class="font-medium text-gray-900">Módulos teóricos complementarios en formato online, para reforzar sin sumar días fuera del centro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modalidad -->
      <div class="space-y-8">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <span class="text-2xl">👩‍⚕️</span>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Modalidad</h3>
            
            <div class="space-y-6">
              <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
                <div class="flex items-center gap-3 mb-3">
                  <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <h4 class="font-bold text-gray-900">Duración</h4>
                </div>
                <p class="text-gray-700">4 semanas (1 mes)</p>
              </div>

              <div class="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100">
                <div class="flex items-center gap-3 mb-3">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <h4 class="font-bold text-gray-900">Formato</h4>
                </div>
                <p class="text-gray-700">Principalmente presencial, con módulos teóricos online de apoyo</p>
              </div>

              <div class="bg-gradient-to-br from-cyan-50 to-emerald-50 rounded-2xl p-6 border border-cyan-100">
                <div class="flex items-center gap-3 mb-3">
                  <svg class="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <h4 class="font-bold text-gray-900">Ubicación</h4>
                </div>
                <p class="text-gray-700">Concepción, Chile</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Total Hours Banner -->
    <div class="mt-16 text-center">
      <div class="inline-block bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-4 px-12 rounded-2xl shadow-lg">
        <span class="text-xl">120 horas de formación práctica y clínica integral</span>
      </div>
    </div>
  </div>
</section>

    <!-- Course Modules -->
    <section id="program" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Rotaciones y Contenidos de la Pasantía
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} rotaciones clínicas y bloques de formación especializada
          </p>
        </div>

        <div class="space-y-8">
          <div
            v-for="module in modules"
            :key="module.id"
            class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
          >
            <div class="p-8">
              <div class="flex flex-col md:flex-row items-start gap-6">

                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span class="text-white font-bold">{{ module.id }}</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900">{{ `${module.id}: ${module.title}` }}</h3>
                  </div>

                  <p class="text-gray-600 mb-6 leading-relaxed">
                    {{ module.description }}
                  </p>

                  <ul class="space-y-3">
                    <li v-for="(topic, index) in module.topics" :key="index" class="flex items-start gap-3">
                      <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-gray-700">{{ topic }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Requirements Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-8">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Requisitos de Admisión
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            No necesitas tenerlos listos para postular — te guiamos en el proceso durante la entrevista de admisión.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8">
            <h3 class="text-xl font-bold text-gray-900 mb-6">Requisitos Académicos</h3>
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Título profesional en Fonoaudiología</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Certificado de título universitario</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Currículum vitae actualizado</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Carta de motivación personal</span>
              </li>
            </ul>
          </div>

          <div class="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8">
            <h3 class="text-xl font-bold text-gray-900 mb-6">Requisitos Administrativos</h3>
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Seguro de responsabilidad civil vigente</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Certificado de antecedentes penales</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Examen de salud compatible</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700">Disponibilidad horaria completa</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Instructor Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Equipo Supervisor
          </h2>
        </div>

        <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Supervisora"
                class="w-48 h-80 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-emerald-600 font-semibold text-xl mb-6">Supervisora Clínica Principal</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga con amplia experiencia en supervisión clínica y formación de profesionales. 
                Especialista en fonoaudiología del adulto con más de 13 años de experiencia en centros hospitalarios 
                y de rehabilitación de alta complejidad.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">Supervisión Clínica</span>
                <span class="px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">Formación Profesional</span>
                <span class="px-4 py-2 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium">Experiencia Hospitalaria</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Preguntas Frecuentes
          </h2>
        </div>

        <div class="space-y-6">
          <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h3 class="text-lg font-bold text-gray-900 mb-2">¿Cuál es el valor de la pasantía?</h3>
            <p class="text-gray-600 leading-relaxed">El valor se conversa directamente durante el proceso de admisión, porque puede variar según cupos y disponibilidad de la rotación. Escríbenos por WhatsApp y te lo detallamos sin compromiso.</p>
          </div>

          <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h3 class="text-lg font-bold text-gray-900 mb-2">¿Cómo es el proceso de postulación?</h3>
            <p class="text-gray-600 leading-relaxed">Nos escribes por WhatsApp, revisamos tu perfil y disponibilidad, y coordinamos una breve entrevista de admisión. Si hay cupo para tu rotación, te guiamos paso a paso para reunir los documentos requeridos.</p>
          </div>

          <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h3 class="text-lg font-bold text-gray-900 mb-2">¿Necesito vivir en Concepción?</h3>
            <p class="text-gray-600 leading-relaxed">La pasantía es principalmente presencial en centros clínicos de Concepción, así que necesitas poder asistir en persona durante el período de práctica. Si vienes de otra ciudad, cuéntanos por WhatsApp y vemos juntos la logística.</p>
          </div>

          <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h3 class="text-lg font-bold text-gray-900 mb-2">¿El certificado tiene valor para mi especialización?</h3>
            <p class="text-gray-600 leading-relaxed">El certificado acredita horas reales de práctica clínica supervisada, no solo asistencia a clases — es evidencia concreta de experiencia hospitalaria para tu currículum y procesos de especialización.</p>
          </div>

          <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h3 class="text-lg font-bold text-gray-900 mb-2">¿Hay cupos limitados?</h3>
            <p class="text-gray-600 leading-relaxed">Sí — al ser supervisión clínica uno a uno en un centro hospitalario real, los cupos por rotación son acotados. Escríbenos para confirmar disponibilidad actual antes de reunir tus documentos.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <div class="inline-flex items-center gap-2 bg-white bg-opacity-15 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white border-opacity-25">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <span class="text-white font-semibold text-sm">Postulaciones abiertas</span>
        </div>

        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Inicia tu Experiencia Clínica Profesional
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          120 horas de práctica supervisada, casos reales y certificación de competencias clínicas.
          Cupos limitados por rotación — postula por WhatsApp y coordinamos tu entrevista de admisión.
        </p>

        <button
          @click="contactToApply"
          class="bg-white text-emerald-700 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl inline-flex items-center gap-3"
        >
          Postular por WhatsApp
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12.001 2c-5.514 0-9.983 4.469-9.983 9.983 0 1.76.463 3.483 1.343 5l-1.425 5.204 5.33-1.398a9.947 9.947 0 004.735 1.206h.004c5.513 0 9.982-4.469 9.982-9.983 0-2.666-1.037-5.171-2.922-7.055A9.928 9.928 0 0012.001 2zm5.874 15.858a8.267 8.267 0 01-4.874 1.512h-.004a8.288 8.288 0 01-4.216-1.157l-.302-.18-3.164.83.845-3.084-.197-.317a8.257 8.257 0 01-1.269-4.42c0-4.582 3.729-8.31 8.315-8.31a8.26 8.26 0 015.877 2.44 8.253 8.253 0 012.437 5.874c0 4.582-3.729 8.312-8.448 8.312z"/>
          </svg>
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
  title: 'Pasantía Clínica en Fonoaudiología del Adulto | 120h Prácticas | Concepción | FONOCAROH',
  description: 'Pasantía clínica presencial en fonoaudiología del adulto: 120 horas de práctica supervisada en centro hospitalario. Evaluación y tratamiento de cognición, comunicación, deglución, fonación y motricidad orofacial. Certificación de competencias clínicas. Concepción, Chile.',
  keywords: 'pasantía fonoaudiología, práctica clínica fonoaudiología, pasantía adulto, formación práctica, supervisión clínica, fonoaudiología hospitalaria, evaluación deglución práctica, disfagia práctica, cognición, comunicación adulto, Concepción Chile',
  author: 'Carolina Henríquez - FONOCAROH',
  robots: 'index, follow',
  ogTitle: 'Pasantía Clínica en Fonoaudiología del Adulto | 120h Supervisadas | FONOCAROH',
  ogDescription: 'Formación práctica intensiva: 120h en centro hospitalario con supervisión experta. Cognición, comunicación, deglución, voz y motricidad orofacial. Concepción, Chile.',
  ogImage: '/img/cursos/pasantia/portada-pasantia.png',
  ogUrl: 'https://fonocaroh.com/courses/pasantia-fonoaudiologia-adulto',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Pasantía Clínica Fonoaudiología Adulto - 120h Supervisadas',
  twitterDescription: 'Experiencia práctica en ambiente hospitalario real. Evaluación y tratamiento integral del adulto.',
  twitterImage: '/img/cursos/pasantia/portada-pasantia.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/pasantia-fonoaudiologia-adulto' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Pasantía Clínica en Fonoaudiología del Adulto",
        "description": "Programa de formación práctica supervisada en fonoaudiología del adulto. 120 horas de experiencia clínica en ambiente hospitalario real con evaluación y tratamiento de cognición, comunicación, deglución, fonación y motricidad orofacial.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://fonocaroh.com/img/logo.png"
          }
        },
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Supervisora Clínica Principal",
          "description": "Más de 13 años de experiencia en supervisión clínica y formación profesional"
        },
        "courseMode": "blended",
        "educationalLevel": "Advanced",
        "timeRequired": "PT120H",
        "inLanguage": "es",
        "location": {
          "@type": "Place",
          "name": "Concepción, Chile",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Concepción",
            "addressCountry": "CL"
          }
        },
        "teaches": [
          "Evaluación clínica de cognición",
          "Evaluación y terapia de comunicación",
          "Evaluación clínica e instrumental de deglución",
          "Evaluación y tratamiento de fonación",
          "Motricidad orofacial",
          "Práctica clínica supervisada (65 horas)",
          "Integración interdisciplinaria (30 horas)",
          "Clases online especializadas (30 horas)"
        ],
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "blended",
          "courseWorkload": "PT120H",
          "courseSchedule": {
            "@type": "Schedule",
            "duration": "P4W",
            "repeatFrequency": "P1M"
          }
        },
        "educationalCredentialAwarded": {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certificate",
          "name": "Certificado de Competencias Clínicas en Fonoaudiología del Adulto"
        },
        "image": "https://fonocaroh.com/img/cursos/pasantia/portada-pasantia.png"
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
          { "@type": "ListItem", "position": 3, "name": "Pasantía Clínica en Fonoaudiología del Adulto", "item": "https://fonocaroh.com/courses/pasantia-fonoaudiologia-adulto" }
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

const contactToApply = () => {
  window.open('https://wa.link/nrj6yg', '_blank');
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Datos del Curso
const modules = ref([
  {
    id: 1,
    title: 'Disfagia y sondas',
    description: 'Manejo seguro de vías de alimentación alternativas en pacientes con disfagia.',
    topics: [
      'Manejo de sondas nasogástricas y de gastrostomía',
      'Screening y valoración clínica de disfagia',
      'Protocolos de alimentación segura según nivel de riesgo'
    ]
  },
  {
    id: 2,
    title: 'Evaluación de la Deglución',
    description: 'Evaluación clínica e instrumental completa de los trastornos de deglución.',
    topics: [
      'Evaluación clínica de la deglución (bedside)',
      'Introducción a métodos instrumentales de evaluación',
      'Clasificación de consistencias según escala IDDSI'
    ]
  },
  {
    id: 3,
    title: 'Rehabilitación de la Deglución',
    description: 'Estrategias terapéuticas y ejercicios de rehabilitación orofaríngea.',
    topics: [
      'Ejercicios de rehabilitación orofaríngea',
      'Maniobras compensatorias y terapéuticas',
      'Seguimiento y ajuste del plan terapéutico'
    ]
  },
  {
    id: 4,
    title: 'Fotobiomodulación Aplicada',
    description: 'Aplicación clínica de terapia láser de baja intensidad en fonoaudiología.',
    topics: [
      'Fundamentos de terapia láser de baja intensidad',
      'Protocolos de aplicación en disfagia y voz',
      'Criterios de dosificación clínica'
    ]
  },
  {
    id: 5,
    title: 'Masterclass de Fotobiomodulación',
    description: 'Sesión concentrada de actualización en protocolos y evidencia reciente.',
    topics: [
      'Casos clínicos aplicados',
      'Actualización en evidencia científica reciente'
    ]
  },
  {
    id: 6,
    title: 'Material Complementario e Insumos',
    description: 'Todo lo necesario para tu práctica profesional durante la pasantía.',
    topics: [
      'Plantillas de evaluación y registro clínico',
      'Guías de referencia rápida para consulta en terreno'
    ]
  },
]);
</script>

