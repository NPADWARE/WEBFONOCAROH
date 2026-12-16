<template>
  <main class="font-sans text-gray-900 antialiased">
    <!-- Hero Section -->
    <section 
      class="min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden"
      role="banner"
    >
      <!-- Elementos decorativos optimizados -->
      <div class="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-300 bg-opacity-30 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-300 bg-opacity-30 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-200 bg-opacity-20 rounded-full blur-3xl animate-pulse" style="animation-delay: 0.5s"></div>
      </div>
      
      <div class="max-w-4xl mx-auto relative z-10">
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-gray-900 leading-none tracking-tight">
          Conoce a la 
          <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Fonoaudióloga
          </span>
          <span class="block text-gray-700 font-bold mt-2">
            Detrás de la Formación
          </span>
        </h1>
        <p class="text-lg sm:text-xl lg:text-2xl mb-12 text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Mi compromiso es potenciar tu desarrollo profesional con 
          <span class="font-semibold text-purple-700">pasión</span>, 
          <span class="font-semibold text-pink-700">dedicación</span> y 
          <span class="font-semibold text-indigo-700">evidencia científica</span> actualizada.
        </p>
        <button 
          @click="scrollToContent"
          class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-4 focus:ring-purple-300 hover:scale-105 hover:shadow-2xl"
          aria-label="Conocer más sobre mi trayectoria"
        >
          <span class="absolute inset-0 w-full h-full transition duration-300 ease-out transform translate-x-1 translate-y-1 bg-gradient-to-r from-purple-800 to-pink-800 rounded-2xl group-hover:translate-x-0 group-hover:translate-y-0"></span>
          <span class="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl"></span>
          <span class="relative flex items-center">
            Conoce Mi Historia
            <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </span>
        </button>
      </div>
    </section>

    <!-- Main Content Section -->
    <section 
      id="main-content"
      class="py-16 sm:py-20 lg:py-24 bg-white"
      aria-labelledby="trayectoria-heading"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          
          <!-- Image Column -->
          <div class="lg:order-2 flex justify-center">
            <div class="relative group max-w-md w-full">
              <!-- Efecto de fondo con Tailwind -->
              <div class="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-500"></div>
              <div class="relative">
                <img
                  src="/img/internacional/carolina-henriquez-evento-internacional-peru-conferencista.jpg"
                  :alt="profileImageAlt"
                  class="w-full h-auto rounded-3xl shadow-2xl object-cover object-center aspect-[3/4] ring-4 ring-white ring-offset-4 ring-offset-gray-50 transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  style="max-height: 550px;"
                >
                <!-- Badges decorativos -->
                <div class="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-2xl shadow-lg font-bold text-sm">
                  🌎 Presencia Internacional
                </div>
                <div class="absolute -top-4 -left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-4 py-2 rounded-xl shadow-lg font-bold text-xs">
                  ⭐ 13+ Años Experiencia
                </div>
              </div>
            </div>
          </div>

          <!-- Text Column -->
          <div class="lg:order-1 space-y-8">
            <header>
              <h2 
                id="trayectoria-heading"
                class="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight"
              >
                Mi Trayectoria
                <span class="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  y Pasión
                </span>
              </h2>
              <div class="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mt-6"></div>
            </header>

            <!-- Content Cards -->
            <div class="space-y-6 text-gray-700">
              <div class="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
                <p class="text-lg leading-relaxed">
                  Soy <span class="font-bold text-purple-800">{{ profesionalInfo.name }}</span>, fonoaudióloga con 
                  <span class="font-bold text-pink-800">{{ profesionalInfo.experience }}</span> años de experiencia especializada en 
                  <span class="font-bold text-indigo-800">{{ profesionalInfo.specialties.join(', ') }}</span>. 
                  Mi camino profesional me ha llevado a comprender la importancia de la formación continua y la aplicación 
                  de la evidencia científica en cada intervención.
                </p>
              </div>
              
              <div class="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100">
                <p class="text-lg leading-relaxed">
                  A lo largo de mi carrera, he tenido el privilegio de trabajar en 
                  <span class="font-bold text-indigo-800">{{ profesionalInfo.workplaces.join(', ') }}</span>, 
                  lo que me ha proporcionado una visión integral de los desafíos y oportunidades en nuestra profesión. 
                  Mi pasión radica en <span class="font-bold text-purple-800">{{ profesionalInfo.passion }}</span>.
                </p>
              </div>
              
              <div class="bg-gradient-to-br from-pink-50 to-orange-50 p-6 rounded-2xl border border-pink-100">
                <p class="text-lg leading-relaxed">
                  Este espacio nace de mi deseo de compartir conocimientos, experiencias y las últimas investigaciones 
                  para que tú, colega fonoaudiólogo, puedas llevar tu práctica al siguiente nivel. Creo firmemente en 
                  una <span class="font-bold text-pink-800">comunidad profesional sólida</span> y en el 
                  <span class="font-bold text-orange-800">aprendizaje colaborativo</span>.
                </p>
              </div>
            </div>

            <!-- Professional Stats -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <div 
                v-for="(info, index) in professionalDetails" 
                :key="index"
                class="group relative overflow-hidden bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                :class="info.borderColor"
              >
                <div class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300" :class="info.gradientBg"></div>
                <div class="relative">
                  <h3 class="font-black text-sm uppercase tracking-wide mb-2" :class="info.textColor">
                    {{ info.title }}
                  </h3>
                  <p class="text-gray-700 text-sm leading-relaxed">{{ info.content }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- International Experience Section -->
    <section
      class="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white relative overflow-hidden"
      aria-labelledby="international-heading"
    >
      <!-- Elementos decorativos -->
      <div class="absolute inset-0 opacity-10" aria-hidden="true">
        <div class="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-20 right-20 w-80 h-80 bg-pink-300 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <header class="text-center mb-12 lg:mb-16">
          <h2
            id="international-heading"
            class="text-3xl sm:text-4xl lg:text-5xl font-black mb-6"
          >
            Impacto
            <span class="text-yellow-300">Internacional</span>
          </h2>
          <div class="w-24 h-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full mb-8"></div>
          <p class="text-lg sm:text-xl lg:text-2xl max-w-4xl mx-auto text-purple-100 leading-relaxed">
            Formando profesionales de excelencia en
            <span class="font-bold text-white">7 países de Latinoamérica</span>,
            con reconocimiento en eventos internacionales de alto nivel.
          </p>
        </header>

        <!-- Imagen principal -->
        <div class="mb-12 lg:mb-16">
          <div class="relative group max-w-6xl mx-auto">
            <img
              src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
              alt="Carolina Henríquez con grupo de profesionales de fonoaudiología en evento internacional en Perú - Formación especializada en neurorehabilitación"
              class="w-full h-auto rounded-3xl shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent rounded-3xl"></div>
            <div class="absolute bottom-8 left-8 right-8">
              <div class="bg-white/95 backdrop-blur-md rounded-2xl px-6 py-5 shadow-2xl">
                <div class="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <div class="flex-1">
                    <p class="font-black text-gray-900 text-lg md:text-xl mb-2">
                      🎓 Evento Internacional - Escuela Peruana de Fonoaudiología
                    </p>
                    <p class="text-sm text-gray-600">
                      Formación especializada con profesionales de toda Latinoamérica comprometidos con la excelencia clínica
                    </p>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <span class="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">🏆 Certificación Internacional</span>
                    <span class="bg-green-400 text-green-900 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">🌎 7 Países</span>
                    <span class="bg-blue-400 text-blue-900 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">👥 +300 Profesionales</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 group">
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">🌎</div>
            <div class="text-3xl lg:text-4xl font-black text-yellow-300 mb-2">7</div>
            <p class="text-purple-100 text-sm lg:text-base">Países en Latinoamérica</p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 group">
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">👥</div>
            <div class="text-3xl lg:text-4xl font-black text-yellow-300 mb-2">300+</div>
            <p class="text-purple-100 text-sm lg:text-base">Profesionales Formados</p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 group">
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">🎓</div>
            <div class="text-3xl lg:text-4xl font-black text-yellow-300 mb-2">20+</div>
            <p class="text-purple-100 text-sm lg:text-base">Instituciones Aliadas</p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 group">
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">⭐</div>
            <div class="text-3xl lg:text-4xl font-black text-yellow-300 mb-2">98%</div>
            <p class="text-purple-100 text-sm lg:text-base">Satisfacción del Curso</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section
      class="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100"
      aria-labelledby="mission-heading"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header class="text-center mb-16 lg:mb-20">
          <h2 
            id="mission-heading"
            class="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6"
          >
            Nuestra 
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Misión
            </span>
          </h2>
          <div class="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
          <p class="text-lg sm:text-xl lg:text-2xl max-w-4xl mx-auto text-gray-600 leading-relaxed">
            Ser el <span class="font-bold text-purple-700">referente</span> en formación fonoaudiológica, 
            ofreciendo programas de <span class="font-bold text-pink-700">alta calidad</span> 
            que impulsen la <span class="font-bold text-indigo-700">excelencia clínica</span> 
            y la innovación en la práctica diaria.
          </p>
        </header>

        <!-- Values Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <article 
            v-for="(value, index) in values" 
            :key="index"
            class="group relative overflow-hidden bg-white p-8 lg:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
          >
            <!-- Efecto de fondo animado -->
            <div class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500" :class="value.gradientBg"></div>
            
            <!-- Contenido -->
            <div class="relative">
              <!-- Icono -->
              <div class="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl shadow-lg" :class="value.iconBg">
                <component :is="value.icon" class="w-8 h-8 text-white" />
              </div>
              
              <!-- Título -->
              <h3 class="text-2xl lg:text-3xl font-black mb-4 group-hover:scale-105 transition-transform duration-300" :class="value.titleColor">
                {{ value.title }}
              </h3>
              
              <!-- Descripción -->
              <p class="text-gray-600 leading-relaxed text-lg">{{ value.description }}</p>
              
              <!-- Decoración -->
              <div class="absolute top-4 right-4 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500" :class="value.decorationBg"></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 text-white relative overflow-hidden">
      <!-- Elementos decorativos -->
      <div class="absolute inset-0 opacity-20" aria-hidden="true">
        <div class="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-300 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      </div>
      
      <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight">
          ¿Listo para Transformar tu 
          <span class="block text-yellow-300">Práctica Profesional?</span>
        </h2>
        <p class="text-lg sm:text-xl lg:text-2xl mb-12 text-purple-100 leading-relaxed max-w-3xl mx-auto">
          Únete a nuestra comunidad de fonoaudiólogos comprometidos con la 
          <span class="font-bold text-white">excelencia</span> y la 
          <span class="font-bold text-yellow-300">innovación</span>.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-purple-700 transition-all duration-300 bg-white rounded-2xl hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-30 hover:scale-105 hover:shadow-2xl">
            <span class="relative flex items-center">
              Comenzar Mi Formación
              <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </button>
          
          <button class="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white border-2 border-white border-opacity-30 rounded-2xl hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-30 transition-all duration-300">
            Ver Programas
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, reactive } from 'vue'

// ===== CONFIGURACIÓN DE DATOS =====

// Información profesional principal
const profesionalInfo = reactive({
  name: 'Flga. Carolina Henríquez',
  experience: '11',
  specialties: ['neurorehabilitación', 'Fotobiomodulación', 'deglución'],
  workplaces: ['hospitales de alta complejidad', 'clínicas privadas especializadas', 'universidades reconocidas'],
  passion: 'desmitificar conceptos complejos, empoderar a otros profesionales e innovar en terapias basadas en evidencia'
})

// Configuración de imagen de perfil
const profileImage = ref('https://placehold.co/400x500/6A1B9A/ffffff?text=Foto+Profesional')
const profileImageAlt = ref('Carolina Henríquez, fonoaudióloga especialista en neurorehabilitación, disfagia y fotobiomodulación con 13+ años de experiencia clínica en Chile')

// ===== DATOS ESTRUCTURADOS =====

// Detalles profesionales con diseño Tailwind
const professionalDetails = reactive([
  {
    title: 'Especialización en:',
    content: profesionalInfo.specialties.join(', '),
    borderColor: 'border-purple-200',
    textColor: 'text-purple-700',
    gradientBg: 'from-purple-500 to-purple-600'
  },
  {
    title: 'Certificaciones:',
    content: 'Certificación Internacional en en Neurorehabilitación, Internveción Disfagia, Fotobiomodulación',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-700',
    gradientBg: 'from-pink-500 to-pink-600'
  },
  {
    title: 'Enfoque:',
    content: 'Basado en evidencia científica, práctico y centrado en resultados.',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-700',
    gradientBg: 'from-indigo-500 to-indigo-600'
  }
])

// Valores corporativos con sistema de diseño completo
const values = reactive([
  {
    title: 'Excelencia',
    description: 'Comprometidos con la calidad y la actualización constante en cada programa formativo que desarrollamos para la comunidad fonoaudiológica.',
    titleColor: 'text-pink-700',
    iconBg: 'bg-gradient-to-br from-pink-500 to-pink-600',
    gradientBg: 'from-pink-400 to-pink-500',
    decorationBg: 'bg-pink-300',
    icon: 'StarIcon'
  },
  {
    title: 'Innovación',
    description: 'Fomentamos la aplicación de nuevas técnicas, tecnologías emergentes y metodologías de vanguardia en el campo de la fonoaudiología.',
    titleColor: 'text-orange-700',
    iconBg: 'bg-gradient-to-br from-orange-500 to-orange-600',
    gradientBg: 'from-orange-400 to-orange-500',
    decorationBg: 'bg-orange-300',
    icon: 'LightBulbIcon'
  },
  {
    title: 'Comunidad',
    description: 'Creemos firmemente en el aprendizaje colaborativo, el apoyo mutuo y el crecimiento conjunto de toda nuestra profesión.',
    titleColor: 'text-purple-700',
    iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
    gradientBg: 'from-purple-400 to-purple-500',
    decorationBg: 'bg-purple-300',
    icon: 'UsersIcon'
  }
])

// ===== FUNCIONES UTILITARIAS =====

// Función de navegación suave optimizada
const scrollToContent = () => {
  const element = document.getElementById('main-content')
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest'
    })
  }
}

// ===== COMPONENTES DE ICONOS =====

// Icono de estrella para excelencia
const StarIcon = {
  template: `
    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full transition-transform duration-300 group-hover:scale-110">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  `
}

// Icono de bombilla para innovación
const LightBulbIcon = {
  template: `
    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full transition-transform duration-300 group-hover:scale-110">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z"/>
    </svg>
  `
}

// Icono de usuarios para comunidad
const UsersIcon = {
  template: `
    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full transition-transform duration-300 group-hover:scale-110">
      <path d="M16 7c0-2.76-2.24-5-5-5S6 4.24 6 7s2.24 5 5 5 5-2.24 5-5zm-5 3c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zm0 2c-3.31 0-6 2.69-6 6v2h12v-2c0-3.31-2.69-6-6-6z"/>
    </svg>
  `
}

// SEO Meta Tags
useSeoMeta({
  title: 'Sobre Nosotros - Carolina Henríquez | FONOCAROH Neurorehabilitación',
  description: 'Conoce a Carolina Henríquez, fonoaudióloga especialista con 13+ años de experiencia en neurorehabilitación. FONOCAROH líder en formación profesional desde 2014.',
  keywords: 'Carolina Henríquez, fonoaudióloga, neurorehabilitación, FONO CAROH, experiencia clínica, formación profesional, especialista deglución, fotobiomodulación',
  ogTitle: 'Carolina Henríquez - Fundadora FONOCAROH',
  ogDescription: 'Fonoaudióloga especialista con 13+ años de experiencia en neurorehabilitación. Líder en formación profesional y terapias innovadoras.',
  ogImage: '/img/instructors/carolina-henriquez.jpg',
  ogUrl: 'https://fonocaroh.com/about',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Carolina Henríquez - FONOCAROH',
  twitterDescription: 'Conoce la trayectoria de nuestra fundadora, especialista en neurorehabilitación con 13+ años de experiencia.',
})

// Structured Data - Person Schema
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Carolina Henríquez",
        "jobTitle": "Fonoaudióloga Especialista",
        "description": "Fonoaudióloga especialista en neurorehabilitación con más de 13 años de experiencia clínica y académica",
        "image": "https://fonocaroh.com/img/instructors/carolina-henriquez.jpg",
        "url": "https://fonocaroh.com/about",
        "sameAs": [
          "https://instagram.com/fonocaroh",
          "https://linkedin.com/in/carolina-henriquez-fonoaudiologia"
        ],
        "affiliation": {
          "@type": "Organization",
          "name": "FONOCAROH"
        },
        "alumniOf": {
          "@type": "Organization",
          "name": "Universidad Nacional de Chile"
        },
        "expertise": [
          "Neurorehabilitación",
          "Fotobiomodulación",
          "Evaluación de la Deglución",
          "Disfagia",
          "ELA",
          "Formación Profesional"
        ],
        "award": [
          "Especialista en Neurorehabilitación",
          "Certificación en Fotobiomodulación",
          "Investigadora Clínica"
        ]
      })
    }
  ]
})
</script>

<style scoped>
/* Sistema de diseño personalizado con Tailwind */

/* Animaciones personalizadas usando @apply cuando sea necesario */
@keyframes float {
  0%, 100% { 
    transform: translateY(0px);
  }
  50% { 
    transform: translateY(-20px);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

/* Clases personalizadas que extienden Tailwind */
.float-animation {
  animation: float 6s ease-in-out infinite;
}

.pulse-glow {
  animation: pulse-glow 4s ease-in-out infinite;
}

/* Mejoras de accesibilidad */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Focus states mejorados con Tailwind - CORREGIDO */
.focus-ring:focus-visible {
  outline: none;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.5);
  border-radius: 0.5rem;
}

/* Optimización de tipografía */
.text-balance {
  text-wrap: balance;
}

/* Utilidades personalizadas */
.backdrop-blur-xs {
  backdrop-filter: blur(2px);
}

/* Scroll suave mejorado */
html {
  scroll-behavior: smooth;
}

/* Mejoras de contraste para accesibilidad */
.high-contrast {
  color: #111827;
  background-color: #ffffff;
}

/* Estados de hover optimizados */
.hover-lift {
  transition: all 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-0.25rem);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Gradientes optimizados */
.gradient-text {
  background: linear-gradient(to right, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.gradient-border {
  background: linear-gradient(white, white) padding-box,
              linear-gradient(135deg, #8B5CF6, #EC4899) border-box;
  border: 2px solid transparent;
}

/* Efectos de glassmorphism con Tailwind - CORREGIDO */
.glass-effect {
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Animaciones de entrada */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-in {
  animation: slideInUp 0.6s ease-out forwards;
}

/* Responsive utilities adicionales */
@media (max-width: 640px) {
  .mobile-padding {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Estados de carga optimizados */
.loading-skeleton {
  background: linear-gradient(to right, #e5e7eb, #d1d5db, #e5e7eb);
  background-size: 2000px 100%;
  animation: shimmer 2s infinite linear;
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

/* Optimización de imágenes */
.image-optimized {
  width: 100%;
  height: auto;
  object-fit: cover;
  object-position: center;
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}

/* Variables CSS customizadas que complementan Tailwind */
:root {
  --shadow-elevation-low: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-elevation-medium: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-elevation-high: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
}

/* Utilidades adicionales para mejor compatibilidad */
.ring-purple-custom {
  box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.5);
}

.bg-white-80 {
  background-color: rgba(255, 255, 255, 0.8);
}

.bg-purple-30 {
  background-color: rgba(139, 92, 246, 0.3);
}

.bg-pink-30 {
  background-color: rgba(236, 72, 153, 0.3);
}

.border-white-30 {
  border-color: rgba(255, 255, 255, 0.3);
}
</style>




