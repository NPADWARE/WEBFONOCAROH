<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Panel de Administración</h1>
      <p class="text-gray-600 mt-2">Gestiona todo el contenido de tu sitio web</p>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto">

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <!-- Productos -->
        <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span class="text-2xl">📦</span>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Productos</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.productos }}</p>
            </div>
          </div>
        </div>

        <!-- Cursos -->
        <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🎓</span>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Cursos</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.cursos }}</p>
            </div>
          </div>
        </div>

        <!-- Pedidos -->
        <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🛒</span>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Pedidos</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.pedidos }}</p>
            </div>
          </div>
        </div>

        <!-- Clientes Registrados -->
        <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pink-500">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                <span class="text-2xl">👥</span>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Clientes</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.clientes }}</p>
            </div>
          </div>
        </div>

        <!-- Eventos -->
        <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🌎</span>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Eventos</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.eventos }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <!-- Productos Card -->
        <NuxtLink to="/admin/productos" class="group">
          <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border hover:border-purple-300 group-hover:scale-105">
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span class="text-2xl text-white">📦</span>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Gestionar Productos</h3>
            <p class="text-gray-600 text-sm mb-4">
              Administra los productos de la tienda. Agregar, editar y configurar precios y stock.
            </p>
            <div class="flex items-center text-purple-600 text-sm font-medium">
              <span>Administrar productos</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </div>
        </NuxtLink>

        <!-- Cursos Card -->
        <NuxtLink to="/admin/cursos" class="group">
          <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border hover:border-blue-300 group-hover:scale-105">
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span class="text-2xl text-white">🎓</span>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Gestionar Cursos</h3>
            <p class="text-gray-600 text-sm mb-4">
              Administra cursos y formaciones. Crear, editar contenido, precios y descripciones.
            </p>
            <div class="flex items-center text-blue-600 text-sm font-medium">
              <span>Administrar cursos</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </div>
        </NuxtLink>

        <!-- Pedidos Card -->
        <NuxtLink to="/admin/pedidos" class="group">
          <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border hover:border-orange-300 group-hover:scale-105">
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                <span class="text-2xl text-white">🛒</span>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Gestionar Pedidos</h3>
            <p class="text-gray-600 text-sm mb-4">
              Administra pedidos de productos. Ver, actualizar estado y detalles.
            </p>
            <div class="flex items-center text-orange-600 text-sm font-medium">
              <span>Administrar pedidos</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </div>
        </NuxtLink>

        <!-- Eventos Card -->
        <NuxtLink to="/admin/eventos" class="group">
          <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border hover:border-teal-300 group-hover:scale-105">
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-lg flex items-center justify-center">
                <span class="text-2xl text-white">🌎</span>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-teal-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Gestionar Eventos</h3>
            <p class="text-gray-600 text-sm mb-4">
              Administra eventos internacionales, congresos y ponencias.
            </p>
            <div class="flex items-center text-teal-600 text-sm font-medium">
              <span>Administrar eventos</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Quick Actions -->
      <div class="mt-8 bg-white rounded-xl shadow-lg p-6">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Acciones Rapidas</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <NuxtLink to="/admin/productos" class="flex flex-col items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
            <span class="text-2xl mb-2">➕</span>
            <span class="text-sm font-medium text-purple-700">Nuevo Producto</span>
          </NuxtLink>
          <NuxtLink to="/admin/cursos" class="flex flex-col items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <span class="text-2xl mb-2">🎓</span>
            <span class="text-sm font-medium text-blue-700">Nuevo Curso</span>
          </NuxtLink>
          <NuxtLink to="/admin/pedidos" class="flex flex-col items-center p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
            <span class="text-2xl mb-2">🛒</span>
            <span class="text-sm font-medium text-orange-700">Ver Pedidos</span>
          </NuxtLink>
          <NuxtLink to="/" target="_blank" class="flex flex-col items-center p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
            <span class="text-2xl mb-2">🏠</span>
            <span class="text-sm font-medium text-orange-700">Ver Sitio</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Guide: How orders work -->
      <div class="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
        <div class="flex items-center gap-3 mb-4">
          <span class="text-2xl">📖</span>
          <h3 class="text-lg font-bold text-amber-900">Guia Rapida: Como funcionan los pedidos</h3>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white rounded-lg p-4 border border-amber-100">
            <h4 class="font-bold text-gray-900 text-sm mb-2">1. Un cliente hace una compra</h4>
            <p class="text-xs text-gray-600">El cliente se registra en la pagina, agrega productos al carrito y paga. El pedido aparece automaticamente en <strong>Admin > Pedidos</strong> con estado "Pendiente".</p>
          </div>
          <div class="bg-white rounded-lg p-4 border border-amber-100">
            <h4 class="font-bold text-gray-900 text-sm mb-2">2. Se confirma el pago</h4>
            <p class="text-xs text-gray-600">Cuando el pago se procesa correctamente (MercadoPago o WebPay), el estado cambia automaticamente a <strong>"Pagado"</strong>. Ahora debes preparar el envio.</p>
          </div>
          <div class="bg-white rounded-lg p-4 border border-amber-100">
            <h4 class="font-bold text-gray-900 text-sm mb-2">3. Preparas y envias el pedido</h4>
            <p class="text-xs text-gray-600">Cambia el estado a <strong>"Procesando"</strong> mientras empacas. Cuando lo entregues a la empresa de envios, cambialo a <strong>"Enviado"</strong>. Se le avisa al cliente por email.</p>
          </div>
          <div class="bg-white rounded-lg p-4 border border-amber-100">
            <h4 class="font-bold text-gray-900 text-sm mb-2">4. El cliente recibe su pedido</h4>
            <p class="text-xs text-gray-600">Cuando confirmes que llego, cambia a <strong>"Entregado"</strong>. Puedes enviarle un email de seguimiento para pedirle que comparta su experiencia.</p>
          </div>
        </div>
        <div class="mt-4 bg-white rounded-lg p-4 border border-amber-100">
          <h4 class="font-bold text-gray-900 text-sm mb-2">Donde veo los datos del cliente?</h4>
          <p class="text-xs text-gray-600">En <strong>Admin > Pedidos</strong>, haz clic en <strong>"Ver"</strong> en cualquier pedido. Ahi veras: nombre, email, telefono, RUT, direccion de envio completa, los productos que compro, y el monto total. Los clientes ahora se registran con su cuenta y sus datos se guardan automaticamente.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, getDocs } from 'firebase/firestore'

const { courses, loadCourses } = useCourses()
const { products, loadProducts } = useProducts()
const { events, loadEvents } = useEvents()
const { orders, loadOrders } = useOrders()
const { db, isAvailable } = useFirebase()

// Estado
const stats = ref({
  productos: 0,
  cursos: 0,
  pedidos: 0,
  eventos: 0,
  clientes: 0
})

// Cargar conteo de clientes registrados
const loadClientCount = async () => {
  if (!isAvailable || import.meta.server) return
  try {
    const snapshot = await getDocs(collection(db, 'users'))
    stats.value.clientes = snapshot.size
  } catch (err) {
    console.error('Error cargando clientes:', err)
  }
}

// Cargar estadisticas reales desde Firebase
const loadStats = async () => {
  try {
    await Promise.all([loadCourses(), loadProducts(), loadEvents(), loadOrders(), loadClientCount()])
    stats.value.productos = products.value.length
    stats.value.cursos = courses.value.length
    stats.value.pedidos = orders.value.length
    stats.value.eventos = events.value.length
  } catch (error) {
    console.error('Error cargando estadisticas:', error)
  }
}


// Cargar datos al montar
onMounted(() => {
  loadStats()
})

// Meta
definePageMeta({
  title: 'Panel de Administración',
  layout: 'admin',
  middleware: 'admin'
})
</script>

<style scoped>
/* Hover effects mejorados */
.group:hover .group-hover\:scale-105 {
  transform: scale(1.05);
}

/* Estados de focus */
button:focus-visible,
a:focus-visible {
  outline: 2px solid #8B5CF6;
  outline-offset: 2px;
}
</style>