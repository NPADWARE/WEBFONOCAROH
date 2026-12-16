<template>
  <div class="min-h-screen bg-gray-50">
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-violet-700 via-purple-600 to-fuchsia-600 overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 opacity-15">
        <div class="absolute top-20 left-10 w-20 h-20 bg-violet-300 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute top-40 right-20 w-32 h-32 bg-purple-300 rounded-full blur-2xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-fuchsia-300 rounded-full blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-violet-300 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>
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
          <span class="text-white font-semibold">E-book Fonoaudiología</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <!-- Category Badge -->
            <div class="inline-flex items-center px-4 py-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-white border-opacity-30">
              <span class="mr-2">📚</span>
              Material Educativo Digital
            </div>
           
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
              E-book de 
              <span class="bg-gradient-to-r from-violet-200 to-fuchsia-300 bg-clip-text text-transparent font-black">
                Deglución y 
              </span>
              <span class="block sm:inline">
                <span class="bg-gradient-to-r from-purple-200 to-violet-300 bg-clip-text text-transparent font-black">
                  Disfagia
                </span>
              </span>
            </h1>

            <h2 class="text-lg sm:text-xl lg:text-2xl text-white mb-8 leading-relaxed font-medium drop-shadow-md">
              Guías prácticas y protocolos actualizados para tu práctica profesional
            </h2>
            
            <!-- Book Stats -->
            <div class="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">200+</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Páginas</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-violet-200 drop-shadow-lg">Digital</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Formato</div>
              </div>
              <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white border-opacity-20 text-center">
                <div class="text-lg sm:text-2xl font-black text-white drop-shadow-lg">Descarga</div>
                <div class="text-white text-opacity-90 text-xs sm:text-sm font-medium">Inmediata</div>
              </div>
            </div>

            <!-- Price Display -->
            <div class="bg-black bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white border-opacity-30">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-white text-opacity-90 text-sm">Precio Especial</p>
                  <div class="flex items-baseline gap-2">
                    <span class="text-3xl font-black text-white">$35.00</span>
                    <span class="text-lg text-white text-opacity-70 line-through">$49.990</span>
                  </div>
                </div>
                <div class="bg-fuchsia-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  40% OFF
                </div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 px-4 sm:px-0">
              <button 
                @click="scrollToEnrollment"
                class="bg-white text-violet-600 font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Descargar Ahora</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-4-4m4 4l4-4m-6-8a6 6 0 1112 0v1"/>
                </svg>
              </button>
              <button 
                @click="scrollToContent"
                class="border-2 border-white text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:bg-white hover:text-violet-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
              >
                Ver Contenido
              </button>
            </div>
          </div>

         <!-- Course Visual -->
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl overflow-hidden backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
              <div class="text-center">
                 <img 
                  src="/img/cursos/ebook/e-book.png" 
                  alt="Portada del curso avanzado en ELA" 
                  class="w-170 h-150 object"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Book Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Tu Guía Completa de Fonoaudiología Especializada
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un compendio actualizado de protocolos, técnicas y estrategias terapéuticas 
            para fortalecer tu práctica profesional con base científica sólida.
          </p>
        </div>

        <!-- Key Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div class="text-center p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl">
            <div class="w-16 h-16 bg-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Protocolos Actualizados</h3>
            <p class="text-gray-600">Guías paso a paso basadas en evidencia científica actual</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl">
            <div class="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Casos Prácticos</h3>
            <p class="text-gray-600">Ejemplos reales con análisis detallado y soluciones</p>
          </div>

          <div class="text-center p-6 bg-gradient-to-br from-fuchsia-50 to-violet-50 rounded-2xl">
            <div class="w-16 h-16 bg-fuchsia-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Acceso Inmediato</h3>
            <p class="text-gray-600">Descarga instantánea en formato PDF optimizado</p>
          </div>
        </div>
      </div>
    </section>


    <!-- Author Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Sobre la Autora
          </h2>
        </div>

        <div class="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-8 lg:p-12">
          <div class="flex flex-col lg:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Autora"
                class="w-48 h-70 rounded-2xl object-cover shadow-lg"
                @error="handleImageError"
              >
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h3 class="text-3xl font-bold text-gray-900 mb-2">Carolina Henríquez</h3>
              <p class="text-violet-600 font-semibold text-xl mb-6">Fonoaudióloga Especialista</p>
              <p class="text-gray-600 leading-relaxed mb-6">
                Fonoaudióloga con más de 13 años de experiencia clínica y académica. 
                Especialista en neurorehabilitación, evaluación de la deglución y terapias avanzadas. 
                Ha compilado en este e-book su vasta experiencia y las mejores prácticas 
                basadas en evidencia científica actualizada.
              </p>
              <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span class="px-4 py-2 bg-violet-100 text-violet-800 rounded-full text-sm font-medium">+13 años experiencia</span>
                <span class="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Investigación Clínica</span>
                <span class="px-4 py-2 bg-fuchsia-100 text-fuchsia-800 rounded-full text-sm font-medium">Formación Académica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Purchase CTA -->
    <section id="enrollment" class="py-20 bg-gradient-to-r from-violet-600 to-fuchsia-600">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">
          Fortalece tu Práctica Profesional Hoy
        </h2>
        <p class="text-xl text-white text-opacity-90 mb-8 leading-relaxed">
          Accede al conocimiento especializado que transformará tu enfoque terapéutico
        </p>
        
        <div class="bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div class="text-center">
              <div class="text-3xl font-black mb-2">200+ páginas</div>
              <div class="text-white text-opacity-90">de contenido especializado</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Descarga</div>
              <div class="text-white text-opacity-90">inmediata después del pago</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-black mb-2">Formato</div>
              <div class="text-white text-opacity-90">PDF optimizado</div>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <div class="text-center sm:text-right">
            <p class="text-white text-opacity-90 text-sm">Precio especial por tiempo limitado</p>
            <div class="flex items-baseline gap-2 justify-center sm:justify-end">
              <span class="text-4xl font-black text-white">$35.00</span>
              <span class="text-xl text-white text-opacity-70 line-through">$49.990</span>
            </div>
          </div>
          <div class="bg-fuchsia-500 text-white px-4 py-2 rounded-full text-lg font-bold">
            40% OFF
          </div>
        </div>

<button 
  @click="redirectToPayment"
  class="bg-white text-orange-600 font-bold py-4 px-12 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg text-xl"
>
  Inscribirse al Curso
</button>
        
        <p class="text-white text-opacity-80 text-sm mt-4">
          Pago seguro • Descarga inmediata • Garantía de satisfacción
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
  title: 'E-book Deglución y Disfagia | Guía Completa PDF - 200+ Páginas | FONOCAROH',
  description: 'E-book profesional de deglución y disfagia: protocolos actualizados, casos clínicos, evaluación VFSS/FEES, tratamiento especializado. Descarga inmediata en PDF. 200+ páginas de contenido basado en evidencia.',
  keywords: 'ebook disfagia, ebook deglución, guía disfagia pdf, manual fonoaudiología, protocolos deglución, evaluación disfagia, tratamiento disfagia, VFSS, FEES, neurorehabilitación',
  author: 'Carolina Henríquez - FONOCAROH',
  robots: 'index, follow',
  ogTitle: 'E-book Deglución y Disfagia | Guía Completa para Fonoaudiólogos | FONOCAROH',
  ogDescription: 'Guía profesional completa: 200+ páginas de protocolos, evaluación clínica e instrumental, casos prácticos. Descarga inmediata.',
  ogImage: '/img/cursos/ebook/e-book.png',
  ogUrl: 'https://fonocaroh.com/courses/ebook-deglucion-disfagia',
  ogType: 'product',
  twitterCard: 'summary_large_image',
  twitterTitle: 'E-book Deglución y Disfagia - Guía Completa PDF',
  twitterDescription: '200+ páginas de protocolos actualizados y casos clínicos. Descarga inmediata.',
  twitterImage: '/img/cursos/ebook/e-book.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/courses/ebook-deglucion-disfagia' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Book",
        "name": "E-book de Deglución y Disfagia",
        "description": "Guía completa y actualizada para el abordaje profesional de la disfagia con protocolos, casos clínicos y evaluación especializada.",
        "author": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Neurorehabilitación"
        },
        "publisher": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://fonocaroh.com/img/logo.png"
          }
        },
        "numberOfPages": "200",
        "inLanguage": "es",
        "bookFormat": "EBook/Digital",
        "offers": {
          "@type": "Offer",
          "price": "35.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "FONOCAROH"
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "89"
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
          { "@type": "ListItem", "position": 3, "name": "E-book de Deglución y Disfagia", "item": "https://fonocaroh.com/courses/ebook-deglucion-disfagia" }
        ]
      })
    }
  ]
})

// Métodos de la Página
const scrollToContent = () => {
  document.getElementById('content')?.scrollIntoView({ behavior: 'smooth' });
}

const scrollToEnrollment = () => {
  document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth' });
}

const redirectToPayment = () => {
  window.open('https://pay.hotmart.com/B97386986Y?bid=1754949062160', '_blank');
}


const handleImageError = (event) => {
  console.warn('Error al cargar la imagen:', event.target.src);
  event.target.style.display = 'none'; 
}

// Contenido del E-book
const chapters = ref([
  {
    id: 1,
    icon: '🧠',
    title: 'Dominio de técnicas especializadas',
    description: 'Protocolos especializados para la evaluación y tratamiento de alteraciones neurológicas que afectan la comunicación y deglución.',
    topics: [
      'Evaluación neurológica inicial',
      'Protocolos de afasia aguda',
      'Manejo de disartrias',
      'Rehabilitación cognitiva',
      'Planificación terapéutica',
      'Seguimiento y evolución'
    ],
  },
  {
    id: 2,
    icon: '🔍',
    title: 'Gestión de riesgos',
    description: 'Guías completas para la evaluación clínica e instrumental de la deglución en diferentes poblaciones.',
    topics: [
      'Anamnesis especializada',
      'Examen clínico estructurado',
      'Interpretación de VFSS',
      'Análisis de FEES',
      'Escalas de valoración',
      'Informes especializados'
    ],
  },
  {
    id: 3,
    icon: '🎵',
    title: 'Efectividad Clínica',
    description: 'Técnicas y estrategias para el tratamiento integral de alteraciones vocales funcionales y orgánicas.',
    topics: [
      'Evaluación vocal completa',
      'Técnicas de terapia vocal',
      'Higiene vocal profesional',
      'Rehabilitación post-quirúrgica',
      'Entrenamiento vocal',
      'Prevención de alteraciones'
    ],
  },
  {
    id: 4,
    icon: '👂',
    title: 'Ejercicios prácticos',
    description: 'Procedimientos audiológicos especializados y estrategias de rehabilitación auditiva.',
    topics: [
      'Audiometría especializada',
      'Pruebas objetivas',
      'Adaptación protésica',
      'Rehabilitación auditiva',
      'Implantes cocleares',
      'Seguimiento audiológico'
    ],
  },
  {
    id: 5,
    icon: '👥',
    title: 'Confianza Profesional',
    description: 'Estrategias para la colaboración efectiva en equipos multidisciplinarios de salud.',
    topics: [
      'Comunicación interdisciplinaria',
      'Roles profesionales',
      'Planes de tratamiento integral',
      'Coordinación asistencial',
      'Educación familiar',
      'Continuidad del cuidado'
    ],
  },

]);
</script>

