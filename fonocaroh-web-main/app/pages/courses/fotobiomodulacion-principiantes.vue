<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-orange-600 via-amber-500 to-yellow-500 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-orange-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-yellow-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-amber-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-orange-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <span class="text-white font-semibold">Fotobiomodulación para Principiantes</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-20 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">🌟</span>
              Introducción a FBModulación
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Fotobiomodulación
              <span class="block sm:inline">
                <span class="bg-gradient-to-r from-orange-200 to-yellow-300 bg-clip-text text-transparent font-black">
                  para Principiantes
                </span>
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Tu primera introducción al mundo de la terapia láser de baja intensidad
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">12h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-orange-200 drop-shadow-lg">Básico</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Nivel</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">100%</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Online</div>
              </div>
            </div>

            <!-- Course Highlights -->
            <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white border-opacity-30">
              <div class="flex items-center gap-3 mb-3">
                <svg class="w-6 h-6 text-yellow-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                <h3 class="text-white font-bold">Perfecto para comenzar</h3>
              </div>
              <p class="text-white text-opacity-90 text-sm">
                No requiere experiencia previa • Conceptos básicos explicados paso a paso • Ideal para profesionales nuevos en terapia láser
              </p>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button 
                @click="scrollToEnrollment"
                class="bg-white text-orange-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Comenzar Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button 
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-orange-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-orange-500 to-yellow-500 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
              <div class="text-center">
                <div class="text-8xl mb-4">🌟</div>
                <h3 class="text-2xl font-bold text-white mb-2">Fotobiomodulación</h3>
                <p class="text-white text-opacity-90">Nivel Principiante</p>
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
            Tu Primer Paso en Fotobiomodulación
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Descubre los fundamentos de la terapia láser de baja intensidad de manera simple y práctica. 
            Perfecto para profesionales que desean iniciarse en esta innovadora modalidad terapéutica.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl">
            <div class="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Sin Experiencia Previa</h3>
            <p class="text-gray-600">Conceptos básicos explicados de forma clara y accesible</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl">
            <div class="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Fundamentos Sólidos</h3>
            <p class="text-gray-600">Base científica simple para comprender la terapia láser</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl">
            <div class="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Aplicación Inmediata</h3>
            <p class="text-gray-600">Protocolos básicos listos para usar en tu práctica</p>
          </div>
        </div>

        <!-- Learning Path -->
        <div class="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 border border-orange-100">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">¿Qué Aprenderás?</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Conceptos Básicos</h4>
                  <p class="text-gray-600 text-sm">Qué es la fotobiomodulación y cómo funciona</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Equipos Básicos</h4>
                  <p class="text-gray-600 text-sm">Tipos de equipos y cómo elegir el adecuado</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Parámetros Simples</h4>
                  <p class="text-gray-600 text-sm">Configuraciones básicas de potencia y tiempo</p>
                </div>
              </div>
            </div>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white text-sm font-bold">4</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Aplicaciones Básicas</h4>
                  <p class="text-gray-600 text-sm">Casos donde puedes usar terapia láser</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white text-sm font-bold">5</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Seguridad</h4>
                  <p class="text-gray-600 text-sm">Precauciones básicas y uso seguro</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white text-sm font-bold">6</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Primeros Pasos</h4>
                  <p class="text-gray-600 text-sm">Cómo implementar en tu consulta</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Course Modules -->
    <section id="program" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Programa del Curso
          </h2>
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso Inmediato - Inicia Hoy Mismo
          </div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos diseñados especialmente para principiantes, con explicaciones simples y ejemplos prácticos.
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
                
                <div class="flex-shrink-0">
                </div>

                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span class="text-white font-bold">{{ module.id }}</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900">{{ `Módulo ${module.id}: ${module.title}` }}</h3>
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

    <!-- Next Steps Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Tu Camino de Aprendizaje
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border border-orange-100">
            <div class="text-center mb-6">
              <div class="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">🌟</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900">Estás Aquí</h3>
              <p class="text-orange-600 font-semibold">Fotobiomodulación para Principiantes</p>
            </div>
            <ul class="space-y-3 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span>Conceptos básicos de terapia láser</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span>Protocolos simples de aplicación</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span>Seguridad y precauciones básicas</span>
              </li>
            </ul>
          </div>

          <div class="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 border border-yellow-100">
            <div class="text-center mb-6">
              <div class="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">💡</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900">Siguiente Paso</h3>
              <p class="text-yellow-600 font-semibold">Especialización en Fotobiomodulación</p>
            </div>
            <ul class="space-y-3 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
                <span>Aplicaciones clínicas avanzadas</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
                <span>Dosificación especializada</span>
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
                <span>Casos clínicos complejos</span>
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
            Tu Instructora
          </h2>
        </div>

        <div class="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Instructora"
                class="w-48 h-80
                 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-orange-600 font-semibold text-xl mb-6">Especialista en Fotobiomodulación</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga especializada en fotobiomodulación con certificación internacional. 
                Experta en enseñar conceptos complejos de manera simple y accesible, 
                perfecta para guiar a principiantes en sus primeros pasos en terapia láser.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Enseñanza Didáctica</span>
                <span class="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">Enfoque Principiantes</span>
                <span class="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Conceptos Simples</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-orange-600 to-yellow-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Comienza tu Viaje en Fotobiomodulación
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Da el primer paso hacia una nueva modalidad terapéutica con confianza y conocimiento sólido
        </p>
        
        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">12 horas</div>
              <div class="text-white text-opacity-90">de formación básica</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Sin</div>
              <div class="text-white text-opacity-90">experiencia previa requerida</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Certificado</div>
              <div class="text-white text-opacity-90">de fundamentos</div>
            </div>
          </div>
        </div>

          <button 
  @click="redirectToPayment"
  class="bg-white text-orange-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl"
>
  Inscribirse al Curso
</button>
        
        <p class="text-white text-opacity-80 text-sm mt-4">
          ⭐ Ideal para profesionales nuevos en terapia láser
        </p>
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
  title: 'Fotobiomodulación para Principiantes - Curso Básico | FONOCAROH',
  description: 'Curso básico de fotobiomodulación para principiantes. 12 horas de formación sin experiencia previa requerida. Tu primera introducción al mundo de la terapia láser de baja intensidad.',
  ogTitle: 'Fotobiomodulación para Principiantes - FONOCAROH',
  ogDescription: 'Tu primera introducción al mundo de la terapia láser de baja intensidad. Curso básico sin experiencia previa requerida.',
  ogImage: 'https://fonocaroh.com/img/courses/fotobiomodulacion-principiantes-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/fotobiomodulacion-principiantes',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Fotobiomodulación para Principiantes - FONOCAROH',
  twitterDescription: 'Curso básico de fotobiomodulación. 12 horas de formación para principiantes en terapia láser.',
  twitterImage: 'https://fonocaroh.com/img/courses/fotobiomodulacion-principiantes-twitter.jpg',
  keywords: 'fotobiomodulación, terapia láser, LLLT, principiantes, curso básico, fonoaudiología, Carolina Henríquez, FONO CAROH',
  author: 'FONOCAROH - Carolina Henríquez',
  robots: 'index, follow'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/fotobiomodulacion-principiantes' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Fotobiomodulación para Principiantes - Curso Básico",
        "description": "Curso básico de introducción a la fotobiomodulación y terapia láser de baja intensidad. Diseñado para principiantes sin experiencia previa.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Especialista en Fotobiomodulación",
          "description": "Fonoaudióloga con más de 13 años de experiencia y especialización en fotobiomodulación."
        },
        "courseCode": "FBM-PRIN-2024",
        "educationalLevel": "Principiante",
        "timeRequired": "PT12H",
        "courseMode": "Online",
        "teaches": [
          "Fundamentos de la fotobiomodulación",
          "Mecanismos de acción del láser",
          "Aplicaciones clínicas básicas",
          "Protocolos de tratamiento",
          "Seguridad en terapia láser"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Principiantes en fotobiomodulación"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://sinaptya.com/curso/fotobiomodulacin-para-principiantes",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "PT12H",
          "courseSchedule": "Asincrónico - Acceso inmediato"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "134",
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
          { "@type": "ListItem", "position": 3, "name": "Fotobiomodulación para Principiantes", "item": "https://fonocaroh.com/courses/fotobiomodulacion-principiantes" }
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

const redirectToPayment = () => {
  window.open('https://sinaptya.com/curso/fotobiomodulacin-para-principiantes', '_blank');
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Datos del Curso
const modules = ref([
  {
    id: 1,
    title: 'Introducción a la Fotobiomodulación',
    description: 'Historia, fundamentos y evolución de la técnica',
    imageSrc: '/img/cursos/fotobio-principiantes/modulo-1-intro.png',
  },
  {
    id: 2,
    title: 'Fundamentos Científicos',
    description: 'Conoce los diferentes tipos de equipos disponibles y cómo elegir el más adecuado para principiantes.',
    imageSrc: '/img/cursos/fotobio-principiantes/modulo-2-equipos.png',
  },
  {
    id: 3,
    title: 'Protocolos y equipamientos',
    description: 'Aprende los ajustes básicos de potencia, tiempo y frecuencia de manera fácil de entender.',
    imageSrc: '/img/cursos/fotobio-principiantes/modulo-3-parametros.png',
  },
  {
    id: 4,
    title: 'Casos prácticos',
    description: 'Casos simples donde puedes comenzar a aplicar fotobiomodulación de forma segura y efectiva.',
    imageSrc: '/img/cursos/fotobio-principiantes/modulo-4-aplicaciones.png',

  },

]);
</script>

