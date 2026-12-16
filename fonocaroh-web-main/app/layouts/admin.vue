<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <div :class="[
      'fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out',
      sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
    ]">
      <!-- Logo/Header -->
      <div class="flex items-center justify-between h-16 px-6 bg-gradient-to-r from-purple-600 to-pink-600">
        <NuxtLink to="/admin" class="flex items-center">
          <span class="text-white text-xl font-bold">FONOCAROH</span>
        </NuxtLink>
        <button
          @click="sidebarOpen = false"
          class="lg:hidden text-white hover:text-gray-200"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="mt-6 px-3">
        <div class="space-y-1">
          <!-- Dashboard -->
          <NuxtLink
            to="/admin"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin'
                ? 'bg-purple-100 text-purple-900 border-r-2 border-purple-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">🏠</span>
            Dashboard
          </NuxtLink>

          <!-- Productos -->
          <NuxtLink
            to="/admin/productos"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin/productos'
                ? 'bg-purple-100 text-purple-900 border-r-2 border-purple-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">📦</span>
            Productos
          </NuxtLink>

          <!-- Cursos -->
          <NuxtLink
            to="/admin/cursos"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin/cursos'
                ? 'bg-blue-100 text-blue-900 border-r-2 border-blue-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">🎓</span>
            Cursos
          </NuxtLink>

          <!-- Pedidos -->
          <NuxtLink
            to="/admin/pedidos"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin/pedidos'
                ? 'bg-orange-100 text-orange-900 border-r-2 border-orange-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">🛒</span>
            Pedidos
          </NuxtLink>

          <!-- Eventos -->
          <NuxtLink
            to="/admin/eventos"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin/eventos'
                ? 'bg-teal-100 text-teal-900 border-r-2 border-teal-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">🌎</span>
            Eventos
          </NuxtLink>

          <!-- Quiz FBM -->
          <NuxtLink
            to="/admin/quiz-fbm"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin/quiz-fbm'
                ? 'bg-pink-100 text-pink-900 border-r-2 border-pink-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">🧪</span>
            Quiz FBM
          </NuxtLink>

          <!-- Linktree -->
          <NuxtLink
            to="/admin/linktree"
            :class="[
              'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
              $route.path === '/admin/linktree'
                ? 'bg-indigo-100 text-indigo-900 border-r-2 border-indigo-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            ]"
          >
            <span class="mr-3 text-lg">🔗</span>
            Linktree
          </NuxtLink>

        </div>

        <!-- Quick Actions -->
        <div class="mt-8 px-3">
          <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Acciones Rápidas
          </h3>
          <div class="space-y-2">
            <button
              @click="showQuickAction('product')"
              class="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
            >
              <span class="mr-3">➕</span>
              Nuevo Producto
            </button>
            <button
              @click="showQuickAction('course')"
              class="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
            >
              <span class="mr-3">🎓</span>
              Nuevo Curso
            </button>
            <button
              @click="showQuickAction('event')"
              class="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
            >
              <span class="mr-3">🌎</span>
              Nuevo Evento
            </button>
          </div>
        </div>

        <!-- User Info & Logout -->
        <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div class="flex items-center">
            <div class="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
              A
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">
                Admin
              </p>
              <p class="text-xs text-gray-500 truncate">
                Administrador
              </p>
            </div>
          </div>
          <button
            @click="logout"
            class="mt-3 w-full flex items-center justify-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
          >
            <span class="mr-2">🚪</span>
            Cerrar Sesión
          </button>
        </div>
      </nav>
    </div>

    <!-- Main Content -->
    <div :class="[
      'transition-all duration-300 ease-in-out',
      'lg:ml-64'
    ]">
      <!-- Top Header (mobile) -->
      <div class="lg:hidden bg-white shadow-sm border-b border-gray-200 px-4 py-3">
        <div class="flex items-center justify-between">
          <button
            @click="sidebarOpen = true"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
          <h1 class="text-lg font-semibold text-gray-900">{{ pageTitle }}</h1>
          <div class="w-6"></div> <!-- Spacer for centering -->
        </div>
      </div>

      <!-- Page Content -->
      <main class="flex-1">
        <slot />
      </main>
    </div>

    <!-- Mobile Sidebar Overlay -->
    <div
      v-if="sidebarOpen"
      @click="sidebarOpen = false"
      class="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
    ></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { signOut } from 'firebase/auth'

// Estado
const sidebarOpen = ref(false)

// Título de página dinámico
const pageTitle = computed(() => {
  const route = useRoute()
  const titles = {
    '/admin': 'Dashboard',
    '/admin/productos': 'Productos',
    '/admin/pedidos': 'Pedidos',
    '/admin/cursos': 'Cursos',
    '/admin/eventos': 'Eventos',
    '/admin/quiz-fbm': 'Quiz FBM',
    '/admin/linktree': 'Linktree'
  }
  return titles[route.path] || 'Admin'
})

// Métodos
const showQuickAction = (type) => {
  switch (type) {
    case 'product':
      navigateTo('/admin/productos')
      break
    case 'course':
      navigateTo('/admin/cursos')
      break
    case 'event':
      navigateTo('/admin/eventos')
      break
  }
  sidebarOpen.value = false
}

const { auth } = useFirebase()

const logout = async () => {
  if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
    try {
      await signOut(auth)
      await navigateTo('/admin/login')
    } catch (error) {
      console.error('Error during logout:', error)
      await navigateTo('/admin/login')
    }
  }
}

// Cerrar sidebar en cambio de ruta (mobile)
watch(() => useRoute().path, () => {
  sidebarOpen.value = false
})

// Admin pages don't need structured data (Organization schema is in default.vue)
</script>

<style scoped>
/* Smooth transitions */
.transition-all {
  transition-property: all;
}

/* Mobile responsiveness */
@media (max-width: 1024px) {
  .lg\:ml-64 {
    margin-left: 0;
  }
}

/* Active link highlighting */
.router-link-active {
  @apply bg-purple-100 text-purple-900;
}

/* Focus states for accessibility */
button:focus-visible,
a:focus-visible {
  outline: 2px solid #8B5CF6;
  outline-offset: 2px;
}
</style>