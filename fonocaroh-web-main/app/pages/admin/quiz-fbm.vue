<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Quiz FBM - Preguntas</h1>
      <p class="text-gray-600 mt-2">Administra las preguntas del quiz de fotobiomodulacion</p>
    </div>

    <!-- Warning -->
    <div class="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
      <div class="flex items-start gap-3">
        <svg class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
        <div>
          <p class="text-sm font-semibold text-amber-800">Precaucion con keys y values</p>
          <p class="text-sm text-amber-700">Cambiar el <code class="bg-amber-100 px-1 rounded">key</code> de una pregunta o el <code class="bg-amber-100 px-1 rounded">value</code> de una opcion puede afectar la logica de scoring del quiz. Modifica solo si sabes lo que haces.</p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-4xl mx-auto">
      <!-- Add Button -->
      <div class="mb-8">
        <button
          @click="openCreateModal"
          class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          + Nueva Pregunta
        </button>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando preguntas...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="questions.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay preguntas aun</h3>
        <p class="text-gray-600 mb-6">Las preguntas hardcodeadas se usaran como fallback. Agrega preguntas aqui para administrarlas desde el panel.</p>
        <button @click="openCreateModal" class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
          Agregar Primera Pregunta
        </button>
      </div>

      <!-- Questions List -->
      <div v-else class="space-y-4">
        <div
          v-for="(question, index) in questions"
          :key="question.id"
          class="bg-white rounded-lg shadow-md p-6 border border-gray-100"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <span class="text-xs font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded">{{ question.key }}</span>
                <span class="text-xs text-gray-400">Orden: {{ question.sortOrder }}</span>
                <span :class="[
                  'px-2 text-xs leading-5 font-semibold rounded-full',
                  question.active ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                ]">
                  {{ question.active ? 'Activa' : 'Inactiva' }}
                </span>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ question.title }}</h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="opt in question.options"
                  :key="opt.value"
                  class="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full"
                >
                  {{ opt.label }} <span class="text-purple-400">({{ opt.value }})</span>
                </span>
              </div>
            </div>
            <div class="flex items-center gap-2 ml-4">
              <!-- Reorder buttons -->
              <button
                v-if="index > 0"
                @click="moveQuestion(index, -1)"
                class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                title="Mover arriba"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>
              </button>
              <button
                v-if="index < questions.length - 1"
                @click="moveQuestion(index, 1)"
                class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                title="Mover abajo"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <button
                @click="openEditModal(question)"
                class="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
              >
                Editar
              </button>
              <button
                @click="confirmDelete(question)"
                class="text-red-600 hover:text-red-900 text-sm font-medium"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <h2 class="text-2xl font-bold mb-6">
            {{ editing ? 'Editar Pregunta' : 'Nueva Pregunta' }}
          </h2>

          <form @submit.prevent="saveQuestion" class="space-y-6">
            <!-- Key -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Key (identificador)</label>
              <input
                v-model="form.key"
                type="text"
                required
                :readonly="!!editing"
                :class="[
                  'w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm',
                  editing ? 'bg-gray-100 cursor-not-allowed' : 'focus:ring-purple-500 focus:border-purple-500'
                ]"
                placeholder="ej: profesion, experiencia"
              />
              <p v-if="editing" class="text-xs text-gray-500 mt-1">El key no se puede cambiar para no afectar el scoring</p>
            </div>

            <!-- Title -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Titulo de la pregunta *</label>
              <input
                v-model="form.title"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                placeholder="Ej: Cual es tu profesion?"
              />
            </div>

            <!-- Sort Order -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Orden</label>
              <input
                v-model.number="form.sortOrder"
                type="number"
                min="0"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
              />
            </div>

            <!-- Options -->
            <div>
              <div class="flex items-center justify-between mb-3">
                <label class="block text-sm font-medium text-gray-700">Opciones de respuesta</label>
                <button
                  type="button"
                  @click="addOption"
                  class="text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  + Agregar opcion
                </button>
              </div>

              <div class="space-y-3">
                <div
                  v-for="(opt, idx) in form.options"
                  :key="idx"
                  class="flex items-start gap-3 bg-gray-50 p-3 rounded-lg"
                >
                  <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label class="block text-xs text-gray-500 mb-1">Value (para scoring)</label>
                      <input
                        v-model="opt.value"
                        type="text"
                        required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
                        placeholder="ej: fonoaudiologo"
                      />
                    </div>
                    <div>
                      <label class="block text-xs text-gray-500 mb-1">Label (visible al usuario)</label>
                      <input
                        v-model="opt.label"
                        type="text"
                        required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
                        placeholder="ej: Fonoaudiologo/a"
                      />
                    </div>
                  </div>
                  <div class="flex flex-col gap-1 pt-5">
                    <button
                      v-if="idx > 0"
                      type="button"
                      @click="moveOption(idx, -1)"
                      class="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>
                    </button>
                    <button
                      v-if="idx < form.options.length - 1"
                      type="button"
                      @click="moveOption(idx, 1)"
                      class="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <button
                      v-if="form.options.length > 2"
                      type="button"
                      @click="removeOption(idx)"
                      class="p-1 text-red-400 hover:text-red-600"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Active -->
            <label class="flex items-center">
              <input v-model="form.active" type="checkbox" class="rounded text-purple-600 focus:ring-purple-500" />
              <span class="ml-2 text-sm text-gray-700">Pregunta activa (visible en el quiz)</span>
            </label>

            <!-- Buttons -->
            <div class="flex justify-end gap-3 pt-6 border-t">
              <button type="button" @click="closeModal"
                class="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                Cancelar
              </button>
              <button type="submit" :disabled="saving"
                class="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50">
                {{ saving ? 'Guardando...' : 'Guardar' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const { questions, loading, loadQuestions, createQuestion, updateQuestion, deleteQuestion, reorderQuestions } = useQuizFbm()

const saving = ref(false)
const showModal = ref(false)
const editing = ref(null)

const getDefaultForm = () => ({
  key: '',
  title: '',
  sortOrder: 0,
  options: [
    { value: '', label: '' },
    { value: '', label: '' }
  ],
  active: true
})

const form = ref(getDefaultForm())

const openCreateModal = () => {
  editing.value = null
  form.value = getDefaultForm()
  form.value.sortOrder = questions.value.length
  showModal.value = true
}

const openEditModal = (question) => {
  editing.value = question
  form.value = {
    key: question.key || '',
    title: question.title || '',
    sortOrder: question.sortOrder ?? 0,
    options: (question.options || []).map(o => ({ value: o.value, label: o.label })),
    active: question.active !== false
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editing.value = null
  form.value = getDefaultForm()
}

const addOption = () => {
  form.value.options.push({ value: '', label: '' })
}

const removeOption = (idx) => {
  form.value.options.splice(idx, 1)
}

const moveOption = (idx, direction) => {
  const newIdx = idx + direction
  const opts = form.value.options
  ;[opts[idx], opts[newIdx]] = [opts[newIdx], opts[idx]]
}

const moveQuestion = async (index, direction) => {
  const newIndex = index + direction
  const arr = [...questions.value]
  ;[arr[index], arr[newIndex]] = [arr[newIndex], arr[index]]
  questions.value = arr
  try {
    await reorderQuestions(arr)
    await loadQuestions()
  } catch (err) {
    console.error('Error reordering questions:', err)
    await loadQuestions()
  }
}

const saveQuestion = async () => {
  saving.value = true
  try {
    const data = {
      key: form.value.key,
      title: form.value.title,
      sortOrder: form.value.sortOrder,
      options: form.value.options.filter(o => o.value && o.label),
      active: form.value.active
    }

    if (editing.value) {
      await updateQuestion(editing.value.id, data)
    } else {
      await createQuestion(data)
    }

    await loadQuestions()
    closeModal()
  } catch (err) {
    console.error('Error saving question:', err)
    alert('Error al guardar la pregunta: ' + err.message)
  } finally {
    saving.value = false
  }
}

const confirmDelete = async (question) => {
  if (!confirm(`Eliminar la pregunta "${question.title}"? Esta accion no se puede deshacer.`)) return
  try {
    await deleteQuestion(question.id)
    await loadQuestions()
  } catch (err) {
    console.error('Error deleting question:', err)
    alert('Error al eliminar la pregunta: ' + err.message)
  }
}

onMounted(() => {
  loadQuestions()
})

definePageMeta({
  title: 'Quiz FBM',
  layout: 'admin',
  middleware: 'admin'
})
</script>
