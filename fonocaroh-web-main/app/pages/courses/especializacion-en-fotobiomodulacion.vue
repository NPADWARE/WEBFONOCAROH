<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-amber-600 via-orange-500 to-red-500 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-yellow-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-orange-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-red-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-yellow-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <span class="text-white font-semibold">Especialización en Fotobiomodulación</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-yellow-300 font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">💡</span>
              Terapia de Luz Avanzada
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              Especialización en 
              <span class="bg-gradient-to-r from-yellow-300
               to-orange-300 bg-clip-text text-transparent font-black">
                Fotobiomodulación
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Domina la terapia láser de baja intensidad en fonoaudiología
            </h2>
            
            <!-- Course Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-yellow-500 drop-shadow-lg">25h</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Duración</div>
              </div>
              <div class="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-yellow-500 drop-shadow-lg">Especializado</div>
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
                class="bg-white text-orange-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Inscribirse Ahora</span>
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
            <div class="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
              <div class="text-center">
                 <img 
                  src="/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp" 
                  alt="Portada del curso avanzado en ELA" 
                  class="w-full h-full object-cover"/>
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
            Domina la Fotobiomodulación en Fonoaudiología
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Especialízate en el uso terapéutico de la luz láser de baja intensidad para el tratamiento 
            de diversas patologías fonoaudiológicas con base científica sólida.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl">
            <div class="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Base Científica</h3>
            <p class="text-gray-600">Fundamentos biofísicos y evidencia científica actualizada</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl">
            <div class="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Protocolos Seguros</h3>
            <p class="text-gray-600">Aprende protocolos seguros y efectivos de aplicación</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-red-50 to-yellow-50 rounded-2xl">
            <div class="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Aplicación Práctica</h3>
            <p class="text-gray-600">Casos clínicos reales y aplicaciones específicas</p>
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
          <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full text-white font-bold text-lg mb-6 shadow-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Acceso Inmediato - Inicia Hoy Mismo
          </div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ modules.length }} módulos especializados que cubren desde los fundamentos hasta la aplicación clínica avanzada.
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
                    <div class="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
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

    <!-- Instructors Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Equipo de Instructores Expertos
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprende de un equipo de especialistas reconocidos en fotobiomodulación a nivel nacional
          </p>
        </div>

        <div class="space-y-8">
          <!-- Carolina Henríquez -->
          <div class="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 lg:p-12">
            <div class="flex flex-col lg:flex-row items-center gap-8">
              <div class="flex-shrink-0">
                <img 
                  src="/img/instructors/carolina-henriquez.jpg" 
                  alt="Carolina Henríquez - Instructora"
                  class="w-48 h-70 rounded-2xl object-cover shadow-lg"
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
                  <span class="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Certificación Internacional</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Jorge Lizama Godoy -->
          <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 lg:p-12">
            <div class="flex flex-col lg:flex-row items-center gap-8">
              <div class="flex-shrink-0">
                <img 
                  src="/img/instructors/jorge-lizama.jpg" 
                  alt="Jorge Lizama Godoy - Instructor"
                  class="w-48 h-48 rounded-2xl object-cover shadow-lg"
                  @error="handleImageError"
                >
              </div>
              <div class="flex-1 text-center lg:text-left">
                <h3 class="text-3xl font-bold text-gray-900 mb-2">Jorge Lizama Godoy</h3>
                <p class="text-amber-600 font-semibold text-xl mb-6">Flgo. Experto en M.O y Docente</p>
                <p class="text-gray-600 leading-relaxed mb-6">
                  Fonoaudiólogo experto en Motricidad Orofacial y docente de la carrera de Fonoaudiología. 
                  Especialista en Fotobiomodulación con amplia experiencia académica y clínica, 
                  reconocido por su capacidad de transmitir conocimientos de forma clara y efectiva.
                </p>
                <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <span class="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">Docente Universitario</span>
                  <span class="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Experto en M.O</span>
                  <span class="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Fotobiomodulación</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Joel Valenzuela Cires -->
          <div class="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-8 lg:p-12">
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
                <p class="text-yellow-600 font-semibold text-xl mb-6">Flgo. Experto Nacional en Fotobiomodulación</p>
                <p class="text-gray-600 leading-relaxed mb-6">
                  Fonoaudiólogo reconocido como experto en Fotobiomodulación a nivel nacional. 
                  Pionero en la implementación de terapias láser en fonoaudiología en Chile, 
                  con vasta experiencia clínica y en la formación de profesionales.
                </p>
                <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <span class="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Experto Nacional</span>
                  <span class="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">Pionero en Chile</span>
                  <span class="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Formador de Especialistas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enrollment CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-yellow-600 to-orange-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Especialízate en Fotobiomodulación
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Únete a profesionales que han incorporado esta innovadora terapia a su práctica clínica
        </p>
        
        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">25 horas</div>
              <div class="text-white text-opacity-90">de contenido especializado</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Certificado</div>
              <div class="text-white text-opacity-90">de especialización</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Acceso</div>
              <div class="text-white text-opacity-90">de por vida</div>
            </div>
          </div>
        </div>

       <!-- Reemplaza el botón actual con este -->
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

// SEO Meta
useSeoMeta({
  title: 'Especialización en Fotobiomodulación | Terapia Láser Avanzada 25h | FONOCAROH',
  description: 'Curso de especialización en fotobiomodulación (FBM) para fonoaudiólogos: láser terapéutico, protocolos clínicos, dosimetría, aplicaciones en voz, disfagia, parálisis facial, dolor orofacial. 25 horas certificadas con 3 expertos nacionales.',
  keywords: 'fotobiomodulación curso, láser terapia fonoaudiología, FBM fonoaudiología, terapia láser baja intensidad, LLLT, parálisis facial tratamiento, disfagia láser, voz láser terapia, dolor orofacial, especialización fotobiomodulación',
  author: 'Carolina Henríquez, Jorge Lizama, Joel Valenzuela - FONOCAROH',
  robots: 'index, follow',
  ogTitle: 'Especialización en Fotobiomodulación | Curso Avanzado de Láser Terapia | FONOCAROH',
  ogDescription: '25 horas de formación avanzada en FBM con 3 expertos: voz, disfagia, parálisis facial, dolor, oncología. Certificación profesional.',
  ogImage: '/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp',
  ogUrl: 'https://fonocaroh.com/courses/especializacion-en-fotobiomodulacion',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Especialización en Fotobiomodulación - Láser Terapia Avanzada',
  twitterDescription: '25h de formación con 3 expertos nacionales. Voz, disfagia, parálisis facial, dolor orofacial.',
  twitterImage: '/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/especializacion-en-fotobiomodulacion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Especialización en Fotobiomodulación Aplicada a Fonoaudiología",
        "description": "Curso avanzado de fotobiomodulación (FBM) y láser terapia de baja intensidad para fonoaudiólogos. Aprende protocolos clínicos, dosimetría y aplicaciones en voz, disfagia, parálisis facial, dolor orofacial, tinnitus y oncología.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://fonocaroh.com/img/logo.png"
          }
        },
        "instructor": [
          {
            "@type": "Person",
            "name": "Carolina Henríquez",
            "jobTitle": "Fonoaudióloga Especialista en Fotobiomodulación",
            "description": "Certificación internacional en FBM"
          },
          {
            "@type": "Person",
            "name": "Jorge Lizama Godoy",
            "jobTitle": "Fonoaudiólogo Experto en Motricidad Orofacial y Docente"
          },
          {
            "@type": "Person",
            "name": "Joel Valenzuela Cires",
            "jobTitle": "Fonoaudiólogo Experto Nacional en Fotobiomodulación"
          }
        ],
        "courseMode": "online",
        "educationalLevel": "Advanced",
        "timeRequired": "PT25H",
        "inLanguage": "es",
        "teaches": [
          "Fundamentos de fotobiomodulación",
          "Dosimetría y parámetros láser",
          "Aplicación en disfonías y voz profesional",
          "Tratamiento de disfagia con láser",
          "Parálisis facial y neuropatías",
          "Manejo de tinnitus",
          "Trastornos neurológicos (ACV, Parkinson, ELA)",
          "Dolor orofacial y ATM",
          "Fotobiomodulación en oncología",
          "Casos clínicos integrados"
        ],
        "offers": {
          "@type": "Offer",
          "price": "230000",
          "priceCurrency": "CLP",
          "availability": "https://schema.org/InStock",
          "validFrom": "2025-01-01"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "online",
          "courseWorkload": "PT25H"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "127"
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
          { "@type": "ListItem", "position": 3, "name": "Especialización en Fotobiomodulación", "item": "https://fonocaroh.com/courses/especializacion-en-fotobiomodulacion" }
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
  window.open('https://sinaptya.com/checkout?courseId=L5xWEX5NkENLsDx3oJUX', '_blank');
}

const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Datos del Curso
const modules = ref([
  {
    id: 1,
    title: 'Fundamentos de la Fotobiomodulación',
    description: 'Fisiología, parametros básicos, dosimetría, evidencia científica, beneficios a nivel vascular, tisular y nervioso.',
    topics: [
      'Historia y evolución de la fotobiomodulación',
      'Principios biofísicos de la interacción luz-tejido',
      'Mecanismos celulares y moleculares',
      'Efectos biológicos de la luz láser',
    ],
  },
  {
    id: 2,
    title: 'Voz',
    description: 'Disfonías (DMT, uso profesional de la voz). Protocolos específicos para el tratamiento de alteraciones vocales con fotobiomodulación.',
    topics: [
      'Beneficios de usar la laserterapia en lesiones inflamatorias',
      'Disfonías',
      'Uso de voz Profesional',
      'Fotobiomodulación en disfonías funcionales',
      'Tratamiento de nódulos y pólipos vocales',
      'Parálisis de cuerdas vocales',
      'Protocolos pre y post-quirúrgicos',
    ],
  },
  {
    id: 3,
    title: 'Disfagias',
    description: 'Fotobiomodulación aplicada al tratamiento de trastornos de la deglución en pacientes adultos.',
    topics: [
      'Láser y tratamiento de Disfagia',
      'Láser y disminución de la inflamación y/o edema',
      'Láser en puntos específicos como base de la lengua o musculatura suprahioidea',
      'Optimización de rendimiento muscular y disminución de la fatiga',
      'Estimulación de gusto y olfato',
      'Recuperación de nervios relacionados con el proceso clínico de deglución',
      'Casos clínicos reales integrados',
    ],
  },
  {
    id: 4,
    title: 'Paralisis facial y neuropatias',
    description: 'Rehabilitación en pacientes con parálisis facial de origen neurologico y viral.',
    topics: [
      'Estimulación del nervio facial con láser',
      'Terapia Miofuncional orofacial',
      'Recuperación de sensibilidad, movilidad y estética facial',
    ],
  },
  {
    id: 5,
    title: 'Tinnitus y Trastornos Vestibulares',
    description: 'Rehabilitación con láser terapia en pacientes con tinnitus y trastornos vestibulares.',
    topics: [
      'FBM en trastornos vestibulares',
      'Láser terapia, dosimetria, frecuencia de uso',
      'Evidencia cientifica actualizada en FBM',
      'Nuevas líneas de investigación',
    ],
  },
  {
    id: 6,
    title: 'Trastornos Neurologicos',
    description: 'ACV, Enfermedad de Parkinson, ELA, Miastenia Gravis, Enfermedad de Alzheimer, Enfermedad de Motoneurona',
    topics: [
      'Laserterapia aplicada a la fonoaudiologia neurologica',
      'Diversas patologias del área neurologica',
      'Habla, Voz',
    ],
  },
  {
    id: 7,
    title: 'Dolor orofacial y ATM',
    description: 'Bruxismo, Disfunción temporomandibular, Neuralgias craneo-cervicales',
    topics: [
      'Manejo de paciente post- cirugia ortognatica',
      'Láser terapia como herramienta terapeutica complementaria al tratamiento fonoaudiologico tradicional',
    ],
  },
  {
    id: 8,
    title: 'Oncología Adultos',
    description: 'Fotobiomodulación en el paciente oncologico',
    topics: [
      'Evidencia Cientifica que respalda su uso',
      'Mitos del uso de laserterapia en oncología',
      'Modulación del dolor',
      'Analgecia',
      'Odinofagia y mucositis',
    ],
  },
  {
    id: 9,
    title: 'Taller de casos clínicos integrados',
    description: 'Simulación de abordeajes completos por patología',
    topics: [
      'Uso de dosimetría, análisis clínico, consideraciones generales en pacientes reales',
    ],
  },
]);
</script>