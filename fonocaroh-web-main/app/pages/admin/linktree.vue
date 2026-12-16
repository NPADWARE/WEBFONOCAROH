<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Linktree</h1>
      <p class="text-gray-600 mt-2">Administra la configuracion y los enlaces de tu pagina linktree</p>
    </div>

    <!-- Main Content -->
    <div class="max-w-5xl mx-auto">

      <!-- Tabs -->
      <div class="mb-6 flex gap-2 border-b border-gray-200">
        <button
          @click="activeTab = 'config'"
          :class="[
            'px-5 py-3 font-semibold text-sm border-b-2 transition-all -mb-px',
            activeTab === 'config'
              ? 'border-purple-600 text-purple-700'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          ]"
        >
          Configuracion General
        </button>
        <button
          @click="activeTab = 'links'"
          :class="[
            'px-5 py-3 font-semibold text-sm border-b-2 transition-all -mb-px',
            activeTab === 'links'
              ? 'border-purple-600 text-purple-700'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          ]"
        >
          Enlaces ({{ links.length }})
        </button>
      </div>

      <!-- CONFIG TAB -->
      <div v-if="activeTab === 'config'" class="space-y-6">
        <div class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
          <div class="flex items-start gap-3">
            <span class="text-xl">💡</span>
            <p class="text-sm text-amber-800">Aqui puedes cambiar los textos y la apariencia de tu pagina Linktree. Los cambios se guardan en la nube y se reflejan inmediatamente en <strong>fonocaroh.com/linktree</strong>.</p>
          </div>
        </div>

        <form @submit.prevent="handleSaveConfig" class="space-y-6">
          <!-- Profile Section -->
          <div class="bg-white rounded-xl shadow-lg p-6 border">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Perfil (lo que se ve arriba de todo)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Imagen de perfil (ruta)</label>
                <div class="flex items-center gap-3">
                  <img v-if="configForm.profileImage" :src="configForm.profileImage" class="w-12 h-12 rounded-full object-cover border" />
                  <input v-model="configForm.profileImage" type="text" placeholder="/img/logos/fonocaroh.jpg"
                    class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Titulo principal</label>
                <input v-model="configForm.title" type="text" placeholder="FONOCAROH"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Subtitulo</label>
                <input v-model="configForm.subtitle" type="text" placeholder="Neurorehabilitacion"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Descripcion</label>
                <input v-model="configForm.description" type="text" placeholder="Formacion de excelencia..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>
          </div>

          <!-- Section Titles -->
          <div class="bg-white rounded-xl shadow-lg p-6 border">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Titulos de secciones</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Titulo seccion Redes Sociales</label>
                <input v-model="configForm.socialSectionTitle" type="text" placeholder="Siguenos"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Titulo seccion Contacto</label>
                <input v-model="configForm.contactSectionTitle" type="text" placeholder="Contacto"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="bg-white rounded-xl shadow-lg p-6 border">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Pie de pagina (footer)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Texto principal del footer</label>
                <input v-model="configForm.footerText" type="text" placeholder="Transformando la neurorehabilitacion..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Ano de copyright</label>
                <input v-model="configForm.footerYear" type="text" placeholder="2025"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Texto final (abajo de todo)</label>
                <input v-model="configForm.footerBottom" type="text" placeholder="Hecho con amor para profesionales..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>

            <!-- Badges -->
            <div class="mt-6 pt-6 border-t">
              <label class="flex items-center gap-3 mb-4">
                <input v-model="configForm.showBadges" type="checkbox" class="rounded text-purple-600 focus:ring-purple-500" />
                <span class="text-sm font-medium text-gray-700">Mostrar insignias de confianza</span>
              </label>
              <div v-if="configForm.showBadges" class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Insignia izquierda</label>
                  <input v-model="configForm.badgeLeft" type="text" placeholder="Certificado"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Insignia derecha</label>
                  <input v-model="configForm.badgeRight" type="text" placeholder="+300 Profesionales"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
                </div>
              </div>
            </div>
          </div>

          <!-- Save button -->
          <div class="flex items-center justify-between">
            <div>
              <span v-if="configSuccess" class="text-sm text-green-600 font-medium">Configuracion guardada correctamente</span>
              <span v-if="configError" class="text-sm text-red-600 font-medium">{{ configError }}</span>
            </div>
            <button type="submit" :disabled="savingConfig"
              class="px-6 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 disabled:opacity-50 transition-all">
              {{ savingConfig ? 'Guardando...' : 'Guardar Configuracion' }}
            </button>
          </div>
        </form>
      </div>

      <!-- LINKS TAB -->
      <div v-if="activeTab === 'links'">

      <!-- Top bar -->
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          @click="openCreateModal"
          class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          + Nuevo Enlace
        </button>

        <!-- Category Filter -->
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-500">Filtrar:</span>
          <select
            v-model="categoryFilter"
            class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="all">Todas las categorias</option>
            <option value="navigation">Navegacion</option>
            <option value="course">Cursos</option>
            <option value="social">Redes Sociales</option>
            <option value="contact">Contacto</option>
          </select>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando enlaces...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="links.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay enlaces aun</h3>
        <p class="text-gray-600 mb-6">Los enlaces hardcodeados se usaran como fallback. Agrega enlaces aqui para administrarlos.</p>
        <button @click="openCreateModal" class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
          Agregar Primer Enlace
        </button>
      </div>

      <!-- Links grouped by category -->
      <div v-else class="space-y-8">
        <div v-for="cat in visibleCategories" :key="cat.key">
          <h3 class="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <span>{{ cat.icon }}</span>
            {{ cat.label }}
            <span class="text-sm font-normal text-gray-400">({{ getCategoryLinks(cat.key).length }})</span>
          </h3>

          <div class="space-y-3">
            <div
              v-for="(link, index) in getCategoryLinks(cat.key)"
              :key="link.id"
              class="bg-white rounded-lg shadow-sm border border-gray-100 p-4 flex items-center justify-between hover:shadow-md transition-shadow"
            >
              <div class="flex items-center gap-4 flex-1 min-w-0">
                <!-- Image preview for courses -->
                <div v-if="link.imageUrl" class="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <img :src="link.imageUrl" :alt="link.title" class="w-full h-full object-cover" />
                </div>

                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="font-medium text-gray-900 truncate">{{ link.title }}</span>
                    <span v-if="link.badge" :class="getBadgeClass(link.badgeColor)" class="text-xs font-bold px-2 py-0.5 rounded-full">
                      {{ link.badge }}
                    </span>
                    <span v-if="!link.active" class="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Inactivo</span>
                    <span v-if="link.isExternal" class="text-xs text-gray-400" title="Abre en nueva pestana">
                      <svg class="w-3.5 h-3.5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                    </span>
                  </div>
                  <div class="text-sm text-gray-500 truncate">{{ link.url }}</div>
                  <div v-if="link.subtitle" class="text-xs text-gray-400 truncate">{{ link.subtitle }}</div>
                </div>

                <div v-if="link.price" class="text-sm font-semibold text-purple-600 flex-shrink-0">{{ link.price }}</div>
              </div>

              <div class="flex items-center gap-2 ml-4 flex-shrink-0">
                <!-- Reorder within category -->
                <button
                  v-if="index > 0"
                  @click="moveLinkInCategory(cat.key, index, -1)"
                  class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                  title="Mover arriba"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>
                </button>
                <button
                  v-if="index < getCategoryLinks(cat.key).length - 1"
                  @click="moveLinkInCategory(cat.key, index, 1)"
                  class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                  title="Mover abajo"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <button @click="openEditModal(link)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">Editar</button>
                <button @click="confirmDelete(link)" class="text-red-600 hover:text-red-900 text-sm font-medium">Eliminar</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      </div><!-- end links tab -->
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <h2 class="text-2xl font-bold mb-6">
            {{ editing ? 'Editar Enlace' : 'Nuevo Enlace' }}
          </h2>

          <form @submit.prevent="saveLink" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Title -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Titulo *</label>
                <input
                  v-model="form.title"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Ej: Visita Nuestra Web"
                />
              </div>

              <!-- Category -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Categoria *</label>
                <select
                  v-model="form.category"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="navigation">Navegacion</option>
                  <option value="course">Curso</option>
                  <option value="social">Red Social</option>
                  <option value="contact">Contacto</option>
                </select>
              </div>
            </div>

            <!-- Subtitle -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Subtitulo</label>
              <input
                v-model="form.subtitle"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                placeholder="Descripcion corta (opcional)"
              />
            </div>

            <!-- URL -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">URL *</label>
              <input
                v-model="form.url"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 font-mono text-sm"
                placeholder="/ para internas o https:// para externas"
              />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Icon -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Icono</label>
                <select
                  v-model="form.icon"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Sin icono</option>
                  <option value="home">Casa</option>
                  <option value="book">Libro</option>
                  <option value="youtube">YouTube</option>
                  <option value="instagram">Instagram</option>
                  <option value="mail">Email</option>
                  <option value="phone">Telefono</option>
                  <option value="info">Info</option>
                  <option value="star">Estrella</option>
                  <option value="link">Enlace</option>
                </select>
              </div>

              <!-- Gradient -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Gradiente</label>
                <select
                  v-model="form.gradient"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Sin gradiente</option>
                  <option value="from-pink-500 to-purple-600">Rosa a Purpura</option>
                  <option value="from-purple-600 to-pink-600">Purpura a Rosa</option>
                  <option value="from-red-600 to-red-700">Rojo (YouTube)</option>
                  <option value="from-pink-500 via-red-500 to-yellow-500">Instagram</option>
                  <option value="from-gray-700 to-gray-800">Gris oscuro</option>
                  <option value="from-teal-600 to-cyan-600">Teal a Cyan</option>
                  <option value="from-cyan-600 to-blue-600">Cyan a Azul</option>
                  <option value="from-amber-100 to-orange-100">Amber claro</option>
                  <option value="from-violet-100 to-purple-100">Violeta claro</option>
                  <option value="from-pink-600 to-purple-600">Rosa oscuro a Purpura</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Badge -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Badge</label>
                <input
                  v-model="form.badge"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Ej: NOVEDAD, DESTACADO"
                />
              </div>

              <!-- Badge Color -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Color del badge</label>
                <select
                  v-model="form.badgeColor"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Default (rosa)</option>
                  <option value="pink">Rosa</option>
                  <option value="purple">Purpura</option>
                  <option value="cyan">Cyan</option>
                  <option value="green">Verde</option>
                  <option value="red">Rojo</option>
                  <option value="orange">Naranja</option>
                  <option value="blue">Azul</option>
                </select>
              </div>
            </div>

            <!-- Price (only for courses) -->
            <div v-if="form.category === 'course'">
              <label class="block text-sm font-medium text-gray-700 mb-2">Precio (texto)</label>
              <input
                v-model="form.price"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                placeholder="Ej: $180.000 CLP, $97 USD"
              />
            </div>

            <!-- Image URL (for courses) -->
            <div v-if="form.category === 'course'">
              <label class="block text-sm font-medium text-gray-700 mb-2">URL de imagen</label>
              <div class="flex items-center gap-4">
                <div v-if="form.imageUrl" class="w-20 h-14 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <img :src="form.imageUrl" class="w-full h-full object-cover" />
                </div>
                <input
                  v-model="form.imageUrl"
                  type="text"
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-sm"
                  placeholder="/img/cursos/..."
                />
              </div>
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

            <!-- Toggles -->
            <div class="flex items-center gap-6">
              <label class="flex items-center">
                <input v-model="form.isExternal" type="checkbox" class="rounded text-purple-600 focus:ring-purple-500" />
                <span class="ml-2 text-sm text-gray-700">Abrir en nueva pestana</span>
              </label>
              <label class="flex items-center">
                <input v-model="form.active" type="checkbox" class="rounded text-green-600 focus:ring-green-500" />
                <span class="ml-2 text-sm text-gray-700">Activo (visible en linktree)</span>
              </label>
            </div>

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
import { ref, computed, onMounted } from 'vue'

const { links, config, loading, loadLinks, loadConfig, saveConfig, createLink, updateLink, deleteLink, reorderLinks } = useLinktree()

const saving = ref(false)
const showModal = ref(false)
const editing = ref(null)
const categoryFilter = ref('all')
const activeTab = ref('config')

// Config form
const savingConfig = ref(false)
const configSuccess = ref(false)
const configError = ref('')

const configForm = ref({
  profileImage: '',
  title: '',
  subtitle: '',
  description: '',
  socialSectionTitle: '',
  contactSectionTitle: '',
  footerText: '',
  footerYear: '',
  showBadges: true,
  badgeLeft: '',
  badgeRight: '',
  footerBottom: ''
})

const loadConfigIntoForm = () => {
  configForm.value = {
    profileImage: config.value.profileImage || '/img/logos/fonocaroh.jpg',
    title: config.value.title || 'FONOCAROH',
    subtitle: config.value.subtitle || 'Neurorehabilitacion',
    description: config.value.description || 'Formacion de excelencia en neurorehabilitacion y fonoaudiologia',
    socialSectionTitle: config.value.socialSectionTitle || 'Siguenos',
    contactSectionTitle: config.value.contactSectionTitle || 'Contacto',
    footerText: config.value.footerText || 'Transformando la neurorehabilitacion desde 2020',
    footerYear: config.value.footerYear || '2025',
    showBadges: config.value.showBadges !== false,
    badgeLeft: config.value.badgeLeft || 'Certificado',
    badgeRight: config.value.badgeRight || '+300 Profesionales',
    footerBottom: config.value.footerBottom || 'Hecho con amor para profesionales de la fonoaudiologia'
  }
}

const handleSaveConfig = async () => {
  savingConfig.value = true
  configSuccess.value = false
  configError.value = ''
  try {
    await saveConfig({ ...configForm.value })
    configSuccess.value = true
    setTimeout(() => { configSuccess.value = false }, 3000)
  } catch (err) {
    console.error('Error saving config:', err)
    configError.value = 'Error al guardar. Intenta nuevamente.'
  } finally {
    savingConfig.value = false
  }
}

const categories = [
  { key: 'navigation', label: 'Navegacion', icon: '🏠' },
  { key: 'course', label: 'Cursos', icon: '🎓' },
  { key: 'social', label: 'Redes Sociales', icon: '📱' },
  { key: 'contact', label: 'Contacto', icon: '💬' }
]

const visibleCategories = computed(() => {
  if (categoryFilter.value === 'all') {
    return categories.filter(c => getCategoryLinks(c.key).length > 0)
  }
  return categories.filter(c => c.key === categoryFilter.value)
})

const getCategoryLinks = (category) => {
  return links.value
    .filter(l => l.category === category)
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
}

const getBadgeClass = (color) => {
  const map = {
    pink: 'bg-pink-100 text-pink-700',
    purple: 'bg-purple-100 text-purple-700',
    cyan: 'bg-cyan-100 text-cyan-700',
    green: 'bg-green-100 text-green-700',
    red: 'bg-red-100 text-red-700',
    orange: 'bg-orange-100 text-orange-700',
    blue: 'bg-blue-100 text-blue-700'
  }
  return map[color] || 'bg-pink-100 text-pink-700'
}

const getDefaultForm = () => ({
  title: '',
  subtitle: '',
  url: '',
  isExternal: false,
  category: 'navigation',
  icon: '',
  imageUrl: '',
  badge: '',
  badgeColor: '',
  price: '',
  gradient: '',
  sortOrder: 0,
  active: true
})

const form = ref(getDefaultForm())

const openCreateModal = () => {
  editing.value = null
  form.value = getDefaultForm()
  form.value.sortOrder = links.value.length
  if (categoryFilter.value !== 'all') {
    form.value.category = categoryFilter.value
  }
  showModal.value = true
}

const openEditModal = (link) => {
  editing.value = link
  form.value = {
    title: link.title || '',
    subtitle: link.subtitle || '',
    url: link.url || '',
    isExternal: link.isExternal || false,
    category: link.category || 'navigation',
    icon: link.icon || '',
    imageUrl: link.imageUrl || '',
    badge: link.badge || '',
    badgeColor: link.badgeColor || '',
    price: link.price || '',
    gradient: link.gradient || '',
    sortOrder: link.sortOrder ?? 0,
    active: link.active !== false
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editing.value = null
  form.value = getDefaultForm()
}

const saveLink = async () => {
  saving.value = true
  try {
    const data = { ...form.value }

    if (editing.value) {
      await updateLink(editing.value.id, data)
    } else {
      await createLink(data)
    }

    await loadLinks()
    closeModal()
  } catch (err) {
    console.error('Error saving link:', err)
    alert('Error al guardar el enlace: ' + err.message)
  } finally {
    saving.value = false
  }
}

const confirmDelete = async (link) => {
  if (!confirm(`Eliminar el enlace "${link.title}"? Esta accion no se puede deshacer.`)) return
  try {
    await deleteLink(link.id)
    await loadLinks()
  } catch (err) {
    console.error('Error deleting link:', err)
    alert('Error al eliminar el enlace: ' + err.message)
  }
}

const moveLinkInCategory = async (category, index, direction) => {
  const catLinks = getCategoryLinks(category)
  const newIndex = index + direction
  ;[catLinks[index], catLinks[newIndex]] = [catLinks[newIndex], catLinks[index]]

  try {
    await reorderLinks(catLinks)
    await loadLinks()
  } catch (err) {
    console.error('Error reordering links:', err)
    await loadLinks()
  }
}

onMounted(async () => {
  await Promise.all([loadLinks(), loadConfig()])
  loadConfigIntoForm()
})

definePageMeta({
  title: 'Linktree',
  layout: 'admin',
  middleware: 'admin'
})
</script>
