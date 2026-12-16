<template>
  <div class="p-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Email Marketing</h1>
      <p class="text-gray-600 mt-2">Gestiona suscriptores y envia campanas de email</p>
    </div>

    <div class="max-w-7xl mx-auto">
      <!-- Tabs -->
      <div class="flex gap-1 mb-8 bg-gray-100 rounded-lg p-1 max-w-md">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'flex-1 px-4 py-2 rounded-md text-sm font-semibold transition-all',
            activeTab === tab.id
              ? 'bg-white text-purple-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Subscribers Tab -->
      <div v-if="activeTab === 'subscribers'">
        <!-- Stats -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <p class="text-sm font-medium text-gray-600">Total Suscriptores</p>
            <p class="text-3xl font-bold text-gray-900">{{ subscriberStats.total }}</p>
          </div>
          <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <p class="text-sm font-medium text-gray-600">Activos</p>
            <p class="text-3xl font-bold text-green-600">{{ subscriberStats.active }}</p>
          </div>
          <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
            <p class="text-sm font-medium text-gray-600">Desuscritos</p>
            <p class="text-3xl font-bold text-red-600">{{ subscriberStats.unsubscribed }}</p>
          </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p class="mt-4 text-gray-600">Cargando suscriptores...</p>
        </div>

        <!-- Subscribers table -->
        <div v-else-if="subscribers.length > 0" class="bg-white rounded-lg shadow-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="sub in subscribers" :key="sub.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm text-gray-900">{{ sub.email }}</td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ sub.firstName || '—' }}</td>
                <td class="px-6 py-4">
                  <span :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    sub.unsubscribed
                      ? 'bg-red-100 text-red-800'
                      : 'bg-green-100 text-green-800'
                  ]">
                    {{ sub.unsubscribed ? 'Desuscrito' : 'Activo' }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-500">
                  {{ formatDate(sub.createdAt) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="bg-white rounded-lg shadow-lg p-12 text-center">
          <p class="text-gray-600">No hay suscriptores aun</p>
        </div>
      </div>

      <!-- Campaigns Tab -->
      <div v-if="activeTab === 'campaigns'">
        <div class="bg-white rounded-xl shadow-lg p-8">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Nueva Campana</h2>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Asunto del email *</label>
              <input
                v-model="campaign.subject"
                type="text"
                placeholder="Ej: Nuevos productos disponibles en FONOCAROH"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Contenido del email * (HTML permitido)</label>
              <textarea
                v-model="campaign.content"
                rows="8"
                placeholder="Escribe el contenido de tu campana..."
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              ></textarea>
            </div>

            <!-- Product selector -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Incluir productos (opcional)</label>
              <div v-if="productsList.length > 0" class="max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3 space-y-2">
                <label v-for="product in productsList" :key="product.id" class="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    :value="product.id"
                    v-model="campaign.selectedProductIds"
                    class="rounded text-purple-600 focus:ring-purple-500"
                  />
                  <span class="text-sm text-gray-700">{{ product.name }}</span>
                  <span class="text-xs text-gray-500 ml-auto">${{ formatPrice(product.price) }}</span>
                </label>
              </div>
              <p v-else class="text-sm text-gray-500">Carga productos para incluirlos en la campana</p>
            </div>

            <!-- Actions -->
            <div class="flex gap-3 pt-4 border-t">
              <button
                @click="handleTestEmail"
                :disabled="!campaign.subject || !campaign.content || sendingTest"
                class="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ sendingTest ? 'Enviando...' : 'Enviar Prueba' }}
              </button>
              <button
                @click="handleSendCampaign"
                :disabled="!campaign.subject || !campaign.content || sendingCampaign"
                class="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ sendingCampaign ? 'Enviando...' : `Enviar a ${subscriberStats.active} suscriptores` }}
              </button>
            </div>

            <p v-if="campaignMessage" :class="campaignMessageError ? 'text-red-600' : 'text-green-600'" class="text-sm font-medium">
              {{ campaignMessage }}
            </p>
          </div>
        </div>
      </div>

      <!-- Config Tab -->
      <div v-if="activeTab === 'config'">
        <div class="bg-white rounded-xl shadow-lg p-8">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Configuracion</h2>

          <div class="space-y-4">
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-sm font-medium text-gray-700">Proveedor de Email</p>
              <p class="text-sm text-gray-600 mt-1">Resend</p>
            </div>
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-sm font-medium text-gray-700">Remitente Newsletter</p>
              <p class="text-sm text-gray-600 mt-1">FONOCAROH &lt;novedades@fonocaroh.com&gt;</p>
            </div>
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-sm font-medium text-gray-700">Remitente Pedidos</p>
              <p class="text-sm text-gray-600 mt-1">FONOCAROH &lt;pedidos@fonocaroh.com&gt;</p>
            </div>
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-sm font-medium text-gray-700">Suscriptores Activos</p>
              <p class="text-2xl font-bold text-purple-600 mt-1">{{ subscriberStats.active }}</p>
            </div>
          </div>

          <div class="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p class="text-sm text-yellow-800">
              <strong>Nota:</strong> El Audience ID de Resend debe configurarse en la variable de entorno
              <code class="bg-yellow-100 px-1 rounded">NUXT_RESEND_AUDIENCE_ID</code>. Crea un audience en el
              <a href="https://resend.com/audiences" target="_blank" class="underline font-medium">dashboard de Resend</a> si aun no tienes uno.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const { subscribers, loading, subscriberCount, loadSubscribers, sendCampaign, sendTestEmail } = useNewsletter()
const { products: productsList, loadProducts } = useProducts()

const activeTab = ref('subscribers')
const tabs = [
  { id: 'subscribers', label: 'Suscriptores' },
  { id: 'campaigns', label: 'Campanas' },
  { id: 'config', label: 'Config' }
]

const subscriberStats = reactive({
  total: 0,
  active: 0,
  unsubscribed: 0
})

const campaign = reactive({
  subject: '',
  content: '',
  selectedProductIds: []
})

const sendingTest = ref(false)
const sendingCampaign = ref(false)
const campaignMessage = ref('')
const campaignMessageError = ref(false)

const formatPrice = (price) => {
  return new Intl.NumberFormat('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price)
}

const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  try {
    return new Date(dateStr).toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' })
  } catch {
    return dateStr
  }
}

const handleTestEmail = async () => {
  sendingTest.value = true
  campaignMessage.value = ''
  try {
    await sendTestEmail(campaign.subject, campaign.content, campaign.selectedProductIds.length > 0 ? campaign.selectedProductIds : undefined)
    campaignMessage.value = 'Email de prueba enviado a fonocaroh@gmail.com'
    campaignMessageError.value = false
  } catch (err) {
    campaignMessage.value = 'Error al enviar email de prueba'
    campaignMessageError.value = true
    console.error(err)
  } finally {
    sendingTest.value = false
  }
}

const handleSendCampaign = async () => {
  if (!confirm(`¿Enviar campana "${campaign.subject}" a ${subscriberStats.active} suscriptores activos?`)) return

  sendingCampaign.value = true
  campaignMessage.value = ''
  try {
    const res = await sendCampaign(campaign.subject, campaign.content, campaign.selectedProductIds.length > 0 ? campaign.selectedProductIds : undefined)
    campaignMessage.value = `Campana enviada exitosamente a ${res.emailsSent} suscriptores`
    campaignMessageError.value = false
  } catch (err) {
    campaignMessage.value = 'Error al enviar campana'
    campaignMessageError.value = true
    console.error(err)
  } finally {
    sendingCampaign.value = false
  }
}

const loadData = async () => {
  await loadSubscribers()
  subscriberStats.total = subscribers.value.length
  subscriberStats.active = subscribers.value.filter(s => !s.unsubscribed).length
  subscriberStats.unsubscribed = subscribers.value.filter(s => s.unsubscribed).length
}

onMounted(async () => {
  await Promise.all([loadData(), loadProducts()])
})

definePageMeta({
  title: 'Email Marketing',
  layout: 'admin',
  middleware: 'admin'
})
</script>
