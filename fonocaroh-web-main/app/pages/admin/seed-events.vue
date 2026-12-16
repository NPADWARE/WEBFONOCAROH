<template>
  <div class="p-8 max-w-5xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Seed de Eventos</h1>
      <p class="text-gray-600 mt-2">Selecciona los eventos que deseas cargar a Firestore.</p>
    </div>

    <!-- Loading check -->
    <div v-if="checking" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto"></div>
      <p class="mt-4 text-gray-600">Verificando eventos existentes...</p>
    </div>

    <template v-else>
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-4 mb-6">
        <button @click="selectAll" class="text-sm text-purple-600 hover:text-purple-800 font-medium">
          Seleccionar todos los disponibles
        </button>
        <button @click="selectNone" class="text-sm text-gray-500 hover:text-gray-700 font-medium">
          Deseleccionar todos
        </button>
        <span class="text-sm text-gray-400 ml-auto">
          {{ selectedIds.length }} seleccionado{{ selectedIds.length !== 1 ? 's' : '' }}
        </span>
      </div>

      <!-- Event list -->
      <div class="space-y-3">
        <div
          v-for="(ev, idx) in eventsWithStatus"
          :key="idx"
          :class="[
            'flex items-center gap-4 p-4 rounded-lg border transition-colors',
            ev.exists
              ? 'bg-gray-50 border-gray-200 opacity-60'
              : selectedIds.includes(idx)
                ? 'bg-purple-50 border-purple-300'
                : 'bg-white border-gray-200 hover:border-gray-300'
          ]"
        >
          <input
            type="checkbox"
            :checked="selectedIds.includes(idx)"
            :disabled="ev.exists"
            @change="toggleSelect(idx)"
            class="rounded text-purple-600 focus:ring-purple-500 h-5 w-5 flex-shrink-0"
          />

          <!-- Image preview -->
          <div class="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            <img v-if="ev.imageUrl" :src="ev.imageUrl" :alt="ev.title" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <h3 class="text-sm font-semibold text-gray-900 truncate">{{ ev.title }}</h3>
            <p class="text-xs text-gray-500 mt-0.5">
              {{ ev.location.city }}, {{ ev.location.country }} · {{ ev.role }} · {{ ev.dates.label }}
            </p>
          </div>

          <!-- Status badge -->
          <div class="flex-shrink-0">
            <span v-if="ev.exists" class="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
              Ya existe
            </span>
            <span v-else-if="ev.result === 'success'" class="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
              Cargado
            </span>
            <span v-else-if="ev.result === 'error'" class="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full">
              Error
            </span>
            <span v-else :class="['text-xs font-medium px-2 py-1 rounded-full', ev.isPast ? 'bg-gray-100 text-gray-600' : 'bg-green-50 text-green-700']">
              {{ ev.isPast ? 'Pasado' : 'Proximo' }}
            </span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="mt-8 flex items-center gap-4">
        <button
          @click="seedSelected"
          :disabled="selectedIds.length === 0 || seeding"
          class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {{ seeding ? `Cargando ${current} de ${selectedIds.length}...` : `Cargar ${selectedIds.length} evento${selectedIds.length !== 1 ? 's' : ''}` }}
        </button>

        <NuxtLink to="/admin/eventos" class="text-sm text-gray-500 hover:text-gray-700 font-medium">
          Ir a Gestion de Eventos
        </NuxtLink>
      </div>

      <!-- Results -->
      <div v-if="seedDone" class="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
        <p class="text-green-700 font-semibold">
          Listo! {{ successCount }} evento{{ successCount !== 1 ? 's' : '' }} cargado{{ successCount !== 1 ? 's' : '' }}.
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

const { createEvent, loadEvents, events: existingEvents } = useEvents()

const checking = ref(true)
const seeding = ref(false)
const seedDone = ref(false)
const current = ref(0)
const successCount = ref(0)
const seedErrors = ref([])
const selectedIds = ref([])

const eventsRaw = [
  {
    title: 'Laserterapia en Fonoaudiologia — Curso Presencial Argentina 2026',
    description: 'Curso presencial intensivo de 2 dias sobre laserterapia aplicada a fonoaudiologia. Conceptos basicos, patologias, disfagia, oncologia, cirugia ortognatica, dolor orofacial, paralisis facial, casos clinicos y practica con laser.',
    location: {
      city: 'Buenos Aires',
      country: 'Argentina',
      venue: 'Sede ADAF'
    },
    dates: {
      startDate: new Date('2026-05-23'),
      endDate: new Date('2026-05-24'),
      label: '23-24 Mayo 2026'
    },
    organizer: 'ADAF (Asociacion de Asistentes Fonoaudiologos)',
    role: 'Conferencista',
    imageUrl: '/img/internacional/ponencia-argentina-2026.png',
    imageStoragePath: '',
    contactLink: 'https://wa.me/56942614585?text=Hola!%20Quiero%20informacion%20sobre%20el%20curso%20presencial%20en%20Argentina.',
    targetAudience: 'Fonoaudiologos, Licenciados en Fonoaudiologia, Estudiantes Avanzados',
    content: [
      'Conceptos Basicos y Patologias en Laserterapia',
      'Laser y Disfagia',
      'Laser y Oncologia',
      'Laser y Cirugia Ortognatica',
      'Laser y Dolor Orofacial',
      'Laser y Paralisis Facial',
      'Casos Clinicos',
      'Practica con Laser'
    ],
    sponsors: [],
    featured: true,
    published: true,
    isPast: new Date('2026-05-24') < new Date()
  },
  {
    title: 'Evento Internacional — Escuela Peruana de Fonoaudiologia',
    description: 'Participacion como conferencista invitada en la Escuela Peruana de Fonoaudiologia. Formacion especializada en laserterapia y neurorehabilitacion con profesionales de toda Latinoamerica.',
    location: {
      city: 'Lima',
      country: 'Peru',
      venue: 'Escuela Peruana de Fonoaudiologia'
    },
    dates: {
      startDate: new Date('2025-11-15'),
      label: 'Noviembre 2025'
    },
    organizer: 'Escuela Peruana de Fonoaudiologia',
    role: 'Conferencista',
    imageUrl: '/img/internacional/carolina-henriquez-evento-internacional-peru-conferencista.jpg',
    imageStoragePath: '',
    contactLink: '',
    targetAudience: 'Fonoaudiologos y profesionales de salud de Latinoamerica',
    content: [
      'Laserterapia aplicada a fonoaudiologia',
      'Neurorehabilitacion clinica'
    ],
    sponsors: [],
    featured: true,
    published: true,
    isPast: true
  }
]

const eventsWithStatus = reactive(eventsRaw.map(e => ({ ...e, exists: false, result: null })))

const toggleSelect = (idx) => {
  const i = selectedIds.value.indexOf(idx)
  if (i === -1) {
    selectedIds.value.push(idx)
  } else {
    selectedIds.value.splice(i, 1)
  }
}

const selectAll = () => {
  selectedIds.value = eventsWithStatus
    .map((e, i) => (!e.exists && e.result !== 'success') ? i : null)
    .filter(i => i !== null)
}

const selectNone = () => {
  selectedIds.value = []
}

// Check if events already exist by matching title
const checkExisting = async () => {
  checking.value = true
  await loadEvents()
  const existingTitles = existingEvents.value.map(e => e.title.toLowerCase())
  for (const ev of eventsWithStatus) {
    ev.exists = existingTitles.includes(ev.title.toLowerCase())
  }
  selectedIds.value = eventsWithStatus
    .map((e, i) => !e.exists ? i : null)
    .filter(i => i !== null)
  checking.value = false
}

const seedSelected = async () => {
  seeding.value = true
  seedDone.value = false
  current.value = 0
  successCount.value = 0
  seedErrors.value = []

  const toSeed = selectedIds.value.map(i => eventsWithStatus[i])

  for (const ev of toSeed) {
    current.value++
    try {
      const { exists, result, isPast, ...data } = ev
      // Remove the label helper from dates before saving
      const cleanData = {
        ...data,
        dates: {
          startDate: data.dates.startDate,
          ...(data.dates.endDate && { endDate: data.dates.endDate })
        }
      }
      await createEvent(cleanData)
      ev.result = 'success'
      ev.exists = true
      successCount.value++
    } catch (err) {
      ev.result = 'error'
      seedErrors.value.push(`${ev.title}: ${err.message}`)
    }
  }

  selectedIds.value = selectedIds.value.filter(i => {
    const e = eventsWithStatus[i]
    return !e.exists && e.result !== 'success'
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
