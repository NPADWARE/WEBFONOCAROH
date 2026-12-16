<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-white flex items-center justify-center">
    <div class="container mx-auto px-6 py-12">
      <div class="max-w-2xl mx-auto text-center">
        
        <!-- Animación de éxito -->
        <div class="mb-8">
          <div class="w-32 h-32 mx-auto bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce-slow">
            <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
        </div>
        
        <!-- Mensaje principal -->
        <h1 class="text-4xl md:text-5xl font-black text-green-600 mb-4">
          ¡Pago Exitoso! 🎉
        </h1>
        
        <p class="text-xl text-green-700 mb-8">
          Tu pedido ha sido procesado correctamente
        </p>
        
        <!-- Detalles del pedido -->
        <div class="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-green-100">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Detalles de tu Pedido</h2>
          
          <!-- Información de la orden -->
          <div v-if="orderDetails" class="text-left space-y-4">
            <div class="flex justify-between items-center py-3 border-b border-gray-100">
              <span class="font-semibold text-gray-700">Numero de Orden:</span>
              <span class="font-mono text-purple-600 font-bold">{{ orderDetails.orderNumber || orderDetails.id }}</span>
            </div>

            <div class="flex justify-between items-center py-3 border-b border-gray-100">
              <span class="font-semibold text-gray-700">Email:</span>
              <span class="text-gray-600">{{ orderDetails.customer?.email }}</span>
            </div>

            <div class="flex justify-between items-center py-3 border-b border-gray-100">
              <span class="font-semibold text-gray-700">Total Pagado:</span>
              <span class="text-2xl font-black text-green-600">{{ formatPrice(orderDetails.totals?.total || 0) }}</span>
            </div>

            <div class="flex justify-between items-center py-3 border-b border-gray-100">
              <span class="font-semibold text-gray-700">Metodo de Pago:</span>
              <span class="text-gray-600 capitalize">{{ getPaymentMethodName(orderDetails.paymentMethod) }}</span>
            </div>

            <div class="flex justify-between items-center py-3">
              <span class="font-semibold text-gray-700">Estado:</span>
              <span v-if="orderDetails.status === 'pagado'" class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                Pagado
              </span>
              <span v-else-if="orderDetails.status === 'pendiente'" class="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                Pendiente de confirmacion
              </span>
              <span v-else class="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-semibold">
                {{ orderDetails.status }}
              </span>
            </div>
          </div>
          
          <!-- Loading state -->
          <div v-else class="flex items-center justify-center py-8">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mr-3"></div>
            <span class="text-gray-600">Cargando detalles del pedido...</span>
          </div>
        </div>
        
        <!-- Próximos pasos -->
        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 mb-8 border border-blue-200">
          <h3 class="text-xl font-bold text-blue-900 mb-4">📋 Próximos Pasos</h3>
          <div class="text-left space-y-3 text-blue-800">
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">1</div>
              <div>
                <p class="font-semibold">Confirmación por Email</p>
                <p class="text-sm text-blue-600">Recibirás un email de confirmación con todos los detalles de tu pedido en los próximos minutos.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">2</div>
              <div>
                <p class="font-semibold">Preparación del Pedido</p>
                <p class="text-sm text-blue-600">Nuestro equipo preparara tu pedido con el maximo cuidado.</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">3</div>
              <div>
                <p class="font-semibold">Envío y Entrega</p>
                <p class="text-sm text-blue-600">Tu pedido será enviado en 24-48 horas hábiles a la dirección proporcionada.</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Información de contacto -->
        <div class="bg-purple-50 rounded-3xl p-6 mb-8 border border-purple-200">
          <h3 class="text-lg font-bold text-purple-900 mb-3">¿Necesitas ayuda?</h3>
          <p class="text-purple-700 mb-4">
            Si tienes alguna pregunta sobre tu pedido, no dudes en contactarnos:
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:fonocaroh@gmail.com" class="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              fonocaroh@gmail.com
            </a>
            <a href="tel:+56942614585" class="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              +56 9 1234 5678
            </a>
          </div>
        </div>
        
        <!-- Botones de acción -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink 
            to="/"
            class="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            Volver al Inicio
          </NuxtLink>
          
          <NuxtLink
            to="/productos"
            class="inline-flex items-center justify-center px-8 py-4 border-2 border-purple-300 text-purple-600 rounded-xl font-bold hover:bg-purple-50 transition-all duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
            </svg>
            Ver mas Productos
          </NuxtLink>
          
          <button
            @click="printReceipt"
            class="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
            </svg>
            Imprimir Recibo
          </button>
        </div>
        
        <!-- Mensaje de agradecimiento -->
        <div class="mt-12 p-8 bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl border border-pink-200">
          <h3 class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-4">
            ¡Gracias por confiar en FONOCAROH! 💜
          </h3>
          <p class="text-gray-700 leading-relaxed">
            Tu inversión en productos de calidad profesional te ayudará a brindar el mejor cuidado a tus pacientes. 
            Estamos aquí para apoyarte en tu práctica fonoaudiológica.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const { formatPrice } = usePayments()
const { clearCart } = useCart()
const route = useRoute()

useSeoMeta({
  title: 'Pago Exitoso - Gracias por tu compra | FONOCAROH',
  description: 'Tu pedido ha sido procesado exitosamente. Recibiras una confirmacion por email.',
  robots: 'noindex, nofollow'
})

definePageMeta({
  title: 'Pago Exitoso',
  layout: 'minimal'
})

const orderDetails = ref(null)

const getPaymentMethodName = (methodId) => {
  const methods = {
    'mercadopago': 'Mercado Pago',
    'webpay': 'WebPay Plus'
  }
  return methods[methodId] || methodId
}

const printReceipt = () => {
  window.print()
}

const fetchOrderStatus = async (orderId) => {
  try {
    const data = await $fetch('/api/checkout/order-status', {
      params: { order_id: orderId }
    })
    orderDetails.value = data
  } catch (err) {
    console.error('Error fetching order status:', err)
  }
}

onMounted(async () => {
  const orderId = route.query.order_id

  if (orderId) {
    // Fetch real status from server
    await fetchOrderStatus(orderId)

    // If status is still pending, poll a few times (webhook may be processing)
    if (orderDetails.value?.status === 'pendiente') {
      let attempts = 0
      const poll = setInterval(async () => {
        attempts++
        await fetchOrderStatus(orderId)
        if (orderDetails.value?.status !== 'pendiente' || attempts >= 5) {
          clearInterval(poll)
        }
      }, 3000)
    }
  } else {
    // Fallback: load from localStorage (for cases without order_id in URL)
    try {
      const savedOrder = localStorage.getItem('currentOrder')
      if (savedOrder) {
        orderDetails.value = JSON.parse(savedOrder)
      }
    } catch {}
  }

  // Clean up
  localStorage.removeItem('currentOrder')
  clearCart()
})
</script>

<style scoped>
@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}

/* Estilos para impresión */
@media print {
  .no-print {
    display: none !important;
  }
  
  body {
    -webkit-print-color-adjust: exact;
    color-adjust: exact;
  }
}

/* Mejoras de accesibilidad */
@media (prefers-reduced-motion: reduce) {
  .animate-bounce-slow {
    animation: none;
  }
}
</style>