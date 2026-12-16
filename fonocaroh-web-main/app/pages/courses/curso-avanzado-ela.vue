<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-purple-700 via-purple-600 to-pink-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-white rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-yellow-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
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
          <NuxtLink to="/courses" class="hover:text-white transition-colors font-medium">Formación</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-white font-semibold">Curso Avanzado ELA</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-yellow-500 not-last:font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">🧠</span>
              Neurorehabilitación Avanzada
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Curso Avanzado en 
              <span class="bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent font-black">
                ELA
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Especialización en deglución y traqueostomía
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-yellow-500 drop-shadow-lg">40h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-yellow-500 drop-shadow-lg">Avanzado</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Nivel</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-yellow-500 drop-shadow-lg">100%</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Online</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button 
                @click="scrollToEnrollment"
                class="bg-white text-purple-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button 
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
              <div class="text-center">
                 <img 
                  src="/img/cursos/ela/portada-ela.png" 
                  alt="Portada del Curso Avanzado en ELA - Especialización en deglución y traqueostomía para fonoaudiólogos" 
                  width="400" 
                  height="400" 
                  class="w-full h-full object-cover"/>
                <h3 class="text-2xl font-bold text-white mb-2">ELA Especializado</h3>
                <p class="text-white text-opacity-90">Deglución y Traqueostomía</p>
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
            Domina el manejo integral de la ELA
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desarrolla competencias especializadas para el abordaje de la Esclerosis Lateral Amiotrófica, 
            enfocándote en los aspectos críticos de deglución y manejo de traqueostomía.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
            <div class="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Enfoque Integral</h3>
            <p class="text-gray-600">Comprende todos los aspectos neurodegenerativos y su impacto en la deglución</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
            <div class="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Equipo Multidisciplinario</h3>
            <p class="text-gray-600">Aprende a coordinar efectivamente con otros especialistas</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
            <div class="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Casos Reales</h3>
            <p class="text-gray-600">Práctica con casos clínicos reales y situaciones complejas</p>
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
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso Inmediato - Inicia Hoy Mismo
          </div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos especializados que te llevarán desde los fundamentos hasta la práctica avanzada.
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
                  <img 
                    :src="module.imageSrc"
                    :alt="`Módulo ${module.id}: ${module.title} - Curso Avanzado ELA`"
                    class="w-full md:w-24 h-48 md:h-24 rounded-xl object-cover"
                    @error="handleImageError"
                  >
                </div>

                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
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

    <!-- Instructor Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Nuestros Docentes
          </h2>
        </div>

        <!-- Carolina Henríquez -->
        <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 lg:p-12 mb-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Fonoaudióloga especialista en neurorehabilitación y manejo de ELA con más de 13 años de experiencia" 
                width="192" 
                height="320"
                class="w-48 h-80 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-purple-600 font-semibold text-xl mb-2">Especialista en Neurorehabilitación</p>
              <div class="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <img 
                  src="/img/logos/cenad-logo.jpg" 
                  alt="Logo de CENAD - Centro de Neurorehabilitación y Desarrollo" 
                  width="48" 
                  height="48"
                  class="w-12 h-12 rounded-lg object-cover"
                  @error="handleImageError"
                >
                <p class="text-purple-600 font-medium text-lg">CENAD</p>
              </div>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga con más de 13 años de experiencia especializada en neurorehabilitación y manejo de ELA. 
                Pionera en técnicas avanzadas de evaluación y tratamiento de disfagia en pacientes neurodegenerativos.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">+13 años experiencia</span>
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Especialista ELA</span>
                <span class="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Disfagia Avanzada</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Body Hardy -->
        <div class="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/docentes/docente-body-hardy.jpeg" 
                alt="Body Hardy - Fonoaudiólogo especialista en ELA y traqueostomía, Director de D-Pragma Entrenamientos" 
                width="192" 
                height="320"
                class="w-48 h-80 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Body Hardy</h3>
              <p class="text-blue-600 font-semibold text-xl mb-2">Fonoaudiólogo Especialista en ELA</p>
              <div class="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <img 
                  src="/img/logos/d-pragma.jpeg" 
                  alt="Logo de D-Pragma Entrenamientos - Centro de formación especializada en fonoaudiología" 
                  width="48" 
                  height="48"
                  class="w-12 h-12 rounded-lg object-cover"
                  @error="handleImageError"
                >
                <p class="text-blue-600 font-medium text-lg">Director de D-Pragma Entrenamientos</p>
              </div>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudiólogo con más de 13 años de experiencia de trabajo en deglución adulto y adulto mayor, 
                experto en ELA y paciente traqueostomizado. Emprendedor y Director de D-Pragma Entrenamientos.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">+13 años experiencia</span>
                <span class="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Especialista ELA</span>
                <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Traqueostomía</span>
                <span class="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Emprendedor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

   <section id="enrollment" class="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
  <div class="max-w-4xl mx-auto px-6 text-center">
    <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
      Transforma tu práctica profesional en ELA
    </h2>
    <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
      Únete a cientos de profesionales que han elevado sus competencias con este curso especializado.
    </p>
    
    <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
        <div class="text-center">
          <div class="text-3xl font-black mb-2">40 horas</div>
          <div class="text-white text-opacity-90">de contenido especializado</div>
        </div>
        <div class="text-center">
          <div class="text-3xl font-black mb-2">Certificado</div>
          <div class="text-white text-opacity-90">oficial de especialización</div>
        </div>
        <div class="text-center">
          <div class="text-3xl font-black mb-2">Acceso</div>
          <div class="text-white text-opacity-90">de por vida</div>
        </div>
      </div>
    </div>

    <a 
      href="https://sinaptya.com/checkout?courseId=0TRF6Lk0BKSF0PtvYU7w" 
      target="_blank" 
      rel="noopener noreferrer"
      class="inline-block bg-white text-purple-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl"
    >
      Inscribirse al Curso
    </a>
    
  </div>
</section>

  <!-- Email Capture Popup -->
  <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>
<script setup>
// 1. IMPORTACIÓN NECESARIA: Se debe importar 'ref' desde Vue para usarlo.
import { ref } from 'vue';

useSeoMeta({
  title: 'Curso Avanzado en ELA - Especialización en Deglución y Traqueostomía | FONOCAROH',
  description: 'Curso especializado en ELA con enfoque en deglución y traqueostomía. 40 horas de formación avanzada con casos reales y certificación oficial. Acceso inmediato, inicia cuando quieras.',
  ogTitle: 'Curso Avanzado en ELA - FONOCAROH',
  ogDescription: 'Especialización en deglución y traqueostomía para profesionales de la neurorehabilitación. Manejo integral de la Esclerosis Lateral Amiotrófica.',
  ogImage: 'https://fonocaroh.com/img/courses/ela-avanzado-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/curso-avanzado-ela',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Curso Avanzado en ELA - FONOCAROH',
  twitterDescription: 'Especialización en deglución y traqueostomía. 40 horas de formación avanzada en neurorehabilitación.',
  twitterImage: 'https://fonocaroh.com/img/courses/ela-avanzado-twitter.jpg',
  keywords: 'ELA, esclerosis lateral amiotrófica, disfagia, traqueostomía, neurorehabilitación, deglución, fonoaudiología, Carolina Henríquez, FONO CAROH',
  author: 'FONOCAROH - Carolina Henríquez',
  robots: 'index, follow'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/curso-avanzado-ela' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Curso Avanzado en ELA - Especialización en Deglución y Traqueostomía",
        "description": "Curso especializado en Esclerosis Lateral Amiotrófica con enfoque en deglución y manejo de traqueostomía. Formación avanzada para profesionales de neurorehabilitación.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": [
          {
            "@type": "Person",
            "name": "Carolina Henríquez",
            "jobTitle": "Especialista en Neurorehabilitación",
            "description": "Fonoaudióloga con más de 13 años de experiencia especializada en neurorehabilitación y manejo de ELA."
          },
          {
            "@type": "Person",
            "name": "Body Hardy",
            "jobTitle": "Fonoaudiólogo Especialista en ELA",
            "description": "Fonoaudiólogo con más de 13 años de experiencia de trabajo en deglución adulto y adulto mayor, experto en ELA y paciente traqueostomizado. Director de D-Pragma Entrenamientos."
          }
        ],
        "courseCode": "ELA-ADV-2025",
        "educationalLevel": "Avanzado",
        "timeRequired": "PT40H",
        "courseMode": "Online",
        "courseSchedule": "Asincrónico - Acceso inmediato",
        "teaches": [
          "Fundamentos de la ELA y Disfagia",
          "Evaluación Clínica Avanzada de la Deglución",
          "Evaluación Instrumental de la Disfagia en ELA",
          "Estrategias de Intervención Fonoaudiológica",
          "Manejo del Paciente con Traqueostomía",
          "Evaluación de Traqueostomía e Intervención"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Profesionales de neurorehabilitación y fonoaudiología"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://sinaptya.com/checkout?courseId=0TRF6Lk0BKSF0PtvYU7w",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "PT40H",
          "courseSchedule": "Flexible - Inicia cuando quieras"
        },
        "image": "https://fonocaroh.com/img/cursos/ela/portada-ela.png",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "89",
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
          { "@type": "ListItem", "position": 3, "name": "Curso Avanzado en ELA", "item": "https://fonocaroh.com/courses/curso-avanzado-ela" }
        ]
      })
    }
  ]
})

// === Métodos de la Página ===

const scrollToProgram = () => {
  // El '?' (optional chaining) es una buena práctica para evitar errores si el elemento no existe.
  document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' });
}

const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' });
}

const handleEnrollment = () => {
  // navigateTo es un helper de Nuxt, esto está correcto.
  navigateTo('/contacto?curso=ela-avanzado');
}

// 3. MEJORA: Esta es la segunda versión de tu función que oculta la imagen. 
// Ambas son válidas, pero usaré la que me pasaste en el último script.
const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  // Ocultar el elemento de imagen si falla la carga es una buena estrategia visual.
  event.target.style.display = 'none'; 
}

// === Datos del Curso ===
// Esta variable 'modules' ahora es reactiva gracias a la importación de 'ref'.
const modules = ref([
  {
    id: 1,
    title: 'Fundamentos de la ELA y Disfagia',
    description: 'Comprende a fondo la Esclerosis Lateral Amiotrófica (ELA), sus bases neurodegenerativas y el impacto crucial en la deglución y calidad de vida.',
    imageSrc: '/img/cursos/ela/modulo-1-ela.png',
    topics: [
      'Introducción a la ELA: Etiología, clasificación y bases neurodegenerativas',
      'Fisiopatología de la Disfagia en ELA: Alteraciones que afectan la deglución',
      'Impacto de la Disfagia: Consecuencias nutricionales, respiratorias y en la calidad de vida',
      'El Equipo Multidisciplinario en ELA: Rol del fonoaudiólogo y coordinación',
    ],
  },
  {
    id: 2,
    title: 'Evaluación Clínica Avanzada de la Deglución',
    description: 'Domina la anamnesis fonoaudiológica, el examen físico y funcional detallado, y aplica escalas validadas para un diagnóstico preciso.',
    imageSrc: '/img/cursos/ela/modulo-2-ela.png',
    topics: [
      'Anamnesis Fonoaudiológica en ELA: Síntomas claves y progresión de la disfagia.',
      'Examen Físico y Funcional de la Deglución: Valoración de estructuras orofaciales, reflejos y movimientos',
      'Escalas y Cuestionarios Validados: Herramientas específicas para cuantificar la disfagia y su impacto.',
      'Manejo de Secreciones: Evaluación y estrategias iniciales. Protocolos de disminución de salivación',
    ],
  },
  {
    id: 3,
    title: 'Evaluación Instrumental de la Disfagia en ELA',
    description: 'Profundiza en la Evaluación Endoscópica de la Deglución (FEES) y otras herramientas instrumentales, integrando sus resultados para planes de tratamiento efectivos.',
    imageSrc: '/img/cursos/ela/modulo-3-ela.png',
    topics: [
      'Evaluación Endoscópica de la Deglución (FEES): Técnica, protocolo adaptado para ELA e identificación de signos de riesgo.',
      'Modificación de texturas y consistencias adaptadas',
      'Integración de Resultados: Correlación entre evaluación clínica e instrumental para un diagnóstico preciso y plan de tratamiento.',
    ],
  },
  {
    id: 4,
    title: 'Estrategias de Intervención Fonoaudiológica I: Compensación y Adaptación',
    description: 'Aprende y aplica modificaciones posturales, maniobras deglutorias compensatorias y adaptaciones de texturas para optimizar la seguridad y eficacia de la deglución.',
    imageSrc: '/img/cursos/ela/modulo-4-ela.png',
    topics: [
      'Modificaciones Posturales: Técnicas para optimizar la seguridad y eficacia de la deglución.',
      'Maniobras Deglutorias Compensatorias: Ejercicios específicos para diferentes déficits.',
      'Adaptaciones de Texturas: Pautas para la modificación de alimentos y líquidos según la viscosidad y consistencia.',
      'Estrategias de Alimentación Segura: Técnicas para reducir el riesgo de aspiración y mejorar el disfrute.',
    ],
  },
    {
    id: 5,
    title: 'Estrategias de Intervención Fonoaudiológica II: Rehabilitación y Mantenimiento',
    description: 'Conoce y aplica ejercicios terapéuticos para fortalecimiento y coordinación, estimulación sensorial oral, y estrategias para el manejo de la tos ineficaz, adaptado a la progresión de la ELA.',
    imageSrc: '/img/cursos/ela/modulo-5-ela.png',
    topics: [
      'Ejercicios Terapéuticos: Técnicas de fortalecimiento y coordinación (con consideraciones para la ELA progresiva.',
      'Estimulación Sensorial Oral: Abordajes para mejorar la percepción y respuesta.',
      'Manejo de la Tos Ineficaz y Vía Aérea: Estrategias para la limpieza de la vía aérea.',
      'Planificación Progresiva: Adecuación de la intervención a las fases de la enfermedad.',
    ],
  },
  {
    id: 6,
    title: 'Manejo del Paciente con Traqueostomía',
    description: 'Analiza las indicaciones de la Gastrostomía Endoscópica Percutánea (PEG) y el manejo de la alimentación por sonda, incluyendo el rol del fonoaudiólogo en la decisión y el acompañamiento del paciente.',
    imageSrc: '/img/cursos/ela/modulo-6-ela.png',
    topics: [
      'Gastrostomía Endoscópica Percutánea (PEG): Indicaciones, rol del fonoaudiólogo en la decisión y el acompañamiento.',
      'Manejo de la Alimentación por Sonda: Cuidados y seguimiento.',

    ],
  },
  {
    id: 7,
    title: 'Evaluación de Traqueostomía e Intervención',
    description: 'Profundiza en la anatomía y fisiología de la traqueostomía, la evaluación de la deglución en pacientes traqueostomizados y el uso de válvulas de fonación.',
    imageSrc: '/img/cursos/ela/modulo-7-ela.png',
    topics: [
      'Anatomía y Fisiología de la Traqueostomía: Comprende las bases para una evaluación precisa.',
      'Entrenamiento para el uso de válvulas fonatorias',
      'Evaluación de la Deglución en Pacientes Traqueostomizados: Técnicas y consideraciones específicas.',
      'Válvulas de Fonación: Indicaciones, evaluación y entrenamiento para la comunicación y la deglución.',
      'Decanulación: Criterios y proceso fonoaudiológico.',
    ],
  },
    {
    id: 8,
    title: 'BONUS: CURSO Rehabilitación de la deglución II',
    description: 'Adquire cómo bonus gratuito el curso de rehabilitación de la deglución en su segunda versión y más reciente.',
    imageSrc: '/img/cursos/ela/modulo-8-ela.png',
    topics: [
      'Curso Rehabilitación de la Deglución II: Técnicas y estrategias para mejorar la deglución GRATIS',
    ],
  },
]);
</script>

