<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Gestion de Cursos</h1>
      <p class="text-gray-600 mt-2">Administra cursos y formaciones</p>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto">
      <!-- Toolbar -->
      <div class="mb-8 flex flex-wrap items-center gap-4">
        <button
          @click="openCreateModal"
          class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          + Agregar Nuevo Curso
        </button>

        <!-- Filtro de estado -->
        <div class="flex rounded-lg border border-gray-300 overflow-hidden">
          <button
            v-for="f in publishFilters"
            :key="f.value"
            @click="activeFilter = f.value"
            :class="[
              'px-4 py-2 text-sm font-medium transition-colors',
              activeFilter === f.value
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            ]"
          >
            {{ f.label }} ({{ f.count }})
          </button>
        </div>

        <!-- Toggle ordenar -->
        <button
          @click="orderMode = !orderMode"
          :class="[
            'ml-auto px-4 py-2 rounded-lg text-sm font-medium border transition-colors',
            orderMode
              ? 'bg-amber-50 border-amber-300 text-amber-700'
              : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
          ]"
        >
          {{ orderMode ? 'Salir de ordenar' : 'Ordenar cursos' }}
        </button>
      </div>

      <!-- Lista de Cursos -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando cursos...</p>
      </div>

      <div v-else-if="filteredCourses.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay cursos aun</h3>
        <p class="text-gray-600 mb-6">Comienza agregando tu primer curso</p>
        <button @click="openCreateModal" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
          Agregar Primer Curso
        </button>
      </div>

      <!-- Modo Ordenar -->
      <div v-else-if="orderMode" class="space-y-3">
        <div class="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
          <p class="text-amber-800 text-sm">
            Usa las flechas para mover los cursos. El orden se guarda automaticamente en Firestore.
            Este es el orden en que aparecen en <strong>/courses</strong>.
          </p>
        </div>

        <div
          v-for="(course, idx) in orderedCourses"
          :key="course.id"
          class="flex items-center gap-4 bg-white rounded-lg border border-gray-200 p-4 hover:border-gray-300 transition-colors"
        >
          <!-- Position number -->
          <span class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500 flex-shrink-0">
            {{ idx + 1 }}
          </span>

          <!-- Up/Down buttons -->
          <div class="flex flex-col gap-0.5 flex-shrink-0">
            <button @click="moveOrder(idx, -1)" :disabled="idx === 0"
              class="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-20 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
              </svg>
            </button>
            <button @click="moveOrder(idx, 1)" :disabled="idx === orderedCourses.length - 1"
              class="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-20 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
          </div>

          <!-- Thumbnail -->
          <div class="w-14 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            <img v-if="course.imageUrl" :src="course.imageUrl" :alt="course.title" class="w-full h-full object-cover" />
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-semibold text-gray-900 truncate">{{ course.title }}</h4>
            <p class="text-xs text-gray-500">{{ getCategoryName(course.category) }} · {{ course.slug }}</p>
          </div>

          <!-- Status -->
          <span :class="[
            'px-2 py-1 rounded-full text-xs font-semibold flex-shrink-0',
            course.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          ]">
            {{ course.published ? 'Publicado' : 'Borrador' }}
          </span>
        </div>
      </div>

      <!-- Modo normal (grid) -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="course in filteredCourses" :key="course.id" class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <!-- Imagen del curso -->
          <div class="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative overflow-hidden">
            <img v-if="course.imageUrl" :src="course.imageUrl" :alt="course.title" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
              <h3 class="text-white text-xl font-bold text-center px-4">{{ course.title }}</h3>
            </div>

            <!-- Badge -->
            <div v-if="course.badge" class="absolute top-4 left-4">
              <span :class="['px-2 py-1 rounded-full text-xs font-bold uppercase', getBadgeClasses(course.badgeColor)]">
                {{ course.badge }}
              </span>
            </div>

            <!-- Estado -->
            <div class="absolute top-4 right-4">
              <span :class="[
                'px-2 py-1 rounded-full text-xs font-semibold',
                course.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              ]">
                {{ course.published ? 'Publicado' : 'Borrador' }}
              </span>
            </div>
          </div>

          <!-- Contenido -->
          <div class="p-6">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm text-blue-600 font-medium">{{ getCategoryName(course.category) }}</span>
              <span class="text-sm text-gray-500">{{ course.duration }}</span>
            </div>

            <p class="text-gray-600 text-sm mb-2 truncate">Slug: /courses/{{ course.slug }}</p>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ course.description }}</p>

            <div class="flex items-center justify-between mb-4">
              <div>
                <span class="text-2xl font-bold text-blue-600">{{ formatCoursePrice(course) }}</span>
                <span v-if="course.originalPrice > course.price" class="text-sm text-gray-500 line-through ml-2">
                  ${{ formatPrice(course.originalPrice) }}
                </span>
              </div>
              <div class="text-right">
                <div class="text-xs text-gray-500">{{ course.level }}</div>
                <div :class="['text-xs font-semibold', course.enrollmentOpen ? 'text-green-600' : 'text-red-500']">
                  {{ course.enrollmentOpen ? 'Inscripcion abierta' : 'Inscripcion cerrada' }}
                </div>
              </div>
            </div>

            <!-- Instructor -->
            <div class="flex items-center mb-4">
              <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                <span class="text-blue-600 text-sm font-bold">{{ (course.instructor || 'F').charAt(0) }}</span>
              </div>
              <span class="text-sm text-gray-700">{{ course.instructor }}</span>
            </div>

            <!-- Acciones -->
            <div class="flex gap-2">
              <button @click="openEditModal(course)"
                class="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-800 py-2 px-3 rounded-lg text-sm font-medium transition-colors">
                Editar
              </button>
              <button @click="toggleCourseStatus(course)"
                :class="[
                  'flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors',
                  course.published
                    ? 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800'
                    : 'bg-green-100 hover:bg-green-200 text-green-800'
                ]">
                {{ course.published ? 'Despublicar' : 'Publicar' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Editor de Curso (Pantalla completa con pestanas) -->
    <div v-if="showCourseModal" class="fixed inset-0 bg-gray-100 z-50 flex flex-col">
      <!-- Header del editor -->
      <div class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
        <div>
          <h2 class="text-xl font-bold text-gray-900">
            {{ editingCourse ? 'Editar Curso' : 'Nuevo Curso' }}
          </h2>
          <p v-if="courseForm.title" class="text-sm text-gray-500 mt-0.5">{{ courseForm.title }}</p>
        </div>
        <div class="flex items-center gap-3">
          <button @click="closeModal"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm">
            Cancelar
          </button>
          <button @click="saveCourse" :disabled="saving"
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm font-medium">
            {{ saving ? 'Guardando...' : 'Guardar Curso' }}
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="bg-white border-b border-gray-200 px-6 shrink-0">
        <nav class="flex gap-1">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'px-4 py-3 text-sm font-medium border-b-2 transition-colors',
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <div class="max-w-4xl mx-auto">

          <!-- TAB 1: General -->
          <div v-show="activeTab === 'general'" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Titulo del Curso *</label>
                <input v-model="courseForm.title" type="text" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Slug (URL) *</label>
                <div class="flex items-center">
                  <span class="text-sm text-gray-500 mr-1">/courses/</span>
                  <input v-model="courseForm.slug" type="text" required placeholder="mi-curso"
                    class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">Subtitulo</label>
                <input v-model="courseForm.subtitle" type="text" placeholder="Una frase corta que describa el curso"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">Descripcion</label>
                <textarea v-model="courseForm.description" rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                <select v-model="courseForm.category"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                  <option value="deglucion">Deglucion</option>
                  <option value="fotobiomodulacion">Fotobiomodulacion</option>
                  <option value="neurorehabilitacion">Neurorehabilitacion</option>
                  <option value="ia">IA / Productividad</option>
                  <option value="laser">Laserterapia</option>
                  <option value="recursos">Recursos Digitales</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nivel</label>
                <select v-model="courseForm.level"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                  <option value="principiante">Principiante</option>
                  <option value="intermedio">Intermedio</option>
                  <option value="avanzado">Avanzado</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Duracion</label>
                <input v-model="courseForm.duration" type="text" placeholder="8 semanas"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Formato</label>
                <select v-model="courseForm.format"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                  <option value="">Sin especificar</option>
                  <option value="100% Online">100% Online</option>
                  <option value="Online en Vivo">Online en Vivo</option>
                  <option value="Presencial">Presencial</option>
                  <option value="Hibrido">Hibrido</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Precio *</label>
                <input v-model.number="courseForm.price" type="number" step="1" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Precio Original</label>
                <input v-model.number="courseForm.originalPrice" type="number" step="1"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Moneda</label>
                <select v-model="courseForm.currency"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                  <option value="CLP">CLP (Peso Chileno)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">URL de Pago</label>
                <input v-model="courseForm.paymentUrl" type="url" placeholder="https://hotmart.com/..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Texto CTA</label>
                <input v-model="courseForm.ctaText" type="text" placeholder="Inscribirse Ahora"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">URL CTA</label>
                <input v-model="courseForm.ctaUrl" type="url" placeholder="https://..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Instructor (texto)</label>
                <input v-model="courseForm.instructor" type="text" placeholder="FONOCAROH"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>

            <!-- Imagen -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Imagen del Curso</label>
              <div class="flex items-center gap-4">
                <div v-if="imagePreview || courseForm.imageUrl" class="w-32 h-20 rounded-lg overflow-hidden bg-gray-100">
                  <img :src="imagePreview || courseForm.imageUrl" class="w-full h-full object-cover" />
                </div>
                <div>
                  <input type="file" accept="image/*" @change="handleImageSelect"
                    class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                  <div v-if="imgUploading" class="mt-2">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-blue-600 h-2 rounded-full transition-all" :style="{ width: imgProgress + '%' }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Badge -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Etiqueta (Badge)</label>
                <input v-model="courseForm.badge" type="text" placeholder="NOVEDAD, III EDICION, etc."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Color de Etiqueta</label>
                <select v-model="courseForm.badgeColor"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                  <option value="">Sin color</option>
                  <option value="green">Verde</option>
                  <option value="blue">Azul</option>
                  <option value="yellow">Amarillo</option>
                  <option value="purple">Purpura</option>
                  <option value="red">Rojo</option>
                  <option value="orange">Naranja</option>
                  <option value="pink">Rosa</option>
                </select>
              </div>
            </div>

            <!-- Gradiente Hero -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Gradiente del Hero</label>
              <select v-model="courseForm.heroGradient"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                <option value="">Por defecto (Purpura/Rosa)</option>
                <option v-for="g in gradientPresets" :key="g.key" :value="g.key">{{ g.label }}</option>
              </select>
              <div v-if="courseForm.heroGradient" class="mt-2 h-8 rounded-lg bg-gradient-to-r"
                :class="getGradientClasses(courseForm.heroGradient)"></div>
            </div>

            <!-- Opciones -->
            <div class="flex items-center gap-6 flex-wrap">
              <label class="flex items-center">
                <input v-model="courseForm.featured" type="checkbox" class="rounded text-blue-600 focus:ring-blue-500" />
                <span class="ml-2 text-sm text-gray-700">Curso destacado</span>
              </label>
              <label class="flex items-center">
                <input v-model="courseForm.published" type="checkbox" class="rounded text-blue-600 focus:ring-blue-500" />
                <span class="ml-2 text-sm text-gray-700">Publicar curso</span>
              </label>
              <label class="flex items-center">
                <input v-model="courseForm.enrollmentOpen" type="checkbox" class="rounded text-blue-600 focus:ring-blue-500" />
                <span class="ml-2 text-sm text-gray-700">Inscripcion abierta</span>
              </label>
            </div>
          </div>

          <!-- TAB 2: Contenido (Modulos) -->
          <div v-show="activeTab === 'contenido'" class="space-y-6">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900">Modulos del Curso</h3>
              <button @click="addModule" type="button"
                class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg">
                + Agregar Modulo
              </button>
            </div>

            <div v-if="courseForm.modules.length === 0" class="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <p class="text-gray-500">No hay modulos. Agrega el primero.</p>
            </div>

            <div v-for="(mod, mi) in courseForm.modules" :key="mi"
              class="bg-white rounded-lg border border-gray-200 p-5 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm font-bold text-gray-500">Modulo {{ mi + 1 }}</span>
                <div class="flex items-center gap-1">
                  <button @click="moveModule(mi, -1)" :disabled="mi === 0" type="button"
                    class="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-30">&#9650;</button>
                  <button @click="moveModule(mi, 1)" :disabled="mi === courseForm.modules.length - 1" type="button"
                    class="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-30">&#9660;</button>
                  <button @click="removeModule(mi)" type="button"
                    class="p-1 text-red-400 hover:text-red-600 ml-2">&#10005;</button>
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Titulo</label>
                  <input v-model="mod.title" type="text"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Imagen (opcional)</label>
                  <input type="file" accept="image/*" @change="(e) => handleModuleImage(e, mi)"
                    class="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:bg-gray-100 file:text-gray-700" />
                  <img v-if="mod.imageSrc" :src="mod.imageSrc" class="mt-1 h-12 rounded object-cover" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-600 mb-1">Descripcion</label>
                <textarea v-model="mod.description" rows="2"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <!-- Temas -->
              <div>
                <label class="block text-xs font-medium text-gray-600 mb-1">Temas</label>
                <div v-for="(topic, ti) in mod.topics" :key="ti" class="flex items-center gap-2 mb-2">
                  <input v-model="mod.topics[ti]" type="text" placeholder="Tema..."
                    class="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                  <button @click="mod.topics.splice(ti, 1)" type="button"
                    class="text-red-400 hover:text-red-600 text-sm">&#10005;</button>
                </div>
                <button @click="mod.topics.push('')" type="button"
                  class="text-blue-600 hover:text-blue-800 text-sm font-medium">+ Agregar tema</button>
              </div>
            </div>
          </div>

          <!-- TAB 3: Docentes -->
          <div v-show="activeTab === 'docentes'" class="space-y-6">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900">Docentes</h3>
              <button @click="addInstructor" type="button"
                class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg">
                + Agregar Docente
              </button>
            </div>

            <div v-if="courseForm.instructors.length === 0" class="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <p class="text-gray-500">No hay docentes. Agrega el primero.</p>
            </div>

            <div v-for="(inst, ii) in courseForm.instructors" :key="ii"
              class="bg-white rounded-lg border border-gray-200 p-5 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm font-bold text-gray-500">Docente {{ ii + 1 }}</span>
                <button @click="removeInstructor(ii)" type="button"
                  class="text-red-400 hover:text-red-600">&#10005;</button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Nombre</label>
                  <input v-model="inst.name" type="text"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Titulo / Rol</label>
                  <input v-model="inst.title" type="text" placeholder="Fonoaudiologa, PhD..."
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-600 mb-1">Bio</label>
                <textarea v-model="inst.bio" rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-600 mb-1">Foto</label>
                <div class="flex items-center gap-3">
                  <img v-if="inst.imageUrl" :src="inst.imageUrl" class="w-16 h-16 rounded-full object-cover" />
                  <input type="file" accept="image/*" @change="(e) => handleInstructorImage(e, ii)"
                    class="block text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:bg-gray-100 file:text-gray-700" />
                </div>
              </div>
              <!-- Especialidades -->
              <div>
                <label class="block text-xs font-medium text-gray-600 mb-1">Especialidades</label>
                <div v-for="(spec, si) in inst.specialties" :key="si" class="flex items-center gap-2 mb-2">
                  <input v-model="inst.specialties[si]" type="text" placeholder="Especialidad..."
                    class="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                  <button @click="inst.specialties.splice(si, 1)" type="button"
                    class="text-red-400 hover:text-red-600 text-sm">&#10005;</button>
                </div>
                <button @click="inst.specialties.push('')" type="button"
                  class="text-blue-600 hover:text-blue-800 text-sm font-medium">+ Agregar especialidad</button>
              </div>
            </div>
          </div>

          <!-- TAB 4: Apariencia -->
          <div v-show="activeTab === 'apariencia'" class="space-y-8">
            <!-- Beneficios -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Beneficios del Curso</h3>
              <div class="space-y-4">
                <div v-for="(ben, bi) in courseForm.benefits" :key="bi"
                  class="bg-white rounded-lg border border-gray-200 p-4">
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-sm font-bold text-gray-500">Beneficio {{ bi + 1 }}</span>
                    <button @click="removeBenefit(bi)" type="button"
                      class="text-red-400 hover:text-red-600 text-sm">&#10005;</button>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-medium text-gray-600 mb-1">Titulo</label>
                      <input v-model="ben.title" type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                      <label class="block text-xs font-medium text-gray-600 mb-1">Descripcion</label>
                      <input v-model="ben.description" type="text"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
              <button v-if="courseForm.benefits.length < 6" @click="addBenefit" type="button"
                class="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium">+ Agregar beneficio</button>
            </div>

            <!-- Secciones visibles -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Secciones Visibles</h3>
              <p class="text-sm text-gray-500 mb-4">Controla que secciones se muestran en la landing page dinamica.</p>
              <div class="space-y-3">
                <label v-for="section in sectionToggles" :key="section.key" class="flex items-center justify-between bg-white rounded-lg border border-gray-200 p-3">
                  <div>
                    <span class="text-sm font-medium text-gray-700">{{ section.label }}</span>
                    <p class="text-xs text-gray-500">{{ section.desc }}</p>
                  </div>
                  <input v-model="courseForm.visibleSections[section.key]" type="checkbox"
                    class="rounded text-blue-600 focus:ring-blue-500 h-5 w-5" />
                </label>
              </div>
            </div>
          </div>

          <!-- TAB 5: SEO -->
          <div v-show="activeTab === 'seo'" class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900">SEO y Meta Tags</h3>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Meta Titulo</label>
              <input v-model="courseForm.seo.metaTitle" type="text" maxlength="70"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
              <p :class="['text-xs mt-1', courseForm.seo.metaTitle.length > 60 ? 'text-red-500' : 'text-gray-400']">
                {{ courseForm.seo.metaTitle.length }}/60 caracteres
              </p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Meta Descripcion</label>
              <textarea v-model="courseForm.seo.metaDescription" rows="3" maxlength="200"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"></textarea>
              <p :class="['text-xs mt-1', courseForm.seo.metaDescription.length > 160 ? 'text-red-500' : 'text-gray-400']">
                {{ courseForm.seo.metaDescription.length }}/160 caracteres
              </p>
            </div>
            <div class="bg-white rounded-lg border border-gray-200 p-4">
              <p class="text-xs text-gray-500 mb-2">Vista previa en Google:</p>
              <div>
                <p class="text-blue-700 text-lg truncate">{{ courseForm.seo.metaTitle || courseForm.title || 'Titulo del curso' }}</p>
                <p class="text-green-700 text-sm">fonocaroh.com/courses/{{ courseForm.slug || 'slug' }}</p>
                <p class="text-gray-600 text-sm line-clamp-2">{{ courseForm.seo.metaDescription || courseForm.description || 'Descripcion del curso...' }}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const {
  courses,
  loading,
  loadCourses,
  createCourse,
  updateCourse,
  uploadCourseImage,
  formatCoursePrice
} = useCourses()

const { uploading: imgUploading, uploadProgress: imgProgress, uploadImage } = useImageUpload()

const saving = ref(false)
const showCourseModal = ref(false)
const activeFilter = ref('all')
const orderMode = ref(false)

const filteredCourses = computed(() => {
  if (activeFilter.value === 'published') return courses.value.filter(c => c.published)
  if (activeFilter.value === 'draft') return courses.value.filter(c => !c.published)
  return courses.value
})

const orderedCourses = computed(() => {
  return [...courses.value].sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
})

const moveOrder = async (index, direction) => {
  const list = [...orderedCourses.value]
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= list.length) return

  // Swap
  const temp = list[index]
  list[index] = list[newIndex]
  list[newIndex] = temp

  // Save new order to Firestore
  const updates = []
  for (let i = 0; i < list.length; i++) {
    if (list[i].displayOrder !== i) {
      updates.push(updateCourse(list[i].id, { displayOrder: i }))
    }
  }
  await Promise.all(updates)
  await loadCourses()
}

const publishFilters = computed(() => [
  { value: 'all', label: 'Todos', count: courses.value.length },
  { value: 'published', label: 'Publicados', count: courses.value.filter(c => c.published).length },
  { value: 'draft', label: 'Borradores', count: courses.value.filter(c => !c.published).length }
])
const editingCourse = ref(null)
const selectedFile = ref(null)
const imagePreview = ref(null)
const activeTab = ref('general')

const tabs = [
  { id: 'general', label: 'General' },
  { id: 'contenido', label: 'Contenido' },
  { id: 'docentes', label: 'Docentes' },
  { id: 'apariencia', label: 'Apariencia' },
  { id: 'seo', label: 'SEO' }
]

const gradientPresets = [
  { key: 'purple-pink', label: 'Purpura / Rosa', classes: 'from-purple-700 via-purple-600 to-pink-600' },
  { key: 'amber-orange', label: 'Ambar / Naranja', classes: 'from-amber-600 via-orange-500 to-red-500' },
  { key: 'blue-cyan', label: 'Azul / Cyan', classes: 'from-blue-700 via-blue-600 to-cyan-500' },
  { key: 'teal-green', label: 'Teal / Verde', classes: 'from-teal-600 via-emerald-500 to-green-500' },
  { key: 'rose-fuchsia', label: 'Rosa / Fucsia', classes: 'from-rose-600 via-pink-500 to-fuchsia-500' },
  { key: 'indigo-purple', label: 'Indigo / Purpura', classes: 'from-indigo-700 via-violet-600 to-purple-500' },
  { key: 'slate-gray', label: 'Gris / Neutro', classes: 'from-slate-700 via-slate-600 to-gray-500' },
  { key: 'cyan-blue', label: 'Cyan / Azul', classes: 'from-cyan-600 via-sky-500 to-blue-500' }
]

const sectionToggles = [
  { key: 'hero', label: 'Hero', desc: 'Seccion principal con titulo, imagen y CTA' },
  { key: 'benefits', label: 'Beneficios', desc: 'Lista de beneficios del curso' },
  { key: 'modules', label: 'Modulos', desc: 'Contenido programatico con acordeon' },
  { key: 'instructors', label: 'Docentes', desc: 'Cards de los docentes con foto y bio' },
  { key: 'enrollment', label: 'Inscripcion', desc: 'Seccion final con precio y boton de inscripcion' }
]

const getGradientClasses = (key) => {
  const preset = gradientPresets.find(g => g.key === key)
  return preset ? preset.classes : 'from-purple-700 via-purple-600 to-pink-600'
}

const getDefaultForm = () => ({
  title: '',
  slug: '',
  subtitle: '',
  description: '',
  category: 'deglucion',
  price: 0,
  originalPrice: 0,
  currency: 'CLP',
  paymentUrl: '',
  imageUrl: '',
  imageStoragePath: '',
  instructor: 'FONOCAROH',
  duration: '',
  level: 'intermedio',
  format: '',
  featured: false,
  published: true,
  enrollmentOpen: true,
  badge: '',
  badgeColor: '',
  ctaText: '',
  ctaUrl: '',
  heroGradient: '',
  modules: [],
  instructors: [],
  benefits: [],
  visibleSections: {
    hero: true,
    benefits: true,
    modules: true,
    instructors: true,
    enrollment: true
  },
  seo: {
    metaTitle: '',
    metaDescription: ''
  }
})

const courseForm = ref(getDefaultForm())

// Category names
const categoryNames = {
  deglucion: 'Deglucion',
  fotobiomodulacion: 'Fotobiomodulacion',
  neurorehabilitacion: 'Neurorehabilitacion',
  ia: 'IA / Productividad',
  laser: 'Laserterapia',
  recursos: 'Recursos Digitales'
}

const getCategoryName = (category) => categoryNames[category] || category

const formatPrice = (price) => {
  return new Intl.NumberFormat('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price)
}

const getBadgeClasses = (color) => {
  const colorMap = {
    green: 'bg-green-500 text-white',
    blue: 'bg-blue-500 text-white',
    yellow: 'bg-yellow-500 text-black',
    purple: 'bg-purple-500 text-white',
    red: 'bg-red-500 text-white',
    orange: 'bg-orange-500 text-white',
    pink: 'bg-pink-500 text-white'
  }
  return colorMap[color] || 'bg-gray-500 text-white'
}

// Image handlers
const handleImageSelect = (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  selectedFile.value = file
  imagePreview.value = URL.createObjectURL(file)
}

const handleModuleImage = (e, moduleIndex) => {
  const file = e.target.files?.[0]
  if (!file) return
  courseForm.value.modules[moduleIndex]._pendingFile = file
  courseForm.value.modules[moduleIndex].imageSrc = URL.createObjectURL(file)
}

const handleInstructorImage = (e, instructorIndex) => {
  const file = e.target.files?.[0]
  if (!file) return
  courseForm.value.instructors[instructorIndex]._pendingFile = file
  courseForm.value.instructors[instructorIndex].imageUrl = URL.createObjectURL(file)
}

// Module management
const addModule = () => {
  courseForm.value.modules.push({ title: '', description: '', topics: [''], imageSrc: '' })
}

const removeModule = (index) => {
  courseForm.value.modules.splice(index, 1)
}

const moveModule = (index, direction) => {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= courseForm.value.modules.length) return
  const items = courseForm.value.modules
  const temp = items[index]
  items[index] = items[newIndex]
  items[newIndex] = temp
}

// Instructor management
const addInstructor = () => {
  courseForm.value.instructors.push({ name: '', title: '', bio: '', imageUrl: '', specialties: [''] })
}

const removeInstructor = (index) => {
  courseForm.value.instructors.splice(index, 1)
}

// Benefits management
const addBenefit = () => {
  courseForm.value.benefits.push({ title: '', description: '' })
}

const removeBenefit = (index) => {
  courseForm.value.benefits.splice(index, 1)
}

// Modal management
const openCreateModal = () => {
  editingCourse.value = null
  courseForm.value = getDefaultForm()
  selectedFile.value = null
  imagePreview.value = null
  activeTab.value = 'general'
  showCourseModal.value = true
}

const openEditModal = (course) => {
  editingCourse.value = course
  courseForm.value = {
    title: course.title || '',
    slug: course.slug || '',
    subtitle: course.subtitle || '',
    description: course.description || '',
    category: course.category || 'deglucion',
    price: course.price || 0,
    originalPrice: course.originalPrice || 0,
    currency: course.currency || 'CLP',
    paymentUrl: course.paymentUrl || '',
    imageUrl: course.imageUrl || '',
    imageStoragePath: course.imageStoragePath || '',
    instructor: course.instructor || 'FONOCAROH',
    duration: course.duration || '',
    level: course.level || 'intermedio',
    format: course.format || '',
    featured: course.featured || false,
    published: course.published !== false,
    enrollmentOpen: course.enrollmentOpen !== false,
    badge: course.badge || '',
    badgeColor: course.badgeColor || '',
    ctaText: course.ctaText || '',
    ctaUrl: course.ctaUrl || '',
    heroGradient: course.heroGradient || '',
    modules: (course.modules || []).map(m => ({ ...m, topics: [...(m.topics || [])] })),
    instructors: (course.instructors || []).map(i => ({ ...i, specialties: [...(i.specialties || [])] })),
    benefits: (course.benefits || []).map(b => ({ ...b })),
    visibleSections: {
      hero: course.visibleSections?.hero !== false,
      benefits: course.visibleSections?.benefits !== false,
      modules: course.visibleSections?.modules !== false,
      instructors: course.visibleSections?.instructors !== false,
      enrollment: course.visibleSections?.enrollment !== false
    },
    seo: {
      metaTitle: course.seo?.metaTitle || '',
      metaDescription: course.seo?.metaDescription || ''
    }
  }
  selectedFile.value = null
  imagePreview.value = null
  activeTab.value = 'general'
  showCourseModal.value = true
}

const saveCourse = async () => {
  saving.value = true
  try {
    const courseId = editingCourse.value?.id || 'new-' + Date.now()
    let imageUrl = courseForm.value.imageUrl
    let imageStoragePath = courseForm.value.imageStoragePath

    // Upload main image
    if (selectedFile.value) {
      const result = await uploadCourseImage(selectedFile.value, courseId)
      imageUrl = result.url
      imageStoragePath = result.storagePath
    }

    // Upload pending module images
    for (const mod of courseForm.value.modules) {
      if (mod._pendingFile) {
        const result = await uploadImage(mod._pendingFile, `courses/${courseId}/modules`)
        mod.imageSrc = result.url
        delete mod._pendingFile
      }
    }

    // Upload pending instructor images
    for (const inst of courseForm.value.instructors) {
      if (inst._pendingFile) {
        const result = await uploadImage(inst._pendingFile, `courses/${courseId}/instructors`)
        inst.imageUrl = result.url
        delete inst._pendingFile
      }
    }

    // Clean modules: remove empty topics and _pendingFile
    const cleanModules = courseForm.value.modules.map(m => ({
      title: m.title,
      description: m.description,
      topics: m.topics.filter(t => t.trim()),
      imageSrc: m.imageSrc || ''
    }))

    // Clean instructors
    const cleanInstructors = courseForm.value.instructors.map(i => ({
      name: i.name,
      title: i.title,
      bio: i.bio,
      imageUrl: i.imageUrl || '',
      specialties: i.specialties.filter(s => s.trim())
    }))

    // Clean benefits
    const cleanBenefits = courseForm.value.benefits.filter(b => b.title.trim())

    const data = {
      title: courseForm.value.title,
      slug: courseForm.value.slug,
      subtitle: courseForm.value.subtitle,
      description: courseForm.value.description,
      category: courseForm.value.category,
      price: courseForm.value.price,
      originalPrice: courseForm.value.originalPrice,
      currency: courseForm.value.currency,
      paymentUrl: courseForm.value.paymentUrl,
      imageUrl,
      imageStoragePath,
      instructor: courseForm.value.instructor,
      duration: courseForm.value.duration,
      level: courseForm.value.level,
      format: courseForm.value.format,
      featured: courseForm.value.featured,
      published: courseForm.value.published,
      enrollmentOpen: courseForm.value.enrollmentOpen,
      badge: courseForm.value.badge,
      badgeColor: courseForm.value.badgeColor,
      ctaText: courseForm.value.ctaText,
      ctaUrl: courseForm.value.ctaUrl,
      heroGradient: courseForm.value.heroGradient,
      modules: cleanModules,
      instructors: cleanInstructors,
      benefits: cleanBenefits,
      visibleSections: courseForm.value.visibleSections,
      seo: courseForm.value.seo
    }

    if (editingCourse.value) {
      await updateCourse(editingCourse.value.id, data)
    } else {
      await createCourse(data)
    }

    await loadCourses()
    closeModal()
  } catch (err) {
    console.error('Error saving course:', err)
    alert('Error al guardar el curso: ' + err.message)
  } finally {
    saving.value = false
  }
}

const toggleCourseStatus = async (course) => {
  try {
    await updateCourse(course.id, { published: !course.published })
    await loadCourses()
  } catch (err) {
    console.error('Error toggling course status:', err)
    alert('Error al cambiar estado del curso')
  }
}

const closeModal = () => {
  showCourseModal.value = false
  editingCourse.value = null
  courseForm.value = getDefaultForm()
  selectedFile.value = null
  imagePreview.value = null
  activeTab.value = 'general'
}

onMounted(() => {
  loadCourses()
})

definePageMeta({
  title: 'Administrar Cursos',
  layout: 'admin',
  middleware: 'admin'
})
</script>

<style scoped>
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
