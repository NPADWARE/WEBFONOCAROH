<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Gestion de Eventos</h1>
      <p class="text-gray-600 mt-2">Administra eventos internacionales y congresos</p>
    </div>

    <div class="max-w-7xl mx-auto">
      <!-- Boton Agregar -->
      <div class="mb-8">
        <button
          @click="openCreateModal"
          class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          + Agregar Nuevo Evento
        </button>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando eventos...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="events.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay eventos aun</h3>
        <p class="text-gray-600 mb-6">Comienza agregando tu primer evento internacional</p>
        <button @click="openCreateModal" class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
          Agregar Primer Evento
        </button>
      </div>

      <!-- Events Table -->
      <div v-else class="bg-white rounded-lg shadow-lg overflow-hidden">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imagen</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titulo</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicacion</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="event in events" :key="event.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <img
                  v-if="event.imageUrl"
                  :src="event.imageUrl"
                  :alt="event.title"
                  class="h-12 w-16 rounded-lg object-cover"
                />
                <div v-else class="h-12 w-16 rounded-lg bg-gray-200 flex items-center justify-center">
                  <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-900">{{ event.title }}</div>
                <div class="text-sm text-gray-500 truncate max-w-xs">{{ event.description }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ event.location?.city }}</div>
                <div class="text-sm text-gray-500">{{ event.location?.country }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatEventDate(event) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                  {{ event.role }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-col gap-1">
                  <span :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full inline-block text-center',
                    isUpcoming(event)
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-600'
                  ]">
                    {{ isUpcoming(event) ? 'Proximo' : 'Realizado' }}
                  </span>
                  <span :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full inline-block text-center',
                    event.published
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  ]">
                    {{ event.published ? 'Publicado' : 'Borrador' }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                <div class="flex items-center justify-center gap-2">
                  <button @click="openEditModal(event)" class="text-indigo-600 hover:text-indigo-900">
                    Editar
                  </button>
                  <button
                    @click="togglePublish(event)"
                    :class="event.published ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'"
                  >
                    {{ event.published ? 'Ocultar' : 'Publicar' }}
                  </button>
                  <button @click="confirmDelete(event)" class="text-red-600 hover:text-red-900">
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Crear/Editar Evento -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <h2 class="text-2xl font-bold mb-6">
            {{ editingEvent ? 'Editar Evento' : 'Nuevo Evento' }}
          </h2>

          <form @submit.prevent="saveEvent" class="space-y-6">
            <!-- Info basica -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">Titulo *</label>
                <input v-model="form.title" type="text" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>

              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">Descripcion *</label>
                <textarea v-model="form.description" rows="3" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Ciudad *</label>
                <input v-model="form.location.city" type="text" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Pais *</label>
                <input v-model="form.location.country" type="text" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Sede/Venue</label>
                <input v-model="form.location.venue" type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Organizador *</label>
                <input v-model="form.organizer" type="text" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Fecha Inicio *</label>
                <input v-model="form.startDateStr" type="date" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Fecha Fin</label>
                <input v-model="form.endDateStr" type="date"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Rol *</label>
                <select v-model="form.role" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500">
                  <option value="Docente">Docente</option>
                  <option value="Ponente">Ponente</option>
                  <option value="Conferencista">Conferencista</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Link de contacto</label>
                <input v-model="form.contactLink" type="url"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Publico objetivo</label>
                <input v-model="form.targetAudience" type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>

            <!-- Content topics -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Temas/Contenido (uno por linea)</label>
              <textarea v-model="contentText" rows="3" placeholder="Tema 1&#10;Tema 2&#10;Tema 3"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
            </div>

            <!-- Sponsors -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Auspiciadores (separados por coma)</label>
              <input v-model="sponsorsText" type="text" placeholder="ADOAUDIO, CENAD, GECEAD"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
            </div>

            <!-- Image upload -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Imagen del Evento</label>
              <div class="flex items-center gap-4">
                <div v-if="imagePreview || form.imageUrl" class="w-32 h-20 rounded-lg overflow-hidden bg-gray-100">
                  <img :src="imagePreview || form.imageUrl" class="w-full h-full object-cover" />
                </div>
                <div>
                  <input type="file" accept="image/*" @change="handleImageSelect" ref="fileInput"
                    class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" />
                  <div v-if="imageUploading" class="mt-2">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-purple-600 h-2 rounded-full transition-all" :style="{ width: imageProgress + '%' }"></div>
                    </div>
                    <span class="text-xs text-gray-500">{{ Math.round(imageProgress) }}%</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Options -->
            <div class="flex items-center gap-6">
              <label class="flex items-center">
                <input v-model="form.featured" type="checkbox" class="rounded text-purple-600 focus:ring-purple-500" />
                <span class="ml-2 text-sm text-gray-700">Evento destacado</span>
              </label>
              <label class="flex items-center">
                <input v-model="form.published" type="checkbox" class="rounded text-purple-600 focus:ring-purple-500" />
                <span class="ml-2 text-sm text-gray-700">Publicado</span>
              </label>
            </div>

            <!-- Buttons -->
            <div class="flex justify-end gap-4 pt-6 border-t">
              <button type="button" @click="closeModal"
                class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                Cancelar
              </button>
              <button type="submit" :disabled="saving"
                class="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50">
                {{ saving ? 'Guardando...' : 'Guardar Evento' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation -->
    <div v-if="showDeleteConfirm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-md w-full p-6">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Confirmar Eliminacion</h3>
        <p class="text-gray-600 mb-6">
          Estas seguro de que deseas eliminar el evento "{{ deletingEvent?.title }}"? Esta accion no se puede deshacer.
        </p>
        <div class="flex justify-end gap-4">
          <button @click="showDeleteConfirm = false"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Cancelar
          </button>
          <button @click="executeDelete" :disabled="saving"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50">
            {{ saving ? 'Eliminando...' : 'Eliminar' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Timestamp } from 'firebase/firestore'

const {
  events,
  loading,
  error,
  loadEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  uploadEventImage,
  isUpcoming,
  formatEventDate
} = useEvents()

const { uploadImage: uploadImg, uploading: imageUploading, uploadProgress: imageProgress } = useImageUpload()

const showModal = ref(false)
const showDeleteConfirm = ref(false)
const saving = ref(false)
const editingEvent = ref(null)
const deletingEvent = ref(null)
const selectedFile = ref(null)
const imagePreview = ref(null)
const fileInput = ref(null)

const getDefaultForm = () => ({
  title: '',
  description: '',
  location: { city: '', country: '', venue: '' },
  organizer: '',
  role: 'Docente',
  startDateStr: '',
  endDateStr: '',
  contactLink: '',
  targetAudience: '',
  imageUrl: '',
  imageStoragePath: '',
  featured: false,
  published: true,
  content: [],
  sponsors: []
})

const form = ref(getDefaultForm())

const contentText = computed({
  get: () => (form.value.content || []).join('\n'),
  set: (val) => { form.value.content = val.split('\n').filter(s => s.trim()) }
})

const sponsorsText = computed({
  get: () => (form.value.sponsors || []).join(', '),
  set: (val) => { form.value.sponsors = val.split(',').map(s => s.trim()).filter(Boolean) }
})

const handleImageSelect = (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  selectedFile.value = file
  imagePreview.value = URL.createObjectURL(file)
}

const openCreateModal = () => {
  editingEvent.value = null
  form.value = getDefaultForm()
  selectedFile.value = null
  imagePreview.value = null
  showModal.value = true
}

const openEditModal = (event) => {
  editingEvent.value = event

  let startDate = ''
  let endDate = ''
  if (event.dates?.startDate) {
    const d = event.dates.startDate instanceof Timestamp
      ? event.dates.startDate.toDate()
      : new Date(event.dates.startDate)
    startDate = d.toISOString().split('T')[0]
  }
  if (event.dates?.endDate) {
    const d = event.dates.endDate instanceof Timestamp
      ? event.dates.endDate.toDate()
      : new Date(event.dates.endDate)
    endDate = d.toISOString().split('T')[0]
  }

  form.value = {
    title: event.title || '',
    description: event.description || '',
    location: { ...(event.location || { city: '', country: '', venue: '' }) },
    organizer: event.organizer || '',
    role: event.role || 'Docente',
    startDateStr: startDate,
    endDateStr: endDate,
    contactLink: event.contactLink || '',
    targetAudience: event.targetAudience || '',
    imageUrl: event.imageUrl || '',
    imageStoragePath: event.imageStoragePath || '',
    featured: event.featured || false,
    published: event.published !== false,
    content: event.content || [],
    sponsors: event.sponsors || []
  }

  selectedFile.value = null
  imagePreview.value = null
  showModal.value = true
}

const saveEvent = async () => {
  saving.value = true
  try {
    let imageUrl = form.value.imageUrl
    let imageStoragePath = form.value.imageStoragePath

    // Upload image if selected
    if (selectedFile.value) {
      const tempId = editingEvent.value?.id || 'new-' + Date.now()
      const result = await uploadEventImage(selectedFile.value, tempId)
      imageUrl = result.url
      imageStoragePath = result.storagePath
    }

    const eventData = {
      title: form.value.title,
      description: form.value.description,
      location: {
        city: form.value.location.city,
        country: form.value.location.country,
        ...(form.value.location.venue && { venue: form.value.location.venue })
      },
      dates: {
        startDate: new Date(form.value.startDateStr + 'T12:00:00'),
        ...(form.value.endDateStr && { endDate: new Date(form.value.endDateStr + 'T12:00:00') })
      },
      organizer: form.value.organizer,
      role: form.value.role,
      imageUrl,
      imageStoragePath,
      contactLink: form.value.contactLink || '',
      targetAudience: form.value.targetAudience || '',
      content: form.value.content || [],
      sponsors: form.value.sponsors || [],
      featured: form.value.featured,
      published: form.value.published
    }

    if (editingEvent.value) {
      await updateEvent(editingEvent.value.id, eventData)
    } else {
      await createEvent(eventData)
    }

    await loadEvents()
    closeModal()
  } catch (err) {
    console.error('Error saving event:', err)
    alert('Error al guardar el evento: ' + err.message)
  } finally {
    saving.value = false
  }
}

const togglePublish = async (event) => {
  try {
    await updateEvent(event.id, { published: !event.published })
    await loadEvents()
  } catch (err) {
    console.error('Error toggling publish:', err)
    alert('Error al cambiar estado de publicacion')
  }
}

const confirmDelete = (event) => {
  deletingEvent.value = event
  showDeleteConfirm.value = true
}

const executeDelete = async () => {
  if (!deletingEvent.value) return
  saving.value = true
  try {
    await deleteEvent(deletingEvent.value.id)
    await loadEvents()
    showDeleteConfirm.value = false
    deletingEvent.value = null
  } catch (err) {
    console.error('Error deleting event:', err)
    alert('Error al eliminar el evento')
  } finally {
    saving.value = false
  }
}

const closeModal = () => {
  showModal.value = false
  editingEvent.value = null
  form.value = getDefaultForm()
  selectedFile.value = null
  imagePreview.value = null
}

onMounted(() => {
  loadEvents()
})

definePageMeta({
  title: 'Administrar Eventos',
  layout: 'admin',
  middleware: 'admin'
})
</script>
