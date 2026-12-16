<template>
  <div>
    <!-- Loading -->
    <div v-if="loading" class="min-h-screen flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando curso...</p>
      </div>
    </div>

    <!-- 404 -->
    <div v-else-if="!course" class="min-h-screen flex items-center justify-center bg-gray-50">
      <div class="text-center max-w-md mx-auto px-4">
        <h1 class="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Curso no encontrado</h2>
        <p class="text-gray-600 mb-6">El curso que buscas no existe o fue removido.</p>
        <NuxtLink to="/courses" class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
          Ver todos los cursos
        </NuxtLink>
      </div>
    </div>

    <!-- Course Content -->
    <div v-else>
      <!-- HERO -->
      <section v-if="sections.hero" class="relative overflow-hidden">
        <div :class="['bg-gradient-to-r min-h-[500px] flex items-center', heroGradientClasses]">
          <div class="absolute inset-0 bg-black/20"></div>
          <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div v-if="course.badge" class="mb-4">
                  <span :class="['inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider', badgeClasses]">
                    {{ course.badge }}
                  </span>
                </div>
                <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  {{ course.title }}
                </h1>
                <p v-if="course.subtitle" class="text-xl text-white/90 mb-6">
                  {{ course.subtitle }}
                </p>
                <p v-if="course.description" class="text-lg text-white/80 mb-8 max-w-xl">
                  {{ course.description }}
                </p>

                <!-- Stats -->
                <div class="flex flex-wrap gap-6 mb-8">
                  <div v-if="course.duration" class="flex items-center gap-2 text-white/90">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span>{{ course.duration }}</span>
                  </div>
                  <div v-if="course.format" class="flex items-center gap-2 text-white/90">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                    </svg>
                    <span>{{ course.format }}</span>
                  </div>
                  <div v-if="course.level" class="flex items-center gap-2 text-white/90">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    <span class="capitalize">{{ course.level }}</span>
                  </div>
                </div>

                <!-- CTA buttons -->
                <div class="flex flex-wrap gap-4">
                  <a v-if="primaryCtaUrl" :href="primaryCtaUrl" target="_blank" rel="noopener"
                    class="inline-block bg-white text-gray-900 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
                    {{ course.ctaText || 'Inscribirse Ahora' }}
                  </a>
                  <a v-if="course.paymentUrl && course.ctaUrl && course.paymentUrl !== course.ctaUrl"
                    :href="course.paymentUrl" target="_blank" rel="noopener"
                    class="inline-block border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors">
                    Ir al Pago
                  </a>
                </div>
              </div>

              <!-- Hero Image -->
              <div v-if="course.imageUrl" class="hidden lg:block">
                <img :src="course.imageUrl" :alt="course.title"
                  class="rounded-2xl shadow-2xl w-full max-h-[400px] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BENEFITS -->
      <section v-if="sections.benefits && course.benefits?.length" class="py-16 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
            Beneficios del Curso
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div v-for="(benefit, i) in course.benefits" :key="i"
              class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ benefit.title }}</h3>
              <p class="text-gray-600">{{ benefit.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- MODULES -->
      <section v-if="sections.modules && course.modules?.length" class="py-16 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-bold text-center text-gray-900 mb-4">
            Contenido del Curso
          </h2>
          <p class="text-center text-gray-600 mb-12">
            {{ course.modules.length }} modulos de formacion
          </p>

          <div class="space-y-4">
            <div v-for="(mod, i) in course.modules" :key="i"
              class="border border-gray-200 rounded-xl overflow-hidden">
              <button @click="toggleModule(i)"
                class="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                <div class="flex items-center gap-4">
                  <span class="flex-shrink-0 w-10 h-10 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center font-bold text-sm">
                    {{ i + 1 }}
                  </span>
                  <div>
                    <h3 class="font-semibold text-gray-900">{{ mod.title }}</h3>
                    <p v-if="mod.description" class="text-sm text-gray-500 mt-0.5">{{ mod.description }}</p>
                  </div>
                </div>
                <svg :class="['w-5 h-5 text-gray-400 transition-transform', openModules.includes(i) ? 'rotate-180' : '']"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              <div v-show="openModules.includes(i)" class="border-t border-gray-200 p-5 bg-gray-50">
                <div class="flex gap-6">
                  <div class="flex-1">
                    <ul v-if="mod.topics?.length" class="space-y-2">
                      <li v-for="(topic, ti) in mod.topics" :key="ti" class="flex items-start gap-2">
                        <svg class="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                        </svg>
                        <span class="text-gray-700">{{ topic }}</span>
                      </li>
                    </ul>
                  </div>
                  <img v-if="mod.imageSrc" :src="mod.imageSrc" :alt="mod.title"
                    class="w-32 h-24 object-cover rounded-lg hidden md:block" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- INSTRUCTORS -->
      <section v-if="sections.instructors && course.instructors?.length" class="py-16 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
            {{ course.instructors.length === 1 ? 'Docente' : 'Docentes' }}
          </h2>

          <div :class="[
            'grid gap-8',
            course.instructors.length === 1 ? 'max-w-lg mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          ]">
            <div v-for="(instructor, i) in course.instructors" :key="i"
              class="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div v-if="instructor.imageUrl" class="h-64 overflow-hidden">
                <img :src="instructor.imageUrl" :alt="instructor.name"
                  class="w-full h-full object-cover" />
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900">{{ instructor.name }}</h3>
                <p v-if="instructor.title" class="text-blue-600 font-medium mb-3">{{ instructor.title }}</p>
                <p v-if="instructor.bio" class="text-gray-600 text-sm mb-4">{{ instructor.bio }}</p>
                <div v-if="instructor.specialties?.length" class="flex flex-wrap gap-2">
                  <span v-for="(spec, si) in instructor.specialties" :key="si"
                    class="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium">
                    {{ spec }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ENROLLMENT CTA -->
      <section v-if="sections.enrollment" class="py-20 bg-white">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Inscribete Ahora
          </h2>
          <p v-if="course.enrollmentOpen" class="text-gray-600 mb-8 text-lg">
            Asegura tu lugar en este curso y lleva tu practica profesional al siguiente nivel.
          </p>

          <!-- Price -->
          <div class="mb-8">
            <div v-if="course.originalPrice && course.originalPrice > course.price" class="mb-2">
              <span class="text-gray-400 line-through text-xl">
                ${{ formatNumber(course.originalPrice) }} {{ course.currency }}
              </span>
            </div>
            <div class="text-5xl font-bold text-gray-900">
              ${{ formatNumber(course.price) }}
              <span class="text-lg font-normal text-gray-500">{{ course.currency }}</span>
            </div>
          </div>

          <a v-if="course.enrollmentOpen && primaryCtaUrl"
            :href="primaryCtaUrl" target="_blank" rel="noopener"
            :class="['inline-block font-bold py-4 px-12 rounded-xl text-lg transition-all shadow-lg hover:shadow-xl bg-gradient-to-r', heroGradientClasses, 'text-white']">
            {{ course.ctaText || 'Inscribirse Ahora' }}
          </a>

        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const route = useRoute()

// Fetch server-side (SSR + hydration) so crawlers, bots and social-link
// previews get the real course title/description/image instead of a
// "Cargando curso..." placeholder and generic site-wide meta tags.
const { data: course } = await useAsyncData(
  `course-${route.params.slug}`,
  () => $fetch(`/api/courses/${route.params.slug}`).catch(() => null)
)

const loading = ref(false)
const openModules = ref([])

if (course.value) {
  useSeoMeta({
    title: course.value.seo?.metaTitle || course.value.title,
    ogTitle: course.value.seo?.metaTitle || course.value.title,
    description: course.value.seo?.metaDescription || course.value.description,
    ogDescription: course.value.seo?.metaDescription || course.value.description,
    ogImage: course.value.imageUrl || undefined
  })
}

const gradientMap = {
  'purple-pink': 'from-purple-700 via-purple-600 to-pink-600',
  'amber-orange': 'from-amber-600 via-orange-500 to-red-500',
  'blue-cyan': 'from-blue-700 via-blue-600 to-cyan-500',
  'teal-green': 'from-teal-600 via-emerald-500 to-green-500',
  'rose-fuchsia': 'from-rose-600 via-pink-500 to-fuchsia-500',
  'indigo-purple': 'from-indigo-700 via-violet-600 to-purple-500',
  'slate-gray': 'from-slate-700 via-slate-600 to-gray-500',
  'cyan-blue': 'from-cyan-600 via-sky-500 to-blue-500'
}

const sections = computed(() => ({
  hero: course.value?.visibleSections?.hero !== false,
  benefits: course.value?.visibleSections?.benefits !== false,
  modules: course.value?.visibleSections?.modules !== false,
  instructors: course.value?.visibleSections?.instructors !== false,
  enrollment: course.value?.visibleSections?.enrollment !== false
}))

const heroGradientClasses = computed(() => {
  const key = course.value?.heroGradient
  return gradientMap[key] || 'from-purple-700 via-purple-600 to-pink-600'
})

const badgeClasses = computed(() => {
  const colorMap = {
    green: 'bg-green-500 text-white',
    blue: 'bg-blue-500 text-white',
    yellow: 'bg-yellow-500 text-black',
    purple: 'bg-purple-500 text-white',
    red: 'bg-red-500 text-white',
    orange: 'bg-orange-500 text-white',
    pink: 'bg-pink-500 text-white'
  }
  return colorMap[course.value?.badgeColor] || 'bg-white/20 text-white'
})

const primaryCtaUrl = computed(() => {
  return course.value?.ctaUrl || course.value?.paymentUrl || ''
})

const formatNumber = (num) => {
  if (!num) return '0'
  return new Intl.NumberFormat('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(num)
}

const toggleModule = (index) => {
  const i = openModules.value.indexOf(index)
  if (i === -1) {
    openModules.value.push(index)
  } else {
    openModules.value.splice(i, 1)
  }
}

definePageMeta({
  layout: 'default'
})
</script>
