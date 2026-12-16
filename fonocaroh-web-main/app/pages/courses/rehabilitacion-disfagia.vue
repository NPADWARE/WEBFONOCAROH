<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-rose-700 via-pink-600 to-fuchsia-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-rose-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-pink-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-fuchsia-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-rose-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <span class="text-white font-semibold">Rehabilitación de la Deglución</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">💪</span>
              Terapia Especializada en Disfagia
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Rehabilitación de la 
              <span class="bg-gradient-to-r from-rose-200 to-pink-300 bg-clip-text text-transparent font-black">
                Deglución
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Estrategias terapéuticas avanzadas para la recuperación de la función deglutoria
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">35h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">Avanzado</div>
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
                class="bg-white text-rose-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button 
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-rose-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-rose-600 to-pink-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30">
              <img
                src="/img/cursos/disfagia/rehabilitacion-deglucion-ii.png"
                alt="Curso de Rehabilitación de la Disfagia - Especialización en técnicas terapéuticas para fonoaudiólogos"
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
            Transforma tu Enfoque Terapéutico en Disfagia
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desarrolla competencias avanzadas en rehabilitación de la deglución mediante técnicas 
            innovadoras, ejercicios especializados y estrategias terapéuticas basadas en evidencia.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl">
            <div class="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Técnicas Innovadoras</h3>
            <p class="text-gray-600">Estrategias terapéuticas de vanguardia para la recuperación funcional</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-pink-50 to-fuchsia-50 rounded-2xl">
            <div class="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Ejercicios Especializados</h3>
            <p class="text-gray-600">Programas de ejercicios personalizados para diferentes patologías</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-fuchsia-50 to-rose-50 rounded-2xl">
            <div class="w-16 h-16 bg-fuchsia-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Resultados Medibles</h3>
            <p class="text-gray-600">Herramientas de evaluación y seguimiento de progreso terapéutico</p>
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
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso Inmediato - Inicia Hoy Mismo
          </div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos especializados que cubren desde los fundamentos hasta las técnicas más avanzadas.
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
                    <div class="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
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

    <!-- Therapeutic Approaches Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Enfoques Terapéuticos Incluidos
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="approach in therapeuticApproaches" :key="approach.id" class="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100">
            <div class="text-4xl mb-4">{{ approach.icon }}</div>
            <h3 class="text-lg font-bold text-gray-900 mb-2">{{ approach.title }}</h3>
            <p class="text-gray-600 text-sm">{{ approach.description }}</p>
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

        <div class="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Instructora"
                class="w-48 h-90 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-rose-600 font-semibold text-xl mb-6">Especialista en Rehabilitación de la Deglución</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga especializada en rehabilitación de la deglución con más de 12 años de experiencia clínica. 
                Experta en técnicas terapéuticas innovadoras y programas de ejercicios especializados 
                para la recuperación de la función deglutoria en diversas patologías.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-rose-100 text-rose-800 rounded-full text-sm font-medium">Rehabilitación Avanzada</span>
                <span class="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">Técnicas Innovadoras</span>
                <span class="px-4 py-2 bg-fuchsia-100 text-fuchsia-800 rounded-full text-sm font-medium">Ejercicios Especializados</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-rose-600 to-pink-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Transforma tu Práctica en Rehabilitación
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Desarrolla competencias avanzadas que marcarán la diferencia en tus resultados terapéuticos
        </p>
        
        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">35 horas</div>
              <div class="text-white text-opacity-90">de formación avanzada</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Técnicas</div>
              <div class="text-white text-opacity-90">innovadoras incluidas</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Certificado</div>
              <div class="text-white text-opacity-90">de especialización</div>
            </div>
          </div>
        </div>

        <button 
  @click="redirectToPayment"
  class="bg-white text-orange-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl"
>
  Inscribirse al Curso
</button>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
import { ref } from 'vue';

useSeoMeta({
  title: 'Rehabilitación de la Deglución - Técnicas Avanzadas | FONOCAROH',
  description: 'Curso avanzado en rehabilitación de la deglución con técnicas terapéuticas innovadoras. 35 horas de formación especializada en ejercicios para disfagia con Carolina Henríquez.',
  ogTitle: 'Rehabilitación de la Deglución - FONOCAROH',
  ogDescription: 'Estrategias terapéuticas avanzadas para la recuperación de la función deglutoria. Curso especializado con certificación.',
  ogImage: 'https://fonocaroh.com/img/courses/rehabilitacion-deglucion-og.jpg',
  ogUrl: 'https://fonocaroh.com/courses/rehabilitacion-disfagia',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rehabilitación de la Deglución - FONOCAROH',
  twitterDescription: 'Técnicas avanzadas para rehabilitación de la deglución. 35 horas de formación especializada.',
  twitterImage: 'https://fonocaroh.com/img/courses/rehabilitacion-deglucion-twitter.jpg',
  keywords: 'rehabilitación deglución, disfagia, terapia fonoaudiológica, ejercicios deglutorios, técnicas terapéuticas, curso fonoaudiología, Carolina Henríquez, FONO CAROH',
  author: 'FONOCAROH - Carolina Henríquez',
  robots: 'index, follow'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/rehabilitacion-disfagia' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Rehabilitación de la Deglución - Técnicas Avanzadas",
        "description": "Curso especializado en rehabilitación de la deglución con técnicas terapéuticas innovadoras y ejercicios especializados para el tratamiento de disfagia.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Especialista en Rehabilitación de la Deglución",
          "description": "Fonoaudióloga especializada en rehabilitación de la deglución con más de 13 años de experiencia clínica."
        },
        "courseCode": "RD-2024",
        "educationalLevel": "Avanzado",
        "timeRequired": "PT35H",
        "courseMode": "Online",
        "teaches": [
          "Ejercicios de rehabilitación de la deglución",
          "Uso de tecnología asociada a la rehabilitación", 
          "Programa de ejercicios funcionales",
          "Uso de espesantes en disfagia"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Profesionales de fonoaudiología"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://sinaptya.com/checkout?courseId=HmXYpwBssViID6oEDMxE",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "PT35H",
          "courseSchedule": "Asincrónico - Inicia cuando quieras"
        },
        "image": "https://fonocaroh.com/img/cursos/disfagia/rehabilitacion-deglucion-ii.png",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "210",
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
          { "@type": "ListItem", "position": 3, "name": "Rehabilitación de la Deglución - Técnicas Avanzadas", "item": "https://fonocaroh.com/courses/rehabilitacion-disfagia" }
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
  window.open('https://sinaptya.com/checkout?courseId=HmXYpwBssViID6oEDMxE', '_blank');
}
const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Datos del Curso
const modules = ref([
  {
    id: 1,
    title: 'Ejercicios de rehabilitación de la deglución',
    description: 'Comprende los principios neuroplásticos y fisiológicos que sustentan la rehabilitación efectiva de la deglución.',

    topics: [
      'Implementación de bajo costo',
      'Ejercicios clásicos según literatura',
      'Implementación de mediano y alto costo',
      'Chips de hielo',
      'Consistencias aireadas para disfagias severas',
      'Clasificación IDDSI',
      'Válvulas de higiene bronquial',
      'Técnicas de input sensorial',
      'Maniobras deglutorias y rehabilitadoras de la deglución',
      'Estrategias reactivadoras y compensatorias de la deglución',
      'Sugerencias para una deglución segura',
    ],
  },
  {
    id: 2,
    title: 'Uso de tecnología asociada a la rehabilitación',
    description: 'Domina ejercicios específicos para fortalecer la musculatura orofacial y laríngea involucrada en la deglución.',

    topics: [
      'Electromiografía de superficie, como biofeedback visual en la rehabilitación',
      'Fotobiomodulación (activación muscular, irradiación de glándulas salivales, estimulación de nervios y estructuras orales, faríngeas y laríngeas)',
      'Camara oral como apoyo al proceso terapeutico',
    ],
  },
  {
    id: 3,
    title: 'Programa de ejercicios funcionales',
    description: 'Aprende estrategias compensatorias para optimizar la seguridad y eficiencia deglutoria.',

    topics: [
      'Ejemplo de programa funcional de la deglución',
    ],
  },
  {
    id: 4,
    title: 'Uso de espesantes',
    description: 'Utiliza técnicas de estimulación sensorial para mejorar la función deglutoria y la percepción oral.',
    topics: [
      'Uso de espesantes a base de goma xantana y a almidón de maíz',
      'Recomendaciones de uso',
      'Contraindicaciones',
    ],
  },
]);

// Enfoques Terapéuticos
const therapeuticApproaches = ref([
  {
    id: 1,
    icon: '🏋️‍♀️',
    title: 'Fortalecimiento Muscular',
    description: 'Ejercicios específicos para músculos deglutorios'
  },
  {
    id: 2,
    icon: '🎯',
    title: 'Maniobras Protectoras',
    description: 'Técnicas para deglución segura'
  },
  {
    id: 3,
    icon: '🔄',
    title: 'Coordinación Motora',
    description: 'Sincronización de movimientos deglutorios'
  },
  {
    id: 4,
    icon: '👋',
    title: 'Estimulación Sensorial',
    description: 'Activación de receptores orales'
  },
  {
    id: 5,
    icon: '📱',
    title: 'Biofeedback',
    description: 'Retroalimentación visual y auditiva'
  },
  {
    id: 6,
    icon: '⚡',
    title: 'Estimulación Eléctrica',
    description: 'NMES y técnicas de electroestimulación'
  }
]);
</script>

