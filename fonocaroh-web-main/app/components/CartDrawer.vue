<template>
  <Teleport to="body">
    <!-- Overlay -->
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1100]"
      @click="$emit('close')"
    ></div>

    <!-- Drawer -->
    <div
      :class="[
        'fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[1101] flex flex-col transition-transform duration-300',
        isOpen ? 'translate-x-0' : 'translate-x-full'
      ]"
    >
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 class="text-xl font-bold text-gray-900 flex items-center gap-2">
          <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
          </svg>
          Carrito ({{ itemCount }})
        </h2>
        <button @click="$emit('close')" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Items -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Empty -->
        <div v-if="items.length === 0" class="flex flex-col items-center justify-center h-full text-center">
          <svg class="w-20 h-20 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"/>
          </svg>
          <h3 class="text-lg font-semibold text-gray-600 mb-2">Tu carrito esta vacio</h3>
          <p class="text-gray-500 text-sm mb-4">Agrega productos para comenzar</p>
          <NuxtLink
            to="/productos"
            @click="$emit('close')"
            class="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Ver Productos
          </NuxtLink>
        </div>

        <!-- Items list -->
        <div v-else class="space-y-4">
          <div v-if="loadingDetails" class="text-center py-8">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
          </div>

          <div
            v-for="item in cartItemsDetailed"
            :key="item.productId"
            class="flex gap-4 p-4 bg-gray-50 rounded-xl"
          >
            <img
              :src="item.product.imageUrl || item.product.image"
              :alt="item.product.name"
              class="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            />
            <div class="flex-1 min-w-0">
              <h4 class="font-semibold text-gray-900 text-sm truncate">{{ item.product.name }}</h4>
              <p class="text-purple-600 font-bold text-sm mt-1">{{ formatPrice(item.product.price) }}</p>

              <div class="flex items-center gap-2 mt-2">
                <button
                  @click="updateQuantity(item.productId, item.quantity - 1)"
                  class="w-7 h-7 rounded-md bg-white border border-gray-300 flex items-center justify-center text-sm font-bold hover:bg-gray-100"
                >-</button>
                <span class="text-sm font-semibold min-w-[1.5rem] text-center">{{ item.quantity }}</span>
                <button
                  @click="updateQuantity(item.productId, item.quantity + 1)"
                  class="w-7 h-7 rounded-md bg-white border border-gray-300 flex items-center justify-center text-sm font-bold hover:bg-gray-100"
                >+</button>
              </div>
            </div>

            <div class="flex flex-col items-end justify-between">
              <button
                @click="removeFromCart(item.productId)"
                class="p-1 text-gray-400 hover:text-red-500 transition-colors"
                aria-label="Eliminar"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
              <span class="text-sm font-bold text-gray-900">{{ formatPrice(item.product.price * item.quantity) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div v-if="items.length > 0" class="border-t border-gray-200 p-6 space-y-4">
        <div class="flex justify-between items-center">
          <span class="text-gray-600 font-medium">Total</span>
          <span class="text-2xl font-black text-purple-600">{{ formatPrice(cartTotalComputed) }}</span>
        </div>

        <NuxtLink
          to="/checkout"
          @click="$emit('close')"
          class="block w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 shadow-lg transition-all"
        >
          Ir al Checkout
        </NuxtLink>

        <button
          @click="clearCart"
          class="block w-full py-2 text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Vaciar carrito
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
  isOpen: { type: Boolean, default: false }
})
defineEmits(['close'])

const { items, itemCount, removeFromCart, updateQuantity, clearCart, getCartItemsWithDetails } = useCart()
const { formatPrice } = usePayments()

const cartItemsDetailed = ref([])
const loadingDetails = ref(false)

const cartTotalComputed = computed(() => {
  return cartItemsDetailed.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
})

const loadDetails = async () => {
  if (items.value.length === 0) {
    cartItemsDetailed.value = []
    return
  }
  loadingDetails.value = true
  try {
    cartItemsDetailed.value = await getCartItemsWithDetails()
  } catch (e) {
    console.error('Error loading cart details:', e)
  } finally {
    loadingDetails.value = false
  }
}

watch(() => props.isOpen, (val) => {
  if (val) loadDetails()
})

watch(() => items.value.length, () => {
  if (props.isOpen) loadDetails()
})
</script>
