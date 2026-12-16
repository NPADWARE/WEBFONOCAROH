<template>
  <div class="p-8 max-w-5xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Seed de Cursos</h1>
      <p class="text-gray-600 mt-2">Selecciona los cursos que deseas cargar a Firestore.</p>
    </div>

    <!-- Loading check -->
    <div v-if="checking" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
      <p class="mt-4 text-gray-600">Verificando cursos existentes...</p>
    </div>

    <template v-else>
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-4 mb-6">
        <button @click="selectAll"
          class="text-sm text-blue-600 hover:text-blue-800 font-medium">
          Seleccionar todos los disponibles
        </button>
        <button @click="selectNone"
          class="text-sm text-gray-500 hover:text-gray-700 font-medium">
          Deseleccionar todos
        </button>
        <span class="text-sm text-gray-400 ml-auto">
          {{ selectedSlugs.length }} seleccionado{{ selectedSlugs.length !== 1 ? 's' : '' }}
        </span>
      </div>

      <!-- Course list -->
      <div class="space-y-3">
        <div
          v-for="course in coursesWithStatus"
          :key="course.slug"
          :class="[
            'flex items-center gap-4 p-4 rounded-lg border transition-colors',
            course.exists
              ? 'bg-gray-50 border-gray-200 opacity-60'
              : selectedSlugs.includes(course.slug)
                ? 'bg-blue-50 border-blue-300'
                : 'bg-white border-gray-200 hover:border-gray-300'
          ]"
        >
          <!-- Checkbox -->
          <input
            type="checkbox"
            :checked="selectedSlugs.includes(course.slug)"
            :disabled="course.exists"
            @change="toggleSelect(course.slug)"
            class="rounded text-blue-600 focus:ring-blue-500 h-5 w-5 flex-shrink-0"
          />

          <!-- Image preview -->
          <div class="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            <img v-if="course.imageUrl" :src="course.imageUrl" :alt="course.title" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2">
              <h3 class="text-sm font-semibold text-gray-900 truncate">{{ course.title }}</h3>
              <span v-if="course.badge"
                :class="['px-1.5 py-0.5 rounded text-[0.65rem] font-bold uppercase', getBadgeClasses(course.badgeColor)]">
                {{ course.badge }}
              </span>
            </div>
            <p class="text-xs text-gray-500 truncate mt-0.5">
              /courses/{{ course.slug }} · {{ course.category }} · {{ course.level }}
            </p>
          </div>

          <!-- Price -->
          <div class="text-right flex-shrink-0 hidden sm:block">
            <span class="text-sm font-semibold text-gray-700">
              {{ course.price ? `$${formatNumber(course.price)} ${course.currency}` : 'Gratis' }}
            </span>
          </div>

          <!-- Status -->
          <div class="flex-shrink-0">
            <span v-if="course.exists" class="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
              Ya existe
            </span>
            <span v-else-if="course.result === 'success'" class="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
              Cargado
            </span>
            <span v-else-if="course.result === 'error'" class="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full">
              Error
            </span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="mt-8 flex items-center gap-4">
        <button
          @click="seedSelected"
          :disabled="selectedSlugs.length === 0 || seeding"
          class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {{ seeding ? `Cargando ${current} de ${selectedSlugs.length}...` : `Cargar ${selectedSlugs.length} curso${selectedSlugs.length !== 1 ? 's' : ''}` }}
        </button>

        <NuxtLink to="/admin/cursos" class="text-sm text-gray-500 hover:text-gray-700 font-medium">
          Ir a Gestion de Cursos
        </NuxtLink>
      </div>

      <!-- Results -->
      <div v-if="seedDone" class="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
        <p class="text-green-700 font-semibold">
          Listo! {{ successCount }} curso{{ successCount !== 1 ? 's' : '' }} cargado{{ successCount !== 1 ? 's' : '' }}.
        </p>
        <ul v-if="seedErrors.length" class="mt-2 text-red-600 text-sm list-disc pl-5">
          <li v-for="(err, i) in seedErrors" :key="i">{{ err }}</li>
        </ul>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const { createCourse, getCourseBySlug } = useCourses()

const checking = ref(true)
const seeding = ref(false)
const seedDone = ref(false)
const current = ref(0)
const successCount = ref(0)
const seedErrors = ref([])
const selectedSlugs = ref([])

const coursesRaw = [
  {
    slug: 'rehabilitacion-deglucion-iii',
    title: 'Rehabilitacion de la Deglucion III Edicion',
    description: 'Tercera edicion del curso intensivo de rehabilitacion de la deglucion. 17 modulos especializados con enfoque practico y basado en evidencia.',
    price: 180000,
    originalPrice: 220000,
    currency: 'CLP',
    paymentUrl: 'https://sinaptya.com/checkout?courseId=5LAGH7L0Pwny7nq0194n',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/deglucion/iii-edicion/rehabilitacion-deglucion-iii.png',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '30 horas',
    level: 'avanzado',
    category: 'deglucion',
    featured: true,
    published: true,
    badge: 'III EDICION',
    badgeColor: 'blue'
  },
  {
    slug: 'curso-en-evaluacion-de-la-deglucion',
    title: 'Evaluacion de la Deglucion - Curso Especializado',
    description: 'Curso especializado en evaluacion clinica e instrumental de la deglucion, incluyendo videofluoroscopia y tecnicas avanzadas de diagnostico de disfagia.',
    price: 100,
    originalPrice: 130,
    currency: 'USD',
    paymentUrl: 'https://sinaptya.com/checkout?courseId=3NdDcRaFwXzOFumRKhph',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/deglucion/curso-especializacion-en-evaluacion-de-la-deglucion.jpg',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '30 horas',
    level: 'intermedio',
    category: 'deglucion',
    featured: true,
    published: true,
    badge: '',
    badgeColor: ''
  },
  {
    slug: 'rehabilitacion-disfagia',
    title: 'Rehabilitacion de la Deglucion - Tecnicas Avanzadas',
    description: 'Curso avanzado en rehabilitacion de la deglucion con tecnicas terapeuticas innovadoras. 35 horas de formacion especializada en ejercicios para disfagia.',
    price: 45,
    originalPrice: 70,
    currency: 'USD',
    paymentUrl: 'https://sinaptya.com/checkout?courseId=HmXYpwBssViID6oEDMxE',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/disfagia/rehabilitacion-deglucion-ii.png',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '35 horas',
    level: 'avanzado',
    category: 'deglucion',
    featured: false,
    published: true,
    badge: 'II EDICION',
    badgeColor: 'purple'
  },
  {
    slug: 'curso-avanzado-ela',
    title: 'Curso Avanzado en ELA - Especializacion en Deglucion y Traqueostomia',
    description: 'Curso especializado en Esclerosis Lateral Amiotrofica con enfoque en deglucion y manejo de traqueostomia. Formacion avanzada para profesionales de neurorehabilitacion.',
    price: 100,
    originalPrice: 130,
    currency: 'USD',
    paymentUrl: 'https://sinaptya.com/checkout?courseId=0TRF6Lk0BKSF0PtvYU7w',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/ela/portada-ela.png',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '40 horas',
    level: 'avanzado',
    category: 'neurorehabilitacion',
    featured: true,
    published: true,
    badge: '',
    badgeColor: ''
  },
  {
    slug: 'rehabilitacion-paralisis-facial',
    title: 'Rehabilitacion de la Paralisis Facial - Curso Intensivo Online',
    description: 'Curso intensivo de rehabilitacion de la paralisis facial con enfoque multidisciplinario: motricidad orofacial, terapia miofuncional, laser terapia y vendaje neuromuscular.',
    price: 55000,
    originalPrice: 70000,
    currency: 'CLP',
    paymentUrl: 'https://wa.link/fonocaroh-paralisis',
    enrollmentOpen: true,
    imageUrl: '',
    imageStoragePath: '',
    instructor: 'FONOCAROH',
    duration: '8 horas',
    level: 'avanzado',
    category: 'neurorehabilitacion',
    featured: false,
    published: true,
    badge: 'NUEVO',
    badgeColor: 'green'
  },
  {
    slug: 'especializacion-en-fotobiomodulacion',
    title: 'Especializacion en Fotobiomodulacion Aplicada a Fonoaudiologia',
    description: 'Curso avanzado de fotobiomodulacion (FBM) y laser terapia de baja intensidad para fonoaudiologos. Protocolos clinicos, dosimetria, aplicaciones en voz, disfagia, paralisis facial, dolor orofacial, tinnitus y oncologia.',
    price: 230000,
    originalPrice: 280000,
    currency: 'CLP',
    paymentUrl: 'https://sinaptya.com/checkout?courseId=L5xWEX5NkENLsDx3oJUX',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/fotobiomodulacion/curso-fotobiomodulacion.webp',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '25 horas',
    level: 'avanzado',
    category: 'fotobiomodulacion',
    featured: true,
    published: true,
    badge: '',
    badgeColor: ''
  },
  {
    slug: 'fotobiomodulacion-principiantes',
    title: 'Fotobiomodulacion para Principiantes - Curso Basico',
    description: 'Curso basico de introduccion a la fotobiomodulacion y terapia laser de baja intensidad. Disenado para principiantes sin experiencia previa.',
    price: 45,
    originalPrice: 65,
    currency: 'USD',
    paymentUrl: 'https://sinaptya.com/curso/fotobiomodulacin-para-principiantes',
    enrollmentOpen: true,
    imageUrl: '',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '12 horas',
    level: 'principiante',
    category: 'fotobiomodulacion',
    featured: false,
    published: true,
    badge: '',
    badgeColor: ''
  },
  {
    slug: 'curso-fotobiomodulacion-transcraneal',
    title: 'Fotobiomodulacion Transcraneal y Sistemica Aplicada a Fonoaudiologia',
    description: 'Curso intensivo avanzado de 9 horas en fotobiomodulacion transcraneal (tFBM) y sistemica (ILIB). Tecnicas de neuroplasticidad, sistema 10/20 y protocolos clinicos.',
    price: 0,
    originalPrice: 0,
    currency: 'CLP',
    paymentUrl: 'https://pay.hotmart.com/R101423093Q',
    enrollmentOpen: false,
    imageUrl: '/img/cursos/fotobiomodulacion/curso-fbm-transcraneana.png',
    imageStoragePath: '',
    instructor: 'Joel Valenzuela Cires',
    duration: '9 horas',
    level: 'avanzado',
    category: 'fotobiomodulacion',
    featured: false,
    published: true,
    badge: 'PRESENCIAL',
    badgeColor: 'orange'
  },
  {
    slug: 'laser-terapia-fonoaudiologia',
    title: 'Curso de Laser Terapia en Fonoaudiologia - Fotobiomodulacion Clinica',
    description: 'Curso presencial intensivo de 2 dias (16h) sobre laserterapia aplicada a fonoaudiologia. Fundamentos, indicaciones clinicas, protocolos y practica supervisada.',
    price: 120000,
    originalPrice: 150000,
    currency: 'CLP',
    paymentUrl: 'https://wa.link/fonocaroh-laser',
    enrollmentOpen: true,
    imageUrl: '',
    imageStoragePath: '',
    instructor: 'FONOCAROH',
    duration: '16 horas (2 dias)',
    level: 'intermedio',
    category: 'laser',
    featured: false,
    published: true,
    badge: 'PRESENCIAL',
    badgeColor: 'orange'
  },
  {
    slug: 'libera-tu-tiempo-con-ia',
    title: 'Libera tu Tiempo con IA - Curso para Profesionales de la Salud',
    description: 'Curso de inteligencia artificial para profesionales de la salud. 3 semanas de formacion practica para optimizar tu trabajo clinico con herramientas de IA.',
    price: 97,
    originalPrice: 150,
    currency: 'USD',
    paymentUrl: 'https://pay.hotmart.com/L103430048L',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/ia/POST SINAPTYA.png',
    imageStoragePath: '',
    instructor: 'FONOCAROH x bryruiz.tech',
    duration: '3 semanas',
    level: 'principiante',
    category: 'ia',
    featured: true,
    published: true,
    badge: 'NUEVO',
    badgeColor: 'green'
  },
  {
    slug: 'ebook-deglucion-disfagia',
    title: 'E-book Deglucion y Disfagia - Guia Completa PDF',
    description: 'Guia completa y actualizada para el abordaje profesional de la disfagia con protocolos, casos clinicos y evaluacion especializada. Mas de 200 paginas.',
    price: 35,
    originalPrice: 50,
    currency: 'USD',
    paymentUrl: 'https://pay.hotmart.com/B97386986Y?bid=1754949062160',
    enrollmentOpen: true,
    imageUrl: '/img/cursos/ebook/e-book.png',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '200+ paginas',
    level: 'intermedio',
    category: 'recursos',
    featured: false,
    published: true,
    badge: 'E-BOOK',
    badgeColor: 'blue'
  },
  {
    slug: 'pasantia-fonoaudiologia-adulto',
    title: 'Pasantia Clinica en Fonoaudiologia del Adulto',
    description: 'Pasantia clinica presencial en fonoaudiologia del adulto: 120 horas de practica supervisada en centro hospitalario en Concepcion, Chile.',
    price: 0,
    originalPrice: 0,
    currency: 'CLP',
    paymentUrl: '',
    enrollmentOpen: false,
    imageUrl: '/img/cursos/pasantia/portada-pasantia.png',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez',
    duration: '120 horas',
    level: 'avanzado',
    category: 'deglucion',
    featured: false,
    published: true,
    badge: 'PRESENCIAL',
    badgeColor: 'orange'
  },
  {
    slug: 'neurofotobiomodulacion',
    title: 'Inmersion en Neurofotobiomodulacion — Certificacion Interdisciplinaria 2026',
    description: 'La primera inmersion clinica latinoamericana en fotobiomodulacion. 3 dias de formacion intensiva con Carolina Henriquez y Carlos Charone Jr. Online en vivo.',
    price: 500000,
    originalPrice: 600000,
    currency: 'CLP',
    paymentUrl: 'https://wa.me/56942614585?text=Hola%2C%20quiero%20inscribirme%20en%20la%20Inmersi%C3%B3n%20en%20Neurofotobiomodulaci%C3%B3n',
    enrollmentOpen: true,
    imageUrl: '/img/neurofotobiomodulacion/demo-butterfly.jpeg',
    imageStoragePath: '',
    instructor: 'Carolina Henriquez & Carlos Charone Jr.',
    duration: '3 dias (19-21 Nov 2026)',
    level: 'avanzado',
    category: 'fotobiomodulacion',
    featured: true,
    published: true,
    badge: 'NUEVO',
    badgeColor: 'green'
  }
]

// Reactive list with existence status and result tracking
const coursesWithStatus = reactive(coursesRaw.map(c => ({ ...c, exists: false, result: null })))

const formatNumber = (n) => new Intl.NumberFormat('es-CL').format(n)

const getBadgeClasses = (color) => {
  const map = {
    green: 'bg-green-500 text-white',
    blue: 'bg-blue-500 text-white',
    yellow: 'bg-yellow-500 text-black',
    purple: 'bg-purple-500 text-white',
    red: 'bg-red-500 text-white',
    orange: 'bg-orange-500 text-white',
    pink: 'bg-pink-500 text-white'
  }
  return map[color] || 'bg-gray-500 text-white'
}

const toggleSelect = (slug) => {
  const idx = selectedSlugs.value.indexOf(slug)
  if (idx === -1) {
    selectedSlugs.value.push(slug)
  } else {
    selectedSlugs.value.splice(idx, 1)
  }
}

const selectAll = () => {
  selectedSlugs.value = coursesWithStatus.filter(c => !c.exists && c.result !== 'success').map(c => c.slug)
}

const selectNone = () => {
  selectedSlugs.value = []
}

// Check which courses already exist in Firestore
const checkExisting = async () => {
  checking.value = true
  for (const course of coursesWithStatus) {
    try {
      const existing = await getCourseBySlug(course.slug)
      course.exists = !!existing
    } catch {
      course.exists = false
    }
  }
  // Pre-select all available
  selectedSlugs.value = coursesWithStatus.filter(c => !c.exists).map(c => c.slug)
  checking.value = false
}

const seedSelected = async () => {
  seeding.value = true
  seedDone.value = false
  current.value = 0
  successCount.value = 0
  seedErrors.value = []

  const toSeed = coursesWithStatus.filter(c => selectedSlugs.value.includes(c.slug))

  for (const course of toSeed) {
    current.value++
    try {
      const { exists, result, ...data } = course
      await createCourse(data)
      course.result = 'success'
      course.exists = true
      successCount.value++
    } catch (err) {
      course.result = 'error'
      seedErrors.value.push(`${course.title}: ${err.message}`)
    }
  }

  // Remove seeded from selection
  selectedSlugs.value = selectedSlugs.value.filter(s => {
    const c = coursesWithStatus.find(x => x.slug === s)
    return c && !c.exists && c.result !== 'success'
  })

  seeding.value = false
  seedDone.value = true
}

onMounted(() => {
  checkExisting()
})

definePageMeta({
  layout: 'admin',
  middleware: 'admin'
})
</script>
