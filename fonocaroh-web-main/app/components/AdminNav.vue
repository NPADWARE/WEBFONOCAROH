<template>
  <div class="bg-white shadow">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="py-6 flex items-center justify-between">
        <div class="flex items-center">
          <NuxtLink to="/admin" class="text-gray-400 hover:text-gray-600 mr-4">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </NuxtLink>
          <div>
            <h1 class="text-3xl font-bold text-gray-900">
              {{ title }}
            </h1>
            <p v-if="subtitle" class="text-gray-600 mt-1">{{ subtitle }}</p>
          </div>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-4">
          <NuxtLink
            to="/admin"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin' }"
          >
            🏠 Dashboard
          </NuxtLink>
          <NuxtLink
            to="/admin/productos"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin/productos' }"
          >
            📦 Productos
          </NuxtLink>
          <NuxtLink
            to="/admin/cursos"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin/cursos' }"
          >
            🎓 Cursos
          </NuxtLink>
          <NuxtLink
            to="/admin/pedidos"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin/pedidos' }"
          >
            📋 Pedidos
          </NuxtLink>
          <NuxtLink
            to="/admin/eventos"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin/eventos' }"
          >
            📅 Eventos
          </NuxtLink>
          <NuxtLink
            to="/admin/linktree"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin/linktree' }"
          >
            🔗 Linktree
          </NuxtLink>
          <NuxtLink
            to="/admin/email-marketing"
            class="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'bg-orange-100 text-orange-700': $route.path === '/admin/email-marketing' }"
          >
            📧 Email
          </NuxtLink>
        </div>

        <!-- User Menu -->
        <div class="flex items-center gap-4">
          <div class="text-sm text-gray-600">👤 Administrador</div>
          <button
            @click="handleLogout"
            class="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-lg transition-colors duration-300 text-sm font-medium"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getAuth, signOut } from 'firebase/auth'

defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  }
})

// Manejar logout con Firebase Auth
const handleLogout = async () => {
  try {
    const auth = getAuth()
    await signOut(auth)
    await navigateTo('/admin/login')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
    await navigateTo('/admin/login')
  }
}
</script>