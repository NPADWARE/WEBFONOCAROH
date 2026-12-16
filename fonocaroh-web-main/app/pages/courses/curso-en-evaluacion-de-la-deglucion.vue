<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-white rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-cyan-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-blue-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-white rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
      </div>

      <!-- Overlay para mejor legibilidad -->
      <div class="absolute inset-0 bg-black bg-opacity-40"></div>
      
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
          <span class="text-white font-semibold">Evaluación de la Deglución</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">🔍</span>
              Evaluación Clínica Especializada
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-2xl">
              Evaluación de la 
              <span class="text-cyan-200 font-black drop-shadow-2xl">
                Deglución
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-semibold drop-shadow-lg">
              Domina las técnicas de evaluación clínica e instrumental
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">30h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-cyan-600 drop-shadow-lg">Intermedio</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Nivel</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">100%</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Online</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button 
                @click="scrollToEnrollment"
                class="bg-white text-blue-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button 
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30">
              <img 
                src="/img/cursos/deglucion/curso-especializacion-en-evaluacion-de-la-deglucion.jpg" 
                alt="Curso de Especialización en Evaluación de la Deglución - Técnicas clínicas e instrumentales para fonoaudiólogos" 
                width="400" 
                height="400" 
                class="w-full h-full object-cover"
                @error="handleImageError"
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
            Especialízate en Evaluación de la Deglución
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desarrolla competencias avanzadas en evaluación clínica e instrumental de la deglución, 
            aplicando las mejores prácticas basadas en evidencia científica.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
            <div class="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Evaluación Clínica</h3>
            <p class="text-gray-600">Domina protocolos de evaluación clínica estructurada y sistematizada</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl">
            <div class="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Evaluación Instrumental</h3>
            <p class="text-gray-600">Aprende interpretación de VFSS, FEES y otras técnicas instrumentales</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl">
            <div class="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Casos Prácticos</h3>
            <p class="text-gray-600">Práctica con casos reales y situaciones clínicas complejas</p>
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
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso Inmediato - Inicia Hoy Mismo
          </div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos especializados que te llevarán desde los fundamentos hasta la práctica avanzada.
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
                  <img 
                    :src="module.imageSrc"
                    :alt="module.title"
                    class="w-full md:w-24 h-48 md:h-24 rounded-xl object-cover"
                    @error="handleImageError"
                  >
                </div>

                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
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
            Tu Instructora
          </h2>
        </div>

        <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Instructora"
                class="w-48 h-90 rounded-2xl object-cover object-center shadow-lg mx-auto lg:mx-0"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-blue-600 font-semibold text-xl mb-6">Especialista en Evaluación de Deglución</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga con amplia experiencia en evaluación clínica e instrumental de la deglución. 
                Especialista en interpretación de estudios videofluoroscópicos y endoscópicos de la deglución.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Evaluación VFSS</span>
                <span class="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Evaluación FEES</span>
                <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Disfagia Clínica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Domina la Evaluación de la Deglución
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Únete a profesionales que han mejorado sus competencias en evaluación clínica e instrumental
        </p>
        
        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">30 horas</div>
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
          href="https://sinaptya.com/checkout?courseId=3NdDcRaFwXzOFumRKhph" 
          target="_blank" 
          rel="noopener noreferrer"
          class="inline-block bg-white text-blue-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl"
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
import { ref } from 'vue';

useSeoMeta({
  title: 'Evaluación de la Deglución - Curso Especializado | FONOCAROH',
  description: 'Curso especializado en evaluación clínica e instrumental de la deglución. 30 horas de formación con casos prácticos, videofluoroscopía y certificación oficial.',
  ogTitle: 'Evaluación de la Deglución - FONOCAROH',
  ogDescription: 'Domina las técnicas de evaluación clínica e instrumental de la deglución. Formación especializada con casos prácticos.',
  ogImage: 'https://fonocaroh.com/img/courses/evaluacion-deglucion-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/curso-en-evaluacion-de-la-deglucion',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Evaluación de la Deglución - FONOCAROH',
  twitterDescription: 'Técnicas de evaluación clínica e instrumental. 30 horas de formación especializada en deglución.',
  twitterImage: 'https://fonocaroh.com/img/courses/evaluacion-deglucion-twitter.jpg',
  keywords: 'evaluación deglución, disfagia, videofluoroscopía, FEES, evaluación clínica, fonoaudiología, Carolina Henríquez, FONO CAROH',
  author: 'FONOCAROH - Carolina Henríquez',
  robots: 'index, follow'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/curso-en-evaluacion-de-la-deglucion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Evaluación de la Deglución - Curso Especializado",
        "description": "Curso especializado en evaluación clínica e instrumental de la deglución, incluyendo videofluoroscopía y técnicas avanzadas de diagnóstico de disfagia.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Especialista en Evaluación de la Deglución",
          "description": "Fonoaudióloga con más de 13 años de experiencia en evaluación clínica e instrumental de la deglución."
        },
        "courseCode": "ED-2024",
        "educationalLevel": "Intermedio",
        "timeRequired": "PT30H",
        "courseMode": "Online",
        "teaches": [
          "Anatomía y Fisiología de la Deglución",
          "Evaluación Clínica Estructurada",
          "Videofluoroscopía de la Deglución (VFSS)",
          "Evaluación Endoscópica (FEES)",
          "Interpretación de Resultados"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Profesionales de fonoaudiología"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "PT30H",
          "courseSchedule": "Asincrónico - Inicia cuando quieras"
        },
        "image": "https://fonocaroh.com/img/cursos/deglucion/curso-especializacion-en-evaluacion-de-la-deglucion.jpg",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "178",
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
          { "@type": "ListItem", "position": 3, "name": "Evaluación de la Deglución - Curso Especializado", "item": "https://fonocaroh.com/courses/curso-en-evaluacion-de-la-deglucion" }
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
  navigateTo('/contacto?curso=evaluacion-deglucion');
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Datos del Curso
const modules = ref([
  {
    id: 1,
    title: 'Anatomía y Fisiología de la Deglución',
    description: 'Comprende las bases anatómicas y fisiológicas del proceso deglutorio normal y sus alteraciones.',
    imageSrc: '/img/cursos/deglucion/modulo-1-deglucion.png',
    topics: [
      'Anatomía del sistema deglutorio: estructuras y funciones',
      'Fisiología de las fases de la deglución',
      'Neurofisiología del control deglutorio',
      'Desarrollo ontogenético de la deglución',
    ],
  },
  {
    id: 2,
    title: 'Evaluación Clínica Estructurada',
    description: 'Domina los protocolos de evaluación clínica sistemática de la deglución.',
    imageSrc: '/img/cursos/deglucion/modulo-2-deglucion.png',
    topics: [
      'Anamnesis específica en disfagia',
      'Examen clínico estructurado de la deglución',
      'Escalas de evaluación clínica validadas',
      'Interpretación de hallazgos clínicos',
    ],
  },
  {
    id: 3,
    title: 'Videofluoroscopía de la Deglución (VFSS)',
    description: 'Aprende a interpretar y analizar estudios videofluoroscópicos de la deglución.',
    imageSrc: '/img/cursos/deglucion/modulo-3-deglucion.png',
    topics: [
      'Fundamentos técnicos de la VFSS',
      'Protocolo estándar de videofluoroscopía',
      'Análisis e interpretación de imágenes',
      'Escalas de puntuación en VFSS',
    ],
  },
  {
    id: 4,
    title: 'Evaluación Endoscópica (FEES)',
    description: 'Domina la evaluación endoscópica flexible de la deglución.',
    imageSrc: '/img/cursos/deglucion/modulo-4-deglucion.png',
    topics: [
      'Fundamentos de la evaluación endoscópica',
      'Técnica y protocolo FEES',
      'Interpretación de hallazgos endoscópicos',
      'Comparación FEES vs VFSS',
    ],
  },
  {
    id: 5,
    title: 'Evaluaciones Complementarias',
    description: 'Conoce otras técnicas de evaluación instrumental de la deglución.',
    imageSrc: '/img/cursos/deglucion/modulo-5-deglucion.png',
    topics: [
      'Manometría faríngea y esofágica',
      'Electromiografía en deglución',
      'Ultrasonografía de la deglución',
      'Nuevas tecnologías en evaluación',
    ],
  },
  {
    id: 6,
    title: 'Casos Clínicos y Práctica Avanzada',
    description: 'Aplica los conocimientos mediante análisis de casos clínicos complejos.',
    imageSrc: '/img/cursos/deglucion/modulo-6-deglucion.png',
    topics: [
      'Análisis de casos clínicos reales',
      'Interpretación integrada de estudios',
      'Toma de decisiones clínicas',
      'Elaboración de informes especializados',
    ],
  },
]);
</script>

