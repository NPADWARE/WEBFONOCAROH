<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Gestion de Pedidos</h1>
      <p class="text-gray-600 mt-2">Administra los pedidos de productos de tus clientes</p>
    </div>

    <div class="max-w-7xl mx-auto">

      <!-- Help guide (collapsible) -->
      <div class="mb-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl overflow-hidden">
        <button
          @click="showGuide = !showGuide"
          class="w-full flex items-center justify-between px-6 py-4 text-left"
        >
          <div class="flex items-center gap-3">
            <span class="text-2xl">📖</span>
            <div>
              <h3 class="font-bold text-amber-900">Como gestionar los pedidos</h3>
              <p class="text-sm text-amber-700">Haz clic para {{ showGuide ? 'ocultar' : 'ver' }} la guia paso a paso</p>
            </div>
          </div>
          <svg class="w-5 h-5 text-amber-600 transition-transform" :class="{ 'rotate-180': showGuide }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
        </button>
        <div v-if="showGuide" class="px-6 pb-5 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div class="bg-white rounded-lg p-4 border border-amber-100">
              <div class="flex items-center gap-2 mb-2">
                <span class="w-7 h-7 bg-yellow-100 text-yellow-800 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                <h4 class="font-bold text-gray-900 text-sm">Pendiente</h4>
              </div>
              <p class="text-xs text-gray-600">El cliente hizo el pedido pero aun no se confirma el pago. <strong>No despachar todavia.</strong></p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-amber-100">
              <div class="flex items-center gap-2 mb-2">
                <span class="w-7 h-7 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                <h4 class="font-bold text-gray-900 text-sm">Pagado</h4>
              </div>
              <p class="text-xs text-gray-600">El pago fue confirmado. <strong>Ahora debes preparar los productos para enviar.</strong></p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-amber-100">
              <div class="flex items-center gap-2 mb-2">
                <span class="w-7 h-7 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                <h4 class="font-bold text-gray-900 text-sm">Procesando</h4>
              </div>
              <p class="text-xs text-gray-600">Estas preparando el pedido (empacando productos). Cambia a este estado cuando empieces a prepararlo.</p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-amber-100">
              <div class="flex items-center gap-2 mb-2">
                <span class="w-7 h-7 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                <h4 class="font-bold text-gray-900 text-sm">Enviado</h4>
              </div>
              <p class="text-xs text-gray-600"><strong>Ya entregaste el paquete a la empresa de envio.</strong> Se le envia un email al cliente avisandole.</p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-amber-100">
              <div class="flex items-center gap-2 mb-2">
                <span class="w-7 h-7 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center text-xs font-bold">5</span>
                <h4 class="font-bold text-gray-900 text-sm">Entregado</h4>
              </div>
              <p class="text-xs text-gray-600">El cliente ya recibio su pedido. Cambia a este estado cuando confirmes la entrega. Puedes enviar un email de seguimiento.</p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-amber-100">
              <div class="flex items-center gap-2 mb-2">
                <span class="w-7 h-7 bg-red-100 text-red-800 rounded-full flex items-center justify-center text-xs font-bold">X</span>
                <h4 class="font-bold text-gray-900 text-sm">Cancelado</h4>
              </div>
              <p class="text-xs text-gray-600">El pedido fue cancelado (por el cliente o porque el pago no se completo). <strong>No despachar.</strong></p>
            </div>
          </div>
          <div class="bg-white rounded-lg p-4 border border-amber-100">
            <h4 class="font-bold text-gray-900 text-sm mb-2">Como cambiar el estado de un pedido:</h4>
            <ol class="text-xs text-gray-600 space-y-1 list-decimal list-inside">
              <li>Busca el pedido en la tabla de abajo</li>
              <li>En la columna "Acciones", usa el <strong>selector desplegable</strong> para elegir el nuevo estado</li>
              <li>El cambio se guarda automaticamente</li>
              <li>Si cambias a "Enviado" o "Entregado", se envia un email al cliente automaticamente</li>
              <li>Haz clic en <strong>"Ver"</strong> para ver todos los detalles del pedido (productos, direccion, etc.)</li>
            </ol>
          </div>
        </div>
      </div>

      <!-- Status filters -->
      <div class="mb-6">
        <div class="flex items-center gap-2 mb-3">
          <h3 class="text-sm font-semibold text-gray-700">Filtrar por estado:</h3>
          <div class="relative group">
            <svg class="w-4 h-4 text-gray-400 cursor-help" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-gray-900 text-white text-xs rounded-lg p-3 hidden group-hover:block z-10 shadow-lg">
              Usa estos botones para ver solo los pedidos de un estado en particular. El numero indica cuantos pedidos hay en cada estado.
              <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        </div>
        <div class="flex gap-2 flex-wrap">
          <button
            v-for="status in statusFilters"
            :key="status.value"
            @click="activeFilter = status.value"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-semibold transition-all',
              activeFilter === status.value
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
          >
            {{ status.label }}
            <span v-if="getCountForStatus(status.value)" class="ml-1 px-1.5 py-0.5 text-xs rounded-full"
              :class="activeFilter === status.value ? 'bg-purple-500' : 'bg-gray-300'">
              {{ getCountForStatus(status.value) }}
            </span>
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando pedidos...</p>
      </div>

      <!-- Empty -->
      <div v-else-if="filteredOrders.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay pedidos{{ activeFilter ? ' con este estado' : '' }}</h3>
        <p class="text-gray-600">
          {{ activeFilter ? 'Prueba seleccionando otro filtro o "Todos".' : 'Los pedidos apareceran aqui cuando los clientes compren productos.' }}
        </p>
      </div>

      <!-- Orders table -->
      <div v-else class="bg-white rounded-lg shadow-lg overflow-hidden">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orden</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pago</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Estado
                <div class="relative inline-block group ml-1">
                  <svg class="w-3.5 h-3.5 text-gray-400 cursor-help inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-gray-900 text-white text-xs rounded-lg p-3 hidden group-hover:block z-10 shadow-lg normal-case font-normal">
                    El estado actual del pedido. Se actualiza automaticamente cuando el pago se confirma.
                    <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                Acciones
                <div class="relative inline-block group ml-1">
                  <svg class="w-3.5 h-3.5 text-gray-400 cursor-help inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div class="absolute bottom-full right-0 mb-2 w-56 bg-gray-900 text-white text-xs rounded-lg p-3 hidden group-hover:block z-10 shadow-lg normal-case font-normal">
                    "Ver" muestra los detalles completos. El selector te permite cambiar el estado del pedido.
                    <div class="absolute top-full right-4 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="order in filteredOrders" :key="order.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="font-mono text-sm font-semibold text-purple-600">{{ order.orderNumber }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ order.customer?.name }}</div>
                <div class="text-sm text-gray-500">{{ order.customer?.email }}</div>
                <div v-if="order.customer?.phone" class="text-xs text-gray-400">{{ order.customer?.phone }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-bold text-gray-900">{{ formatPrice(order.totals?.total || 0) }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm text-gray-600 capitalize">{{ order.paymentMethod }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="getStatusClasses(order.status)" class="px-2 py-1 rounded-full text-xs font-semibold">
                  {{ getStatusLabel(order.status) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(order.createdAt) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center space-x-1">
                <button @click="openOrderDetail(order)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Ver
                </button>
                <select
                  :value="order.status"
                  @change="handleStatusChange(order, $event.target.value)"
                  class="text-xs border border-gray-300 rounded px-2 py-1"
                  title="Cambiar estado del pedido"
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="pagado">Pagado</option>
                  <option value="procesando">Procesando</option>
                  <option value="enviado">Enviado</option>
                  <option value="entregado">Entregado</option>
                  <option value="cancelado">Cancelado</option>
                </select>
                <button
                  v-if="order.status === 'entregado'"
                  @click="sendFollowUp(order)"
                  :disabled="sendingFollowUp === order.id"
                  class="text-pink-600 hover:text-pink-800 text-xs font-medium disabled:opacity-50"
                  title="Enviar email de seguimiento post-compra al cliente"
                >
                  {{ sendingFollowUp === order.id ? '...' : 'Seguimiento' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Order detail modal -->
    <div v-if="selectedOrder" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h2 class="text-2xl font-bold">Pedido {{ selectedOrder.orderNumber }}</h2>
              <span :class="getStatusClasses(selectedOrder.status)" class="px-2 py-1 rounded-full text-xs font-semibold mt-1 inline-block">
                {{ getStatusLabel(selectedOrder.status) }}
              </span>
            </div>
            <button @click="selectedOrder = null" class="p-2 hover:bg-gray-100 rounded-lg">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <!-- Next step hint -->
          <div v-if="getNextStepHint(selectedOrder.status)" class="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div class="flex items-start gap-3">
              <span class="text-xl">💡</span>
              <div>
                <h4 class="font-bold text-blue-900 text-sm">Que hacer ahora?</h4>
                <p class="text-sm text-blue-800">{{ getNextStepHint(selectedOrder.status) }}</p>
              </div>
            </div>
          </div>

          <!-- Customer -->
          <div class="mb-6">
            <h3 class="font-semibold text-gray-900 mb-2">Cliente</h3>
            <div class="bg-gray-50 p-4 rounded-lg text-sm space-y-1">
              <p><span class="font-medium">Nombre:</span> {{ selectedOrder.customer?.name }}</p>
              <p><span class="font-medium">Email:</span> {{ selectedOrder.customer?.email }}</p>
              <p v-if="selectedOrder.customer?.phone"><span class="font-medium">Telefono:</span> {{ selectedOrder.customer?.phone }}</p>
              <p v-if="selectedOrder.customer?.rut"><span class="font-medium">RUT:</span> {{ selectedOrder.customer?.rut }}</p>
            </div>
          </div>

          <!-- Shipping -->
          <div class="mb-6">
            <h3 class="font-semibold text-gray-900 mb-2">Direccion de Envio</h3>
            <div class="bg-gray-50 p-4 rounded-lg text-sm space-y-1">
              <p><span class="font-medium">Direccion:</span> {{ selectedOrder.shipping?.address }}</p>
              <p><span class="font-medium">Ciudad:</span> {{ selectedOrder.shipping?.city }}</p>
              <p><span class="font-medium">Region:</span> {{ selectedOrder.shipping?.region }}</p>
              <p v-if="selectedOrder.shipping?.comments">
                <span class="font-medium">Comentarios del cliente:</span>
                <span class="text-orange-700 font-medium"> {{ selectedOrder.shipping?.comments }}</span>
              </p>
            </div>
          </div>

          <!-- Items -->
          <div class="mb-6">
            <h3 class="font-semibold text-gray-900 mb-2">Productos del pedido</h3>
            <div class="space-y-2">
              <div v-for="item in selectedOrder.items" :key="item.productId" class="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <img v-if="item.imageUrl" :src="item.imageUrl" class="w-12 h-12 rounded object-cover" />
                <div class="flex-1">
                  <p class="font-medium text-sm">{{ item.name }}</p>
                  <p class="text-xs text-gray-500">Cantidad: {{ item.quantity }}</p>
                </div>
                <span class="font-bold text-sm">{{ formatPrice(item.price * item.quantity) }}</span>
              </div>
            </div>
          </div>

          <!-- Totals -->
          <div class="border-t pt-4 space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-600">Subtotal</span>
              <span>{{ formatPrice(selectedOrder.totals?.subtotal || 0) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Envio</span>
              <span>{{ selectedOrder.totals?.shipping ? formatPrice(selectedOrder.totals.shipping) : 'Gratis' }}</span>
            </div>
            <div class="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span class="text-purple-600">{{ formatPrice(selectedOrder.totals?.total || 0) }}</span>
            </div>
          </div>

          <!-- Quick status change in modal -->
          <div class="mt-6 pt-4 border-t">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Cambiar estado de este pedido:</label>
            <div class="flex gap-2">
              <select
                :value="selectedOrder.status"
                @change="handleStatusChangeFromModal($event.target.value)"
                class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="pendiente">Pendiente</option>
                <option value="pagado">Pagado</option>
                <option value="procesando">Procesando</option>
                <option value="enviado">Enviado</option>
                <option value="entregado">Entregado</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>
          </div>

          <button @click="selectedOrder = null" class="mt-4 w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { orders, loading, loadOrders, updateOrderStatus } = useOrders()
const { formatPrice } = usePayments()

const activeFilter = ref('')
const selectedOrder = ref(null)
const sendingFollowUp = ref(null)
const showGuide = ref(false)

const statusFilters = [
  { value: '', label: 'Todos' },
  { value: 'pendiente', label: 'Pendientes' },
  { value: 'pagado', label: 'Pagados' },
  { value: 'procesando', label: 'Procesando' },
  { value: 'enviado', label: 'Enviados' },
  { value: 'entregado', label: 'Entregados' },
  { value: 'cancelado', label: 'Cancelados' }
]

const filteredOrders = computed(() => {
  if (!activeFilter.value) return orders.value
  return orders.value.filter(o => o.status === activeFilter.value)
})

const getCountForStatus = (status) => {
  if (!status) return orders.value.length
  return orders.value.filter(o => o.status === status).length
}

const getStatusLabel = (status) => {
  const labels = {
    pendiente: 'Pendiente',
    pagado: 'Pagado',
    procesando: 'Procesando',
    enviado: 'Enviado',
    entregado: 'Entregado',
    cancelado: 'Cancelado'
  }
  return labels[status] || status
}

const getStatusClasses = (status) => {
  const classes = {
    pendiente: 'bg-yellow-100 text-yellow-800',
    pagado: 'bg-green-100 text-green-800',
    procesando: 'bg-blue-100 text-blue-800',
    enviado: 'bg-indigo-100 text-indigo-800',
    entregado: 'bg-emerald-100 text-emerald-800',
    cancelado: 'bg-red-100 text-red-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getNextStepHint = (status) => {
  const hints = {
    pendiente: 'Este pedido esta esperando que se confirme el pago. No lo despachas todavia. Si el pago se confirma automaticamente cambiara a "Pagado".',
    pagado: 'El pago fue confirmado. Ahora debes preparar los productos y cambiar el estado a "Procesando" cuando empieces a empacarlo.',
    procesando: 'Ya estas preparando el pedido. Cuando lo entregues a la empresa de envios, cambia el estado a "Enviado". Se le avisara al cliente por email.',
    enviado: 'El pedido ya fue enviado. Cuando confirmes que el cliente lo recibio, cambia el estado a "Entregado".',
    entregado: 'El cliente ya recibio su pedido. Puedes enviar un email de seguimiento para pedirle su opinion.',
    cancelado: 'Este pedido fue cancelado. No requiere accion.'
  }
  return hints[status] || ''
}

const formatDate = (timestamp) => {
  if (!timestamp) return '—'
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
  return date.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const openOrderDetail = (order) => {
  selectedOrder.value = order
}

const handleStatusChange = async (order, newStatus) => {
  try {
    await updateOrderStatus(order.id, newStatus)
    await loadOrders()

    // Auto-send email for shipping-related status changes
    const emailStatuses = ['enviado', 'entregado']
    if (emailStatuses.includes(newStatus)) {
      try {
        await $fetch('/api/admin/orders/send-status-update', {
          method: 'POST',
          body: { orderId: order.id, status: newStatus }
        })
      } catch (emailErr) {
        console.error('Error sending status email:', emailErr)
      }
    }
  } catch (err) {
    console.error('Error updating order status:', err)
    alert('Error al actualizar el estado')
  }
}

const handleStatusChangeFromModal = async (newStatus) => {
  if (!selectedOrder.value) return
  await handleStatusChange(selectedOrder.value, newStatus)
  // Update the modal's order reference
  const updated = orders.value.find(o => o.id === selectedOrder.value.id)
  if (updated) selectedOrder.value = updated
}

const sendFollowUp = async (order) => {
  sendingFollowUp.value = order.id
  try {
    await $fetch('/api/admin/orders/send-status-update', {
      method: 'POST',
      body: { orderId: order.id, type: 'follow-up' }
    })
    alert('Email de seguimiento enviado')
  } catch (err) {
    console.error('Error sending follow-up:', err)
    alert('Error al enviar email de seguimiento')
  } finally {
    sendingFollowUp.value = null
  }
}

onMounted(() => {
  loadOrders()
})

definePageMeta({
  title: 'Gestionar Pedidos',
  layout: 'admin',
  middleware: 'admin'
})
</script>
