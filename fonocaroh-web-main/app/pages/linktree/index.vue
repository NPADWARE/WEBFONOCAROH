<template>
  <div class="font-inter text-gray-800 leading-relaxed min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-pink-50 flex flex-col items-center py-8 sm:py-12 px-4 relative overflow-hidden">
    <!-- Animated Background Elements -->
    <div class="fixed inset-0 z-0 pointer-events-none">
      <div class="absolute top-20 left-10 w-20 h-20 bg-pink-300 rounded-full blur-xl animate-pulse opacity-30"></div>
      <div class="absolute top-40 right-20 w-32 h-32 bg-purple-300 rounded-full blur-2xl animate-pulse opacity-20" style="animation-delay: 1s"></div>
      <div class="absolute bottom-32 left-1/4 w-16 h-16 bg-pink-400 rounded-full blur-lg animate-pulse opacity-25" style="animation-delay: 0.5s"></div>
      <div class="absolute bottom-20 right-1/3 w-24 h-24 bg-purple-400 rounded-full blur-xl animate-pulse opacity-30" style="animation-delay: 1.5s"></div>
    </div>

    <div class="relative z-10 max-w-md w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 text-center border border-white/20">
      <!-- Seccion de Perfil -->
      <div class="mb-8">
        <div class="relative mb-6">
          <div class="w-32 h-32 rounded-full mx-auto bg-gradient-to-br from-pink-500 to-purple-600 p-1 shadow-2xl">
            <img :src="config.profileImage" :alt="config.title + ' Logo'"
              class="w-full h-full rounded-full object-cover bg-white p-2">
          </div>
          <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
        <div class="mb-6">
          <h1 class="text-2xl sm:text-3xl font-black mb-3 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {{ config.title }}
          </h1>
          <div class="text-lg sm:text-xl font-semibold text-purple-700 mb-2">
            {{ config.subtitle }}
          </div>
          <p class="text-base text-gray-600 leading-relaxed">
            {{ config.description }}
          </p>
        </div>
      </div>

      <!-- Dynamic content from Firestore -->
      <template v-if="useFirestoreLinks">
        <!-- Navigation links -->
        <div v-if="linksByCategory.navigation?.length" class="space-y-4 mb-8">
          <component
            v-for="link in linksByCategory.navigation"
            :key="link.id"
            :is="link.isExternal ? 'a' : 'NuxtLink'"
            v-bind="linkProps(link)"
            :target="link.isExternal ? '_blank' : undefined"
            :class="[
              'group block w-full px-6 py-4 rounded-2xl no-underline font-bold text-base sm:text-lg transition-all duration-500 ease-out text-white shadow-xl hover:-translate-y-2 hover:scale-105 relative overflow-hidden',
              link.gradient ? `bg-gradient-to-r ${link.gradient}` : 'bg-gradient-to-r from-pink-500 to-purple-600'
            ]"
          >
            <span class="relative z-10 flex items-center justify-center gap-2">
              <LinkIcon :icon="link.icon" />
              {{ link.title }}
            </span>
          </component>
        </div>

        <!-- Course links -->
        <div v-if="linksByCategory.course?.length" class="mb-8">
          <div class="space-y-4">
            <component
              v-for="link in linksByCategory.course"
              :key="link.id"
              :is="link.isExternal ? 'a' : 'NuxtLink'"
              v-bind="linkProps(link)"
              :target="link.isExternal ? '_blank' : undefined"
              class="block w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative group"
            >
              <div v-if="link.badge" class="absolute top-3 left-3 z-10 flex gap-2">
                <span :class="[
                  'text-white text-xs font-bold px-2 py-1 rounded-full',
                  getBadgeBgClass(link.badgeColor)
                ]">{{ link.badge }}</span>
              </div>
              <NuxtImg
                v-if="link.imageUrl"
                :src="link.imageUrl"
                :alt="link.title"
                class="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                format="webp"
                loading="lazy"
              />
              <div :class="[
                'p-4 text-white flex items-center justify-between',
                link.gradient ? `bg-gradient-to-r ${link.gradient}` : 'bg-gradient-to-r from-pink-600 to-purple-600'
              ]">
                <div>
                  <div class="text-sm font-bold mb-1">{{ link.title }}</div>
                  <div v-if="link.subtitle" class="text-xs opacity-80">{{ link.subtitle }}</div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0 ml-3">
                  <span v-if="link.price" class="bg-white text-pink-600 text-xs font-bold px-2 py-1 rounded-full">{{ link.price }}</span>
                  <span class="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-2 rounded-full transition-all duration-300 group-hover:bg-white group-hover:text-pink-600">
                    Ver Detalles
                  </span>
                </div>
              </div>
            </component>
          </div>
        </div>

        <!-- Social links -->
        <div v-if="linksByCategory.social?.length" class="mb-8">
          <h3 class="text-lg font-bold text-gray-800 mb-4 text-left">📱 {{ config.socialSectionTitle }}</h3>
          <div class="space-y-3">
            <a
              v-for="link in linksByCategory.social"
              :key="link.id"
              :href="link.url"
              target="_blank"
              :class="[
                'group block w-full px-6 py-3 rounded-xl no-underline font-semibold text-base transition-all duration-300 ease-in-out text-white shadow-lg hover:-translate-y-1 hover:shadow-xl',
                link.gradient ? `bg-gradient-to-r ${link.gradient}` : 'bg-gray-700'
              ]"
            >
              <span class="flex items-center justify-center gap-2">
                <LinkIcon :icon="link.icon" />
                {{ link.title }}
              </span>
            </a>
          </div>
        </div>

        <!-- Contact links -->
        <div v-if="linksByCategory.contact?.length">
          <h3 class="text-lg font-bold text-gray-800 mb-4 text-left">💬 {{ config.contactSectionTitle }}</h3>
          <div class="space-y-3">
            <component
              v-for="link in linksByCategory.contact"
              :key="link.id"
              :is="link.isExternal ? 'a' : 'NuxtLink'"
              v-bind="linkProps(link)"
              :target="link.isExternal ? '_blank' : undefined"
              :class="[
                'block w-full px-6 py-3 rounded-xl no-underline font-semibold text-base transition-all duration-300 ease-in-out text-white shadow-lg hover:-translate-y-1 hover:shadow-xl',
                link.gradient ? `bg-gradient-to-r ${link.gradient}` : 'bg-gradient-to-r from-gray-700 to-gray-800'
              ]"
            >
              <span class="flex items-center justify-center gap-2">
                <LinkIcon :icon="link.icon" />
                {{ link.title }}
              </span>
            </component>
          </div>
        </div>
      </template>

      <!-- Fallback: hardcoded content (used when Firestore is empty or unavailable) -->
      <template v-else>
        <!-- Seccion de Enlaces Principales -->
        <div class="space-y-4 mb-8">
          <NuxtLink to="/"
            class="group block w-full px-6 py-4 rounded-2xl no-underline font-bold text-base sm:text-lg transition-all duration-500 ease-out bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-xl hover:shadow-pink-500/50 hover:-translate-y-2 hover:scale-105 relative overflow-hidden">
            <span class="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            <span class="relative z-10 flex items-center justify-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              Visita Nuestra Web Principal
            </span>
          </NuxtLink>

          <NuxtLink to="/courses"
            class="group block w-full px-6 py-4 rounded-2xl no-underline font-bold text-base sm:text-lg transition-all duration-500 ease-out bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl hover:shadow-purple-500/50 hover:-translate-y-2 hover:scale-105 relative overflow-hidden">
            <span class="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            <span class="relative z-10 flex items-center justify-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
              Explora Nuestra Formacion
            </span>
          </NuxtLink>
        </div>

        <!-- Novedad del Mes -->
        <div class="mb-4">
          <NuxtLink to="/courses/rehabilitacion-deglucion-iii"
            class="block w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative group">
            <div class="absolute top-3 left-3 z-10 flex gap-2">
              <span class="bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">NOVEDAD</span>
              <span class="bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full">III EDICION</span>
            </div>
            <NuxtImg
              src="/img/cursos/deglucion/iii-edicion/rehabilitacion-deglucion-iii.png"
              alt="Rehabilitacion de la Deglucion III"
              class="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
              format="webp"
              loading="lazy"
            />
            <div class="bg-gradient-to-r from-pink-600 to-purple-600 p-4 text-white flex items-center justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="text-sm font-bold mb-1 truncate">Rehabilitacion de la Deglucion III</div>
                <div class="text-xs text-pink-100 truncate">El programa mas completo de Latinoamerica</div>
              </div>
              <div class="flex flex-col items-end gap-1 flex-shrink-0">
                <span class="bg-white text-pink-600 text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">$180.000 CLP</span>
                <span class="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-1 rounded-full transition-all duration-300 group-hover:bg-white group-hover:text-pink-600 whitespace-nowrap">
                  Ver Detalles
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- Curso Destacado -->
        <div class="mb-4">
          <NuxtLink to="/courses/rehabilitacion-disfagia"
            class="block w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative group">
            <div class="absolute top-3 left-3 z-10">
              <span class="bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">DESTACADO</span>
            </div>
            <NuxtImg
              src="/img/cursos/disfagia/rehabilitacion-deglucion-ii.png"
              alt="Rehabilitacion de la Deglucion II"
              class="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
              format="webp"
              loading="lazy"
            />
            <div class="bg-gradient-to-r from-pink-600 to-purple-600 p-4 text-white flex items-center justify-between">
              <div>
                <div class="text-sm font-bold mb-1">Rehabilitacion de la Deglucion II</div>
                <div class="text-xs text-pink-100">Estrategias avanzadas para evaluar y tratar disfagia</div>
              </div>
              <span class="flex-shrink-0 ml-3 bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-2 rounded-full transition-all duration-300 group-hover:bg-white group-hover:text-pink-600">
                Ver Detalles
              </span>
            </div>
          </NuxtLink>
        </div>

        <!-- Ebook Preventa -->
        <div class="mb-4">
          <NuxtLink to="/libro-fotobiomodulacion"
            class="block w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative group">
            <div class="absolute top-3 left-3 z-10">
              <span class="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">PREVENTA</span>
            </div>
            <NuxtImg
              src="/img/cursos/fotobiomodulacion/libro-portada.jpg"
              alt="Ebook Fotobiomodulacion en Fonoaudiologia"
              class="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
              format="webp"
              loading="lazy"
            />
            <div class="bg-gradient-to-r from-orange-600 to-amber-600 p-4 text-white flex items-center justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="text-sm font-bold mb-1 truncate">Ebook: Fotobiomodulacion en Fonoaudiologia</div>
                <div class="text-xs text-orange-100 truncate">Evidencia cientifica en 8 capitulos</div>
              </div>
              <div class="flex flex-col items-end gap-1 flex-shrink-0">
                <span class="bg-white text-orange-600 text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">Desde $35.000</span>
                <span class="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-1 rounded-full transition-all duration-300 group-hover:bg-white group-hover:text-orange-600 whitespace-nowrap">
                  Ver Detalles
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- Cursos Populares -->
        <div class="mb-8">
          <h3 class="text-lg font-bold text-gray-800 mb-4 text-left">🎓 Cursos Populares</h3>
          <div class="space-y-3">
            <NuxtLink to="/courses/especializacion-en-fotobiomodulacion"
              class="block w-full px-4 py-3 rounded-xl bg-gradient-to-r from-amber-100 to-orange-100 border-l-4 border-orange-500 text-left hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div class="text-sm font-semibold text-orange-700">Fotobiomodulacion</div>
              <div class="text-xs text-gray-600">Terapia laser especializada</div>
            </NuxtLink>

            <NuxtLink to="/courses/ebook-deglucion-disfagia"
              class="block w-full px-4 py-3 rounded-xl bg-gradient-to-r from-violet-100 to-purple-100 border-l-4 border-violet-500 text-left hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div class="text-sm font-semibold text-violet-700">E-book Deglucion</div>
              <div class="text-xs text-gray-600">Material digital especializado</div>
            </NuxtLink>
          </div>
        </div>

        <!-- Redes Sociales -->
        <div class="mb-8">
          <h3 class="text-lg font-bold text-gray-800 mb-4 text-left">📱 Siguenos</h3>
          <div class="space-y-3">
            <a href="https://youtube.com/@fonocaroh" target="_blank"
              class="group block w-full px-6 py-3 rounded-xl no-underline font-semibold text-base transition-all duration-300 ease-in-out bg-red-600 text-white shadow-lg hover:bg-red-700 hover:-translate-y-1 hover:shadow-xl">
              <span class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Canal de YouTube
              </span>
            </a>

            <a href="https://instagram.com/fonocaroh" target="_blank"
              class="group block w-full px-6 py-3 rounded-xl no-underline font-semibold text-base transition-all duration-300 ease-in-out bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white shadow-lg hover:from-pink-600 hover:via-red-600 hover:to-yellow-600 hover:-translate-y-1 hover:shadow-xl">
              <span class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.404-5.958 1.404-5.958s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
                Instagram
              </span>
            </a>
          </div>
        </div>

        <!-- Contacto -->
        <div>
          <h3 class="text-lg font-bold text-gray-800 mb-4 text-left">💬 Contacto</h3>
          <div class="space-y-3">
            <NuxtLink to="/contact"
              class="block w-full px-6 py-3 rounded-xl no-underline font-semibold text-base transition-all duration-300 ease-in-out bg-gradient-to-r from-gray-700 to-gray-800 text-white shadow-lg hover:from-gray-800 hover:to-gray-900 hover:-translate-y-1 hover:shadow-xl">
              <span class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                Contactanos
              </span>
            </NuxtLink>

            <NuxtLink to="/about"
              class="block w-full px-6 py-3 rounded-xl no-underline font-semibold text-base transition-all duration-300 ease-in-out bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg hover:from-teal-700 hover:to-cyan-700 hover:-translate-y-1 hover:shadow-xl">
              <span class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Conoce Mas Sobre Nosotros
              </span>
            </NuxtLink>
          </div>
        </div>
      </template>
    </div>

    <!-- Footer -->
    <div class="relative z-10 mt-8 text-center">
      <div class="max-w-md mx-auto px-4">
        <div class="text-xs text-gray-500 mb-4">
          <p class="mb-2">🌟 {{ config.footerText }}</p>
          <p>&copy; {{ config.footerYear }} {{ config.title }}. Todos los derechos reservados.</p>
        </div>

        <!-- Badges de confianza -->
        <div v-if="config.showBadges" class="flex justify-center items-center gap-4 mb-4">
          <div v-if="config.badgeLeft" class="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ config.badgeLeft }}
          </div>
          <div v-if="config.badgeRight" class="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ config.badgeRight }}
          </div>
        </div>

        <div class="text-xs text-gray-400">
          {{ config.footerBottom }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Disable default layout (no navbar/footer for linktree)
definePageMeta({
  layout: false
})

// SEO and Meta Tags
useSeoMeta({
  title: 'FONOCAROH - Enlaces Principales | Neurorehabilitacion',
  description: 'Accede rapidamente a nuestros cursos, recursos y redes sociales. FONOCAROH - Formacion de excelencia en neurorehabilitacion y fonoaudiologia.',
  ogTitle: 'FONOCAROH - Enlaces Principales',
  ogDescription: 'Formacion de excelencia en neurorehabilitacion y fonoaudiologia. Cursos especializados y recursos profesionales.',
  twitterCard: 'summary_large_image',
})

// Firestore links and config
const { activeLinks, linksByCategory, config, loadLinks, loadConfig } = useLinktree()
const useFirestoreLinks = ref(false)

onMounted(async () => {
  try {
    await Promise.all([loadLinks(), loadConfig()])
    if (activeLinks.value.length > 0) {
      useFirestoreLinks.value = true
    }
  } catch (err) {
    console.error('Error loading linktree from Firestore, using fallback:', err)
  }
})

const linkProps = (link) => {
  return link.isExternal ? { href: link.url } : { to: link.url }
}

const getBadgeBgClass = (color) => {
  const map = {
    pink: 'bg-pink-500',
    purple: 'bg-purple-500',
    cyan: 'bg-cyan-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    orange: 'bg-orange-500',
    blue: 'bg-blue-500'
  }
  return map[color] || 'bg-pink-500'
}

// LinkIcon component defined inline
const LinkIcon = {
  props: { icon: { type: String, default: '' } },
  template: `
    <svg v-if="icon === 'home'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
    <svg v-else-if="icon === 'book'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
    <svg v-else-if="icon === 'youtube'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    <svg v-else-if="icon === 'instagram'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
    <svg v-else-if="icon === 'mail'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
    <svg v-else-if="icon === 'phone'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
    <svg v-else-if="icon === 'info'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
    <svg v-else-if="icon === 'star'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
    <svg v-else-if="icon === 'link'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
  `
}
</script>

<style scoped>
/* Animaciones personalizadas */
@keyframes gradient-shift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 3s ease-in-out infinite;
}

/* Efecto de hover mas suave para moviles */
@media (hover: none) {
  .group:hover {
    transform: none;
  }
}

/* Mejoras para accesibilidad */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
