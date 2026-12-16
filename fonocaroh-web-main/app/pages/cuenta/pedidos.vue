<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
    <section class="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <NuxtLink to="/cuenta" class="text-purple-200 hover:text-white text-sm mb-2 inline-flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            Mi Cuenta
          </NuxtLink>
          <h1 class="text-3xl md:text-4xl font-bold">Mis Pedidos</h1>
        </div>
      </div>
    </section>

    <div class="py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">

          <div v-if="loading" class="text-center py-16">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p class="mt-4 text-gray-600">Cargando pedidos...</p>
          </div>

          <div v-else-if="orders.length === 0" class="text-center py-16">
            <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </div>
            <h2 class="text-xl font-bold text-gray-600 mb-3">No tienes pedidos aun</h2>
            <p class="text-gray-500 mb-6">Cuando realices una compra, aparecera aqui.</p>
            <NuxtLink
              to="/productos"
              class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:scale-105 transition-all"
            >
              Ver Productos
            </NuxtLink>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="order in orders"
              :key="order.id"
              class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >
              <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div class="flex items-center gap-3 mb-1">
                    <h3 class="font-bold text-gray-900">{{ order.orderNumber }}</h3>
                    <span
                      class="text-xs font-bold px-2.5 py-1 rounded-full"
                      :class="statusColor(order.status)"
                    >
                      {{ statusLabel(order.status) }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-500">{{ formatDate(order.createdAt) }}</p>
                </div>
                <div class="text-right">
                  <p class="text-lg font-bold text-purple-600">{{ formatPrice(order.totals?.total || 0) }}</p>
                  <p class="text-xs text-gray-500">{{ order.items?.length || 0 }} producto(s)</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { currentUser } = useAuth()
const { orders, loading, loadOrdersByUser } = useOrders()
const { formatPrice } = usePayments()

definePageMeta({
  middleware: ['auth']
})

useSeoMeta({
  title: 'Mis Pedidos | FONOCAROH',
  robots: 'noindex, nofollow'
})

const statusColors = {
  pendiente: 'bg-yellow-100 text-yellow-800',
  pagado: 'bg-green-100 text-green-800',
  procesando: 'bg-blue-100 text-blue-800',
  enviado: 'bg-indigo-100 text-indigo-800',
  entregado: 'bg-emerald-100 text-emerald-800',
  cancelado: 'bg-red-100 text-red-800'
}

const statusLabels = {
  pendiente: 'Pendiente',
  pagado: 'Pagado',
  procesando: 'Procesando',
  enviado: 'Enviado',
  entregado: 'Entregado',
  cancelado: 'Cancelado'
}

const statusColor = (status) => statusColors[status] || 'bg-gray-100 text-gray-800'
const statusLabel = (status) => statusLabels[status] || status

const formatDate = (timestamp) => {
  if (!timestamp) return ''
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
  return date.toLocaleDateString('es-CL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

onMounted(async () => {
  if (currentUser.value) {
    await loadOrdersByUser(currentUser.value.uid)
  }
})

watch(currentUser, async (user) => {
  if (user) {
    await loadOrdersByUser(user.uid)
  }
})
</script>
