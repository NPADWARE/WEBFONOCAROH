<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">

    <!-- Header -->
    <section class="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl font-bold mb-4">Finalizar Compra</h1>
          <p class="text-purple-100 text-lg">Completa tu pedido de productos profesionales</p>
        </div>
      </div>
    </section>

    <div class="py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto">

          <!-- Load error (cart has items but products couldn't be fetched) -->
          <div v-if="loadError && !loadingCart" class="text-center py-16">
            <div class="max-w-md mx-auto">
              <div class="w-20 h-20 mx-auto mb-6 bg-amber-100 rounded-full flex items-center justify-center">
                <svg class="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
                </svg>
              </div>
              <h2 class="text-xl font-bold text-gray-700 mb-3">{{ loadError }}</h2>
              <p class="text-gray-500 mb-6 text-sm">Tienes {{ items.length }} producto(s) en tu carrito pero no pudimos cargar sus detalles.</p>
              <div class="flex justify-center gap-4">
                <button
                  @click="revalidateCart"
                  class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300"
                >
                  Reintentar
                </button>
                <NuxtLink
                  to="/productos"
                  class="inline-flex items-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition-all"
                >
                  Ver Productos
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Empty cart -->
          <div v-else-if="cartItems.length === 0 && !loadingCart" class="text-center py-16">
            <div class="w-32 h-32 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"/>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-600 mb-4">Tu carrito esta vacio</h2>
            <p class="text-gray-500 mb-6">Agrega algunos productos antes de proceder al checkout</p>
            <NuxtLink
              to="/productos"
              class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300"
            >
              Ver Productos
            </NuxtLink>
          </div>

          <!-- Loading -->
          <div v-else-if="loadingCart" class="text-center py-16">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p class="mt-4 text-gray-600">Cargando carrito...</p>
          </div>

          <!-- Validation errors -->
          <div v-else-if="validationErrors.length > 0" class="max-w-2xl mx-auto">
            <div class="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
              <svg class="w-16 h-16 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
              </svg>
              <h2 class="text-xl font-bold text-red-800 mb-4">Hay problemas con tu carrito</h2>
              <ul class="text-left space-y-2 mb-6">
                <li v-for="(err, i) in validationErrors" :key="i" class="flex items-start gap-2 text-red-700">
                  <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                  <span>{{ err }}</span>
                </li>
              </ul>
              <div class="flex justify-center gap-4">
                <NuxtLink to="/productos"
                  class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300">
                  Volver a Productos
                </NuxtLink>
                <button @click="revalidateCart"
                  class="inline-flex items-center px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-all">
                  Reintentar
                </button>
              </div>
            </div>
          </div>

          <!-- Checkout form -->
          <div v-else class="lg:grid lg:grid-cols-12 lg:gap-12">

            <!-- Form (Left) -->
            <div class="lg:col-span-7">
              <form @submit.prevent="processCheckout" class="space-y-8">

                <!-- Personal info -->
                <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                  <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span class="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">1</span>
                    Informacion Personal
                  </h2>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo *</label>
                      <input v-model="customerData.name" type="text" required placeholder="Ej: Maria Gonzalez"
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input v-model="customerData.email" type="email" required placeholder="maria@ejemplo.com"
                        :readonly="isAuthenticated"
                        :class="isAuthenticated ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''"
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Telefono</label>
                      <input v-model="customerData.phone" type="tel" placeholder="+56 9 1234 5678"
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">RUT (Opcional)</label>
                      <input v-model="customerData.rut" type="text" placeholder="12.345.678-9"
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                    </div>
                  </div>
                </div>

                <!-- Shipping -->
                <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                  <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span class="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">2</span>
                    Direccion de Envio
                  </h2>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="md:col-span-2">
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Direccion *</label>
                      <input v-model="shippingData.address" type="text" required placeholder="Av. Providencia 123, Depto 45"
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Ciudad *</label>
                      <input v-model="shippingData.city" type="text" required placeholder="Santiago"
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Region *</label>
                      <select v-model="shippingData.region" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                        <option value="">Selecciona una region</option>
                        <option value="metropolitana">Region Metropolitana</option>
                        <option value="valparaiso">Valparaiso</option>
                        <option value="biobio">Bio Bio</option>
                        <option value="araucania">La Araucania</option>
                        <option value="los-lagos">Los Lagos</option>
                        <option value="coquimbo">Coquimbo</option>
                        <option value="ohiggins">O'Higgins</option>
                        <option value="maule">Maule</option>
                        <option value="antofagasta">Antofagasta</option>
                        <option value="tarapaca">Tarapaca</option>
                        <option value="atacama">Atacama</option>
                        <option value="los-rios">Los Rios</option>
                        <option value="aysen">Aysen</option>
                        <option value="magallanes">Magallanes</option>
                        <option value="arica">Arica y Parinacota</option>
                      </select>
                    </div>
                  </div>
                  <div class="mt-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Comentarios de entrega (Opcional)</label>
                    <textarea v-model="shippingData.comments" rows="3" placeholder="Instrucciones especiales..."
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"></textarea>
                  </div>
                </div>

                <!-- Save profile checkbox -->
                <div v-if="isAuthenticated" class="flex items-center gap-3 px-2">
                  <input id="save-profile" v-model="saveProfileData" type="checkbox"
                    class="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                  <label for="save-profile" class="text-sm text-gray-700">Guardar estos datos en mi perfil para futuras compras</label>
                </div>

                <!-- Payment method -->
                <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                  <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span class="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">3</span>
                    Metodo de Pago
                  </h2>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div v-for="method in availablePaymentMethods" :key="method.id" class="relative">
                      <input :id="`payment-${method.id}`" v-model="selectedPaymentMethod" :value="method.id" type="radio" name="payment-method" class="peer sr-only" />
                      <label :for="`payment-${method.id}`"
                        class="flex items-center p-4 bg-gray-50 border-2 border-gray-200 rounded-xl cursor-pointer transition-all peer-checked:border-purple-500 peer-checked:bg-purple-50 hover:border-purple-300">
                        <div class="flex items-center gap-3 flex-1">
                          <span class="text-2xl">{{ method.icon }}</span>
                          <div>
                            <div class="font-semibold text-gray-900 flex items-center gap-2">
                              {{ method.name }}
                              <span v-if="method.popular" class="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full font-bold">POPULAR</span>
                              <span v-if="method.secure" class="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full font-bold">SEGURO</span>
                            </div>
                            <div class="text-sm text-gray-600">{{ method.description }}</div>
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Submit -->
                <div class="flex justify-between items-center">
                  <NuxtLink to="/productos"
                    class="inline-flex items-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition-all">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                    </svg>
                    Seguir Comprando
                  </NuxtLink>
                  <button type="submit" :disabled="!canSubmit || isProcessing"
                    class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                    <div v-if="isProcessing" class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    <svg v-else class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                    </svg>
                    {{ isProcessing ? 'Procesando...' : 'Proceder al Pago' }}
                  </button>
                </div>
              </form>
            </div>

            <!-- Order summary (Right) -->
            <div class="lg:col-span-5 mt-8 lg:mt-0">
              <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 sticky top-8">
                <h2 class="text-2xl font-bold text-gray-900 mb-6">Resumen del Pedido</h2>

                <!-- Products -->
                <div class="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  <div v-for="item in cartItems" :key="item.productId" class="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                    <img :src="item.product.imageUrl || item.product.image" :alt="item.product.name" class="w-16 h-16 rounded-lg object-cover" />
                    <div class="flex-1 min-w-0">
                      <h4 class="font-semibold text-gray-900 text-sm truncate">{{ item.product.name }}</h4>
                      <p class="text-purple-600 font-bold text-sm">{{ formatPrice(item.product.price) }} x {{ item.quantity }}</p>
                    </div>
                    <span class="font-bold text-gray-900 text-sm">{{ formatPrice(item.product.price * item.quantity) }}</span>
                  </div>
                </div>

                <!-- Totals -->
                <div class="border-t border-gray-200 pt-6 space-y-3">
                  <div class="flex justify-between text-gray-600">
                    <span>Subtotal ({{ totalItemCount }} productos)</span>
                    <span>{{ formatPrice(subtotal) }}</span>
                  </div>
                  <div class="flex justify-between text-gray-600">
                    <span>Envio</span>
                    <span class="text-green-600 font-semibold">GRATIS</span>
                  </div>
                  <div class="border-t border-gray-200 pt-4">
                    <div class="flex justify-between items-center">
                      <span class="text-xl font-bold text-gray-900">Total:</span>
                      <span class="text-2xl font-black text-purple-600">{{ formatPrice(subtotal) }}</span>
                    </div>
                  </div>
                </div>

                <!-- Guarantees -->
                <div class="mt-6 pt-6 border-t border-gray-200 space-y-2">
                  <div class="flex items-center gap-2 text-sm text-gray-600">
                    <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Envio gratuito a todo Chile</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm text-gray-600">
                    <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                    <span>Pago seguro y protegido</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm text-gray-600">
                    <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    <span>Entrega en 24-48 horas</span>
                  </div>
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
import { ref, computed, onMounted } from 'vue'

const { items, itemCount, getCartItemsWithDetails, clearCart } = useCart()
const { availablePaymentMethods, isProcessing, createPaymentOrder, formatPrice } = usePayments()
const { loadProducts, products: allProducts } = useProducts()
const { currentUser, userProfile, isAuthenticated } = useAuth()
const { updateProfile } = useUserProfile()

useSeoMeta({
  title: 'Checkout - Finalizar Compra | FONOCAROH',
  description: 'Completa tu pedido de productos profesionales. Pago seguro.',
  robots: 'noindex, nofollow'
})

definePageMeta({
  title: 'Checkout',
  description: 'Finalizar compra',
  middleware: ['auth']
})

const cartItems = ref([])
const loadingCart = ref(true)
const loadError = ref('')
const validationErrors = ref([])
const validatedTotals = ref({ subtotal: 0, total: 0 })

const customerData = ref({ name: '', email: '', phone: '', rut: '' })
const shippingData = ref({ address: '', city: '', region: '', comments: '' })
const selectedPaymentMethod = ref('mercadopago')
const saveProfileData = ref(false)

// Auto-fill from user profile
watch(userProfile, (profile) => {
  if (profile) {
    if (!customerData.value.name) customerData.value.name = profile.name || ''
    if (!customerData.value.email) customerData.value.email = profile.email || currentUser.value?.email || ''
    if (!customerData.value.phone) customerData.value.phone = profile.phone || ''
    if (!customerData.value.rut) customerData.value.rut = profile.rut || ''
    if (profile.shippingAddress) {
      if (!shippingData.value.address) shippingData.value.address = profile.shippingAddress.address || ''
      if (!shippingData.value.city) shippingData.value.city = profile.shippingAddress.city || ''
      if (!shippingData.value.region) shippingData.value.region = profile.shippingAddress.region || ''
      if (!shippingData.value.comments) shippingData.value.comments = profile.shippingAddress.comments || ''
    }
  }
}, { immediate: true })

const subtotal = computed(() => validatedTotals.value.subtotal)

const totalItemCount = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
})

const canSubmit = computed(() => {
  return customerData.value.name &&
    customerData.value.email &&
    shippingData.value.address &&
    shippingData.value.city &&
    shippingData.value.region &&
    selectedPaymentMethod.value &&
    cartItems.value.length > 0 &&
    validationErrors.value.length === 0
})

const validateCart = async (itemsToValidate) => {
  try {
    const response = await $fetch('/api/checkout/validate', {
      method: 'POST',
      body: {
        items: itemsToValidate.map(item => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      }
    })

    if (!response.valid) {
      validationErrors.value = response.errors || ['Error de validación desconocido']
      return false
    }

    // Use server-validated prices
    for (const validatedItem of response.items) {
      const cartItem = cartItems.value.find(i => i.productId === validatedItem.productId)
      if (cartItem) {
        cartItem.product.price = validatedItem.price
        cartItem.product.name = validatedItem.name
        if (validatedItem.imageUrl) {
          cartItem.product.imageUrl = validatedItem.imageUrl
        }
      }
    }

    validatedTotals.value = response.totals
    validationErrors.value = []
    return true
  } catch (err) {
    console.error('Validation error:', err)
    validationErrors.value = ['Error al validar el carrito. Intenta nuevamente.']
    return false
  }
}

const revalidateCart = async () => {
  loadingCart.value = true
  validationErrors.value = []
  loadError.value = ''
  try {
    cartItems.value = await getCartItemsWithDetails()

    // Fallback if details couldn't be fetched
    if (items.value.length > 0 && cartItems.value.length === 0) {
      await loadProducts()
      if (allProducts.value.length > 0) {
        const fallbackItems = []
        for (const item of items.value) {
          const product = allProducts.value.find(p => p.id === item.productId)
          if (product) {
            fallbackItems.push({ ...item, product })
          }
        }
        cartItems.value = fallbackItems
      }

      if (cartItems.value.length === 0) {
        loadError.value = 'No pudimos cargar los detalles de tus productos. Verifica tu conexión e intenta nuevamente.'
        loadingCart.value = false
        return
      }
    }

    if (cartItems.value.length > 0) {
      await validateCart(cartItems.value)
    }
  } catch (e) {
    console.error('Error revalidating cart:', e)
    if (items.value.length > 0) {
      loadError.value = 'Error al cargar el carrito. Verifica tu conexión e intenta nuevamente.'
    }
  } finally {
    loadingCart.value = false
  }
}

const processCheckout = async () => {
  if (!canSubmit.value) return

  try {
    // Re-validate before payment
    const isValid = await validateCart(cartItems.value)
    if (!isValid) return

    // Save profile data if checkbox is checked
    if (saveProfileData.value && currentUser.value) {
      try {
        await updateProfile(currentUser.value.uid, {
          name: customerData.value.name,
          phone: customerData.value.phone,
          rut: customerData.value.rut,
          shippingAddress: { ...shippingData.value }
        })
      } catch (e) {
        console.error('Error saving profile data:', e)
      }
    }

    // Create order on the server (validates prices, reserves stock atomically)
    const order = await $fetch('/api/checkout/create-order', {
      method: 'POST',
      body: {
        items: cartItems.value.map(item => ({
          productId: item.productId,
          quantity: item.quantity
        })),
        customer: { ...customerData.value },
        shipping: { ...shippingData.value },
        paymentMethod: selectedPaymentMethod.value,
        userId: currentUser.value?.uid || null
      }
    })

    // Save order to localStorage for success page
    if (process.client) {
      localStorage.setItem('currentOrder', JSON.stringify(order))
    }

    // Initiate payment using server-validated data
    await createPaymentOrder({
      orderId: order.id,
      orderNumber: order.orderNumber,
      items: order.items,
      customer: order.customer,
      total: order.totals.total,
      paymentMethod: selectedPaymentMethod.value
    })
  } catch (error) {
    console.error('Error procesando checkout:', error)
    const msg = error?.data?.message || 'Hubo un error procesando tu pedido. Por favor intenta nuevamente.'
    alert(msg)
  }
}

onMounted(async () => {
  loadingCart.value = true
  loadError.value = ''
  try {
    // First attempt: get details directly by ID
    cartItems.value = await getCartItemsWithDetails()

    // If raw cart has items but details came back empty, products couldn't be fetched
    if (items.value.length > 0 && cartItems.value.length === 0) {
      // Fallback: load all products and match manually
      await loadProducts()
      if (allProducts.value.length > 0) {
        const fallbackItems = []
        for (const item of items.value) {
          const product = allProducts.value.find(p => p.id === item.productId)
          if (product) {
            fallbackItems.push({ ...item, product })
          }
        }
        cartItems.value = fallbackItems
      }

      // Still empty after fallback
      if (cartItems.value.length === 0) {
        loadError.value = 'No pudimos cargar los detalles de tus productos. Verifica tu conexión e intenta nuevamente.'
        loadingCart.value = false
        return
      }
    }

    if (cartItems.value.length > 0) {
      await validateCart(cartItems.value)
    }
  } catch (e) {
    console.error('Error loading cart:', e)
    if (items.value.length > 0) {
      loadError.value = 'Error al cargar el carrito. Verifica tu conexión e intenta nuevamente.'
    }
  } finally {
    loadingCart.value = false
  }
})
</script>
