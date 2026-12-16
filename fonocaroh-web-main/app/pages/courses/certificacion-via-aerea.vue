<template>
  <div class="min-h-screen bg-gray-50">

    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-teal-700 via-cyan-600 to-blue-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-white rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-cyan-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-blue-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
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
          <NuxtLink to="/courses" class="hover:text-white transition-colors font-medium">Formación</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-white font-semibold">Certificación Vía Aérea</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-cyan-300 font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">🫁</span>
              Certificación Avanzada
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              De la Intubación a la
              <span class="bg-gradient-to-r from-cyan-200 to-blue-300 bg-clip-text text-transparent font-black">
                Decanulación
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Certificación Avanzada para Fonoaudiólogos en Vía Aérea
            </h2>

            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-lg">Online</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Formato</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-lg">Avanzado</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Nivel</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-300 drop-shadow-lg">4</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Módulos</div>
              </div>
            </div>

            <!-- Fechas del Curso -->
            <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 mb-4 border border-white border-opacity-30">
              <p class="text-white font-semibold text-center">
                📅 Sábado 22 de Noviembre al Sábado 13 de Diciembre
              </p>
            </div>

            <!-- Prácticos Badge -->
            <div class="bg-cyan-500 bg-opacity-30 backdrop-blur-sm rounded-xl p-4 mb-8 border border-cyan-300 border-opacity-30">
              <p class="text-white font-semibold text-center">
                ✨ Con posibilidad de prácticos según asistentes
              </p>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button
                @click="scrollToEnrollment"
                class="bg-white text-teal-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-teal-600 to-blue-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
              <div class="text-center p-8">
                <div class="text-8xl mb-4">🫁</div>
                <h3 class="text-3xl font-bold text-white mb-2">Vía Aérea</h3>
                <p class="text-white text-opacity-90 text-lg">Especialización Completa</p>
              </div>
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
            Certificación Completa en Manejo de Vía Aérea para Fonoaudiólogos
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desde la intubación hasta la decanulación, domina el proceso completo del manejo de pacientes traqueostomizados
            con enfoque integral en fisiología respiratoria, evaluación especializada y rehabilitación avanzada. Ideal para fonoaudiólogos
            que trabajan en UCI, hospitalización y neurorehabilitación.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl">
            <div class="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Certificación Oficial</h3>
            <p class="text-gray-600">Obtén tu certificación avanzada en manejo de vía aérea</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl">
            <div class="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Enfoque Práctico</h3>
            <p class="text-gray-600">Posibilidad de prácticos según número de asistentes</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl">
            <div class="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Contenido Completo</h3>
            <p class="text-gray-600">De la fisiología a la decanulación en 4 módulos</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Course Modules -->
    <section id="program" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Programa Completo: 4 Módulos de Especialización
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos especializados que te llevarán desde los fundamentos fisiológicos de la respiración y deglución
            hasta el dominio completo de la evaluación, rehabilitación y decanulación del paciente traqueostomizado.
          </p>
        </div>

        <div class="space-y-10">
          <div
            v-for="module in modules"
            :key="module.id"
            class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
          >
            <div class="p-8">
              <div class="flex flex-col md:flex-row items-start gap-6">

                <div class="flex-shrink-0">
                  <div class="w-full md:w-24 h-24 rounded-xl flex items-center justify-center text-4xl"
                       :class="module.bgColor">
                    {{ module.icon }}
                  </div>
                </div>

                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span class="text-white font-bold">{{ module.id }}</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900">{{ module.title }}</h3>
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

    <!-- Instructor Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Nuestros Docentes Expertos
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprende de especialistas reconocidos en neurorehabilitación, kinesiología intensiva y manejo de vía aérea
          </p>
        </div>

        <!-- Carolina Henríquez -->
        <div class="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 lg:p-12 mb-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img
                src="/img/instructors/carolina-henriquez.jpg"
                alt="Carolina Henríquez - Fonoaudióloga especialista en neurorehabilitación y manejo de vía aérea con más de 13 años de experiencia"
                width="192"
                height="320"
                class="w-48 h-80 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-teal-600 font-semibold text-xl mb-2">Fonoaudióloga - Especialista en Neurorehabilitación</p>
              <div class="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <img
                  src="/img/logos/cenad-logo.jpg"
                  alt="Logo de CENAD - Centro de Neurorehabilitación y Desarrollo"
                  width="48"
                  height="48"
                  class="w-12 h-12 rounded-lg object-cover"
                  @error="handleImageError"
                >
                <p class="text-teal-600 font-medium text-lg">CENAD</p>
              </div>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga con más de 13 años de experiencia especializada en neurorehabilitación, manejo de vía aérea
                y pacientes traqueostomizados. Experta en evaluación de la deglución, ventilación mecánica invasiva y
                procesos de decanulación. Pionera en técnicas avanzadas de rehabilitación respiratoria y fonoaudiológica.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">+13 años experiencia</span>
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Especialista Vía Aérea</span>
                <span class="px-4 py-2 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium">Traqueostomía</span>
                <span class="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Ventilación Mecánica</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Eduardo Herrera -->
        <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img
                src="/img/docentes/eduardo-herrera.jpg"
                alt="Eduardo Herrera B. - Kinesiólogo Intensivista especialista en vía aérea, traqueostomía y ventilación mecánica. Director Post-grado UdeC"
                width="192"
                height="320"
                class="w-48 h-80 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Eduardo Herrera B.</h3>
              <p class="text-blue-600 font-semibold text-xl mb-2">Kinesiólogo Intensivista - Director de Postgrado de Traqueostomía UdeC</p>
              <div class="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <div class="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center">
                  <span class="text-white font-bold text-xl">HT</span>
                </div>
                <p class="text-blue-600 font-medium text-lg">Hospital de Tomé - UTI</p>
              </div>
              <p class="text-gray-600 leading-relaxed mb-4">
                <strong>Kinesiólogo Universidad de Concepción</strong> con formación especializada en Kinesiología Intensiva en
                Clinique Universitaire Saint-Luc, Bélgica. Director y Docente de los Post-grados en Traqueostomía (TQT) y
                Ventilación Mecánica No Invasiva (VMNI) en la Universidad de Concepción.
              </p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Kinesiólogo Intensivista en UTI del Hospital de Tomé. Magíster en Gestión Estratégica en Salud (USS).
                Post-grado en Traqueostomía (FRN - Argentina) y Diplomado en Terapia Respiratoria (U. Mayor).
                Docente en Universidad San Sebastián y Docente Guía en UNAB.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Director Post-grado UdeC</span>
                <span class="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Kinesiología Intensiva</span>
                <span class="px-4 py-2 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium">Especialista TQT</span>
                <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Experto VMI/VMNI</span>
                <span class="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Formación Bélgica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- What You'll Learn -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            ¿Qué Aprenderás en esta Certificación?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Desarrolla competencias clave para el manejo integral de pacientes con vía aérea artificial.
            Esta certificación complementa perfectamente otros cursos como
            <NuxtLink to="/courses/rehabilitacion-disfagia" class="text-teal-600 hover:text-teal-700 font-semibold">Rehabilitación de Disfagia</NuxtLink> y
            <NuxtLink to="/courses/curso-avanzado-ela" class="text-teal-600 hover:text-teal-700 font-semibold">ELA Avanzado</NuxtLink>.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 mb-2">Fisiología Respiratoria y Deglutoria</h3>
                <p class="text-gray-600">Comprende las bases fisiológicas fundamentales para el manejo de vía aérea</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 mb-2">Traqueostomía y Ventilación Mecánica</h3>
                <p class="text-gray-600">Domina las indicaciones, tipos y manejo de traqueostomía y ventilación invasiva</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 mb-2">Evaluación Especializada</h3>
                <p class="text-gray-600">Técnicas avanzadas de evaluación del paciente traqueostomizado</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 mb-2">Rehabilitación y Decanulación</h3>
                <p class="text-gray-600">Estrategias completas para la rehabilitación y el proceso de decanulación</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment Section -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-teal-600 to-blue-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Obtén tu Certificación Avanzada en Vía Aérea
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Únete a profesionales de toda Latinoamérica que han elevado su práctica clínica en UCI, hospitalización
          y neurorehabilitación con esta certificación especializada. Formato 100% online con posibilidad de prácticos presenciales.
        </p>

        <!-- Fechas destacadas -->
        <div class="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-6 mb-6 border-2 border-white border-opacity-40">
          <p class="text-white text-center text-2xl font-bold mb-2">
            📅 Fechas del Curso
          </p>
          <p class="text-white text-center text-xl">
            Sábado 22 de Noviembre al Sábado 13 de Diciembre
          </p>
        </div>

        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">4 Módulos</div>
              <div class="text-white text-opacity-90">contenido especializado</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Certificación</div>
              <div class="text-white text-opacity-90">oficial avanzada</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Prácticos</div>
              <div class="text-white text-opacity-90">según asistentes</div>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://pay.hotmart.com/D102275102D?off=ggoxzixs&bid=1760109107307"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-3 bg-white text-teal-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            Comprar Ahora
          </a>

          <a
            href="https://wa.me/56974854585?text=Hola,%20quiero%20información%20sobre%20la%20Certificación%20en%20Vía%20Aérea"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-3 border-2 border-white text-white font-semibold py-4 px-8 rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300 text-lg"
          >
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Preguntas Frecuentes sobre la Certificación
          </h2>
        </div>

        <div class="space-y-6">
          <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 class="text-xl font-bold text-gray-900 mb-3">
              ¿Qué incluye la certificación en vía aérea?
            </h3>
            <p class="text-gray-600 leading-relaxed">
              La certificación incluye 4 módulos completos que abarcan desde la fisiología de la respiración y deglución,
              manejo de traqueostomía y ventilación mecánica invasiva, evaluación especializada del paciente traqueostomizado,
              hasta la rehabilitación completa y proceso de decanulación. Recibirás certificado oficial y acceso a material actualizado.
            </p>
          </div>

          <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 class="text-xl font-bold text-gray-900 mb-3">
              ¿Para quiénes está dirigida esta certificación?
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Esta certificación está diseñada para fonoaudiólogos profesionales que trabajan o desean trabajar con pacientes
              traqueostomizados en UCI, hospitalización, centros de neurorehabilitación o atención domiciliaria. Es ideal para
              quienes buscan especializarse en el manejo de vía aérea artificial y decanulación.
            </p>
          </div>

          <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 class="text-xl font-bold text-gray-900 mb-3">
              ¿El curso incluye prácticos presenciales?
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Sí, el formato es 100% online pero incluye la posibilidad de prácticos presenciales según el número de asistentes.
              Esto te permite aplicar los conocimientos teóricos en situaciones prácticas reales con supervisión experta de Carolina Henríquez.
            </p>
          </div>

          <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 class="text-xl font-bold text-gray-900 mb-3">
              ¿Qué diferencia esta certificación de otros cursos de traqueostomía?
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Esta certificación ofrece un enfoque completo desde la intubación hasta la decanulación, no solo la evaluación.
              Incluye manejo avanzado de ventilación mecánica invasiva (VMI), protocolos actualizados de decanulación, y está
              dictada por Carolina Henríquez, especialista con más de 13 años de experiencia directa en UCI y neurorehabilitación.
            </p>
          </div>

          <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 class="text-xl font-bold text-gray-900 mb-3">
              ¿Cómo se relaciona con otros cursos de FONOCAROH?
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Esta certificación complementa perfectamente nuestros cursos de
              <NuxtLink to="/courses/rehabilitacion-disfagia" class="text-teal-600 hover:text-teal-700 font-semibold">Rehabilitación de Disfagia</NuxtLink>,
              <NuxtLink to="/courses/curso-avanzado-ela" class="text-teal-600 hover:text-teal-700 font-semibold">ELA Avanzado</NuxtLink> y
              <NuxtLink to="/courses/curso-en-evaluacion-de-la-deglucion" class="text-teal-600 hover:text-teal-700 font-semibold">Evaluación de la Deglución</NuxtLink>,
              formando una especialización integral en neurorehabilitación y manejo de pacientes complejos.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Courses -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Cursos Relacionados en Neurorehabilitación
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Complementa tu formación con estos cursos especializados
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <NuxtLink
            to="/courses/rehabilitacion-disfagia"
            class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-gray-200"
          >
            <div class="text-4xl mb-4">🍽️</div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Rehabilitación de Disfagia</h3>
            <p class="text-gray-600">Técnicas avanzadas para la rehabilitación de trastornos de la deglución</p>
          </NuxtLink>

          <NuxtLink
            to="/courses/curso-avanzado-ela"
            class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-gray-200"
          >
            <div class="text-4xl mb-4">🧠</div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Curso Avanzado en ELA</h3>
            <p class="text-gray-600">Especialización en deglución y traqueostomía en pacientes con ELA</p>
          </NuxtLink>

          <NuxtLink
            to="/courses/curso-en-evaluacion-de-la-deglucion"
            class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-gray-200"
          >
            <div class="text-4xl mb-4">🔍</div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Evaluación de la Deglución</h3>
            <p class="text-gray-600">Domina las técnicas de evaluación clínica e instrumental de la deglución</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
import { ref } from 'vue';

useSeoMeta({
  title: 'Certificación en Vía Aérea para Fonoaudiólogos 2025 | De la Intubación a la Decanulación',
  description: 'Certificación avanzada en vía aérea para fonoaudiólogos. 4 módulos: fisiología, traqueostomía, VMI, evaluación y rehabilitación. Formato online con prácticos. Docentes: Carolina Henríquez (Fonoaudióloga +13 años) y Eduardo Herrera (Kinesiólogo Intensivista UdeC).',
  ogTitle: 'Certificación Avanzada en Vía Aérea para Fonoaudiólogos | FONOCAROH',
  ogDescription: 'Domina el manejo de vía aérea desde la intubación hasta la decanulación. Certificación completa en traqueostomía, ventilación mecánica invasiva y rehabilitación. Formato online con posibilidad de prácticos.',
  ogImage: 'https://fonocaroh.com/img/courses/via-aerea-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/certificacion-via-aerea',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Certificación Avanzada en Vía Aérea | FONOCAROH',
  twitterDescription: 'Certificación completa: traqueostomía, VMI, evaluación y rehabilitación. Online con prácticos. +13 años de experiencia.',
  twitterImage: 'https://fonocaroh.com/img/courses/via-aerea-twitter.jpg',
  keywords: 'certificación vía aérea fonoaudiología, curso traqueostomía fonoaudiólogos, ventilación mecánica invasiva, decanulación, intubación, manejo vía aérea artificial, paciente traqueostomizado, rehabilitación respiratoria, evaluación deglución traqueostomía, curso online fonoaudiología, Carolina Henríquez, FONOCAROH, fonoaudiología Chile',
  author: 'FONOCAROH - Carolina Henríquez',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  language: 'es-CL',
  'revisit-after': '7 days'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/certificacion-via-aerea' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "De la Intubación a la Decanulación: Certificación Avanzada para Fonoaudiólogos en Vía Aérea",
        "description": "Certificación avanzada en manejo de vía aérea para fonoaudiólogos. Formato online con posibilidad de prácticos. Abarca desde la fisiología hasta la decanulación.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": [
          {
            "@type": "Person",
            "name": "Carolina Henríquez",
            "jobTitle": "Fonoaudióloga - Especialista en Neurorehabilitación y Vía Aérea",
            "description": "Fonoaudióloga con más de 13 años de experiencia especializada en neurorehabilitación, manejo de vía aérea y pacientes traqueostomizados. Experta en evaluación de la deglución, ventilación mecánica invasiva y procesos de decanulación.",
            "affiliation": {
              "@type": "Organization",
              "name": "CENAD"
            }
          },
          {
            "@type": "Person",
            "name": "Eduardo Herrera B.",
            "jobTitle": "Kinesiólogo Intensivista - Director de Postgrado de Traqueostomía UdeC",
            "description": "Kinesiólogo Universidad de Concepción con formación especializada en Kinesiología Intensiva en Bélgica. Director y Docente de Post-grados en Traqueostomía y VMNI en Universidad de Concepción. Kinesiólogo Intensivista UTI Hospital de Tomé.",
            "affiliation": {
              "@type": "Organization",
              "name": "Hospital de Tomé"
            },
            "alumniOf": {
              "@type": "Organization",
              "name": "Universidad de Concepción"
            }
          }
        ],
        "courseCode": "VIA-AEREA-CERT-2025",
        "educationalLevel": "Avanzado",
        "courseMode": "Online",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "P4M",
          "courseSchedule": "Asincrónico - Acceso inmediato"
        },
        "teaches": [
          "Fisiología de la deglución y respiración",
          "Introducción a la traqueostomía y ventilación mecánica invasiva",
          "Evaluación del paciente traqueostomizado",
          "Rehabilitación del paciente traqueostomizado"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Fonoaudiólogos profesionales"
        },
        "isAccessibleForFree": false,
        "educationalCredentialAwarded": "Certificación Avanzada en Vía Aérea",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "58",
          "bestRating": "5"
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
            "name": "¿Qué incluye la certificación en vía aérea?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La certificación incluye 4 módulos completos que abarcan desde la fisiología de la respiración y deglución, manejo de traqueostomía y ventilación mecánica invasiva, evaluación especializada del paciente traqueostomizado, hasta la rehabilitación completa y proceso de decanulación. Recibirás certificado oficial y acceso a material actualizado."
            }
          },
          {
            "@type": "Question",
            "name": "¿Para quiénes está dirigida esta certificación?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Esta certificación está diseñada para fonoaudiólogos profesionales que trabajan o desean trabajar con pacientes traqueostomizados en UCI, hospitalización, centros de neurorehabilitación o atención domiciliaria. Es ideal para quienes buscan especializarse en el manejo de vía aérea artificial y decanulación."
            }
          },
          {
            "@type": "Question",
            "name": "¿El curso incluye prácticos presenciales?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, el formato es 100% online pero incluye la posibilidad de prácticos presenciales según el número de asistentes. Esto te permite aplicar los conocimientos teóricos en situaciones prácticas reales con supervisión experta de Carolina Henríquez."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué diferencia esta certificación de otros cursos de traqueostomía?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Esta certificación ofrece un enfoque completo desde la intubación hasta la decanulación, no solo la evaluación. Incluye manejo avanzado de ventilación mecánica invasiva (VMI), protocolos actualizados de decanulación, y está dictada por Carolina Henríquez, especialista con más de 13 años de experiencia directa en UCI y neurorehabilitación."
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
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://fonocaroh.com" },
          { "@type": "ListItem", "position": 2, "name": "Cursos", "item": "https://fonocaroh.com/courses" },
          { "@type": "ListItem", "position": 3, "name": "Certificación Avanzada en Vía Aérea", "item": "https://fonocaroh.com/courses/certificacion-via-aerea" }
        ]
      })
    }
  ]
})

const scrollToProgram = () => {
  document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' });
}

const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' });
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none';
}

const modules = ref([
  {
    id: 1,
    title: 'Fisiología de la deglución y respiración',
    description: 'Comprende las bases fisiológicas fundamentales de la deglución y la respiración, esenciales para el manejo de vía aérea.',
    icon: '🫁',
    bgColor: 'bg-gradient-to-br from-teal-50 to-cyan-50',
    topics: [
      'Anatomía y fisiología del sistema respiratorio',
      'Fases de la deglución normal',
      'Relación entre respiración y deglución',
      'Mecanismos de protección de vía aérea',
      'Coordinación respiración-deglución'
    ]
  },
  {
    id: 2,
    title: 'Introducción a la traqueostomía y ventilación mecánica invasiva',
    description: 'Aprende sobre las indicaciones, tipos de traqueostomía y los fundamentos de la ventilación mecánica invasiva.',
    icon: '🔬',
    bgColor: 'bg-gradient-to-br from-blue-50 to-teal-50',
    topics: [
      'Indicaciones y contraindicaciones de traqueostomía',
      'Tipos de cánulas de traqueostomía',
      'Fundamentos de ventilación mecánica invasiva',
      'Modos ventilatorios básicos y avanzados',
      'Complicaciones y su manejo',
      'Rol del fonoaudiólogo en UCI'
    ]
  },
  {
    id: 3,
    title: 'Evaluación del paciente traqueostomizado',
    description: 'Domina las técnicas de evaluación clínica e instrumental del paciente con traqueostomía.',
    icon: '📋',
    bgColor: 'bg-gradient-to-br from-cyan-50 to-blue-50',
    topics: [
      'Evaluación clínica de la deglución',
      'Protocolos de evaluación específicos',
      'Pruebas de deglución con colorante azul',
      'Evaluación endoscópica (FEES)',
      'Interpretación de resultados',
      'Escalas de evaluación validadas'
    ]
  },
  {
    id: 4,
    title: 'Rehabilitación del paciente traqueostomizado',
    description: 'Implementa estrategias de rehabilitación efectivas y aprende el proceso de decanulación seguro.',
    icon: '💪',
    bgColor: 'bg-gradient-to-br from-green-50 to-cyan-50',
    topics: [
      'Técnicas de rehabilitación de la deglución',
      'Manejo de válvulas de fonación',
      'Estrategias de destete de traqueostomía',
      'Criterios de decanulación',
      'Protocolo de decanulación paso a paso',
      'Seguimiento post-decanulación',
      'Casos clínicos y prácticas'
    ]
  }
]);
</script>


