<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-sky-700 via-blue-600 to-indigo-700 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-sky-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-blue-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-indigo-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-sky-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <span class="text-white font-semibold">Curso Sondas Nasogástricas</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">🏥</span>
              Procedimientos Médicos Especializados
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Curso de 
              <span class="bg-gradient-to-r from-sky-200 to-blue-300 bg-clip-text text-transparent font-black">
                Sondas
              </span>
              <span class="block sm:inline">
                <span class="bg-gradient-to-r from-blue-200 to-indigo-300 bg-clip-text text-transparent font-black">
                  Nasogástricas
                </span>
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Domina la técnica segura de colocación y manejo de sondas
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">15h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-sky-200 drop-shadow-lg">Técnico</div>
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
                class="bg-white text-sky-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              <button 
                @click="scrollToProgram"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Programa Completo
              </button>
            </div>
          </div>

          <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-sky-600 to-blue-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
              <div class="text-center">
                <div class="text-8xl mb-4">🏥</div>
                <h3 class="text-2xl font-bold text-white mb-2">Sondas Nasogástricas</h3>
                <p class="text-white text-opacity-90">Técnica Segura y Especializada</p>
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
            Especialízate en Sondas Nasogástricas
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desarrolla competencias técnicas especializadas en la colocación, verificación y manejo 
            seguro de sondas nasogástricas siguiendo protocolos internacionales de seguridad.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl">
            <div class="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Técnica Segura</h3>
            <p class="text-gray-600">Aprende protocolos de seguridad y prevención de complicaciones</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
            <div class="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Procedimientos Estándar</h3>
            <p class="text-gray-600">Domina los procedimientos según guías clínicas internacionales</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-indigo-50 to-sky-50 rounded-2xl">
            <div class="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Verificación</h3>
            <p class="text-gray-600">Métodos de verificación de posición y funcionamiento correcto</p>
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
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso Inmediato - Inicia Hoy Mismo
          </div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos especializados que cubren desde los fundamentos hasta la práctica avanzada.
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
                    <div class="w-10 h-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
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

    <!-- Safety Warning Section -->
    <section class="py-20 bg-amber-50 border-l-4 border-amber-400">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <svg class="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.728-.833-2.498 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z"/>
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-amber-800 mb-4">Importante: Ámbito de Aplicación</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 class="font-semibold text-amber-800 mb-2">✅ Este curso está dirigido a:</h4>
                <ul class="space-y-2 text-amber-700">
                  <li>• Médicos y profesionales de la salud autorizados</li>
                  <li>• Enfermeros/as con competencia clínica</li>
                  <li>• Fonoaudiólogos en ámbito hospitalario</li>
                  <li>• Personal sanitario bajo supervisión médica</li>
                </ul>
              </div>
              <div>
                <h4 class="font-semibold text-amber-800 mb-2">⚠️ Consideraciones importantes:</h4>
                <ul class="space-y-2 text-amber-700">
                  <li>• Procedimiento que requiere competencia clínica</li>
                  <li>• Debe realizarse bajo protocolos institucionales</li>
                  <li>• Requiere supervisión médica inicial</li>
                  <li>• Cumplir normativas locales de salud</li>
                </ul>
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

        <div class="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Instructora"
                class="w-48 h-80 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-sky-600 font-semibold text-xl mb-6">Especialista en Procedimientos Clínicos</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga con amplia experiencia en procedimientos clínicos hospitalarios. 
                Especialista en manejo de sondas y alimentación enteral con más de 10 años de experiencia 
                en unidades de cuidados intensivos y hospitalización.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-sky-100 text-sky-800 rounded-full text-sm font-medium">Procedimientos Clínicos</span>
                <span class="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Experiencia Hospitalaria</span>
                <span class="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Alimentación Enteral</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-sky-600 to-blue-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Domina la Técnica de Sondas Nasogástricas
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Desarrolla competencias técnicas especializadas con protocolos de seguridad
        </p>
        
        <div class="bg-pink-500 bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">15 horas</div>
              <div class="text-white text-opacity-90">de formación técnica</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Certificado</div>
              <div class="text-white text-opacity-90">de competencia técnica</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Protocolos</div>
              <div class="text-white text-opacity-90">de seguridad actualizados</div>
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

// SEO Optimizado
useSeoMeta({
  title: 'Curso Sondas Nasogástricas: Colocación y Manejo Seguro | 15h Certificadas | FONOCAROH',
  description: 'Curso especializado en técnicas de colocación, verificación y manejo seguro de sondas nasogástricas. 15 horas certificadas con protocolos internacionales. Para profesionales de la salud. Incluye métodos de verificación y prevención de complicaciones.',
  keywords: 'sondas nasogástricas curso, colocación sonda nasogástrica, nutrición enteral, alimentación por sonda, disfagia manejo nutricional, vías alternativas alimentación, curso profesionales salud, procedimientos clínicos',
  author: 'Carolina Henríquez - FONOCAROH',
  robots: 'index, follow',

  // Open Graph
  ogTitle: 'Curso Sondas Nasogástricas - Técnica Segura y Certificada | FONOCAROH',
  ogDescription: 'Domina la colocación y manejo seguro de sondas nasogástricas. 15h de formación técnica con protocolos actualizados. Certificación incluida.',
  ogImage: '/img/cursos/sondas/portada-sondas.png',
  ogUrl: 'https://fonocaroh.com/courses/disfagia-nutricion-alternativa',
  ogType: 'website',

  // Twitter
  twitterCard: 'summary_large_image',
  twitterTitle: 'Curso Sondas Nasogástricas | Técnica Segura | FONOCAROH',
  twitterDescription: '15 horas de formación especializada en colocación y manejo de sondas. Certificación profesional.',
  twitterImage: '/img/cursos/sondas/portada-sondas.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/disfagia-nutricion-alternativa' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Curso de Sondas Nasogástricas: Técnica Segura y Manejo Especializado",
        "description": "Curso especializado de 15 horas en técnicas de colocación, verificación y manejo seguro de sondas nasogástricas. Incluye protocolos internacionales de seguridad, métodos de verificación y prevención de complicaciones.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Procedimientos Clínicos",
          "description": "10+ años de experiencia en unidades de cuidados intensivos"
        },
        "courseMode": "Online",
        "educationalLevel": "Técnico Profesional",
        "timeRequired": "PT15H",
        "teaches": [
          "Técnica de colocación de sonda nasogástrica",
          "Métodos de verificación de posición",
          "Prevención de complicaciones",
          "Protocolos de seguridad",
          "Manejo de alimentación enteral",
          "Cuidado y mantenimiento de sondas"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Profesionales de la salud (médicos, enfermeros, fonoaudiólogos)"
        },
        "inLanguage": "es-CL",
        "availableLanguage": "Español",
        "courseCode": "DNA-2025",
        "image": "https://fonocaroh.com/img/cursos/disfagia/disfagia-nutricion.png",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "95",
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
          { "@type": "ListItem", "position": 3, "name": "Curso de Sondas Nasogástricas", "item": "https://fonocaroh.com/courses/disfagia-nutricion-alternativa" }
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
  window.open('https://pay.hotmart.com/G94797950Y?off=3unsio2h&bid=1725737143137', '_blank');
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Datos del Curso
const modules = ref([
  {
    id: 1,
    title: 'Introducción y bases teóricas de las sondas nasogástricas',
  },
  {
    id: 2,
    title: 'Indicaciones, contraindicaciones y preparación del paciente',
    imageSrc: '/img/cursos/sondas/modulo-2-colocacion.png',

  },
  {
    id: 3,
    title: 'Técnicas paso a paso para su implementación',
    imageSrc: '/img/cursos/sondas/modulo-3-verificacion.png',

  },
  {
    id: 4,
    title: 'Resolución de complicaciones y manejo de casos prácticos',
    description: 'Aprende el cuidado continuo, fijación adecuada y mantenimiento de la permeabilidad.',
    imageSrc: '/img/cursos/sondas/modulo-4-mantenimiento.png',
  },
]);
</script>