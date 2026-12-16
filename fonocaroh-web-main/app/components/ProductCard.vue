<template>
  <article class="group relative bg-white rounded-2xl shadow-lg border border-gray-200 hover:border-purple-200 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">

    <!-- Image -->
    <NuxtLink :to="`/productos/${product.slug}`" class="block relative">
      <div class="relative h-56 bg-gray-100 overflow-hidden">
        <img
          :src="product.imageUrl || product.image"
          :alt="product.name"
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />

        <!-- Badge producto (top-left) -->
        <div v-if="product.badge" class="absolute top-3 left-3 z-10">
          <span :class="['px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide', getBadgeClasses(product.badgeColor)]">
            {{ product.badge }}
          </span>
        </div>

        <!-- Badge descuento % (top-right) -->
        <div v-if="discountPercent > 0" class="absolute top-3 right-3 z-10">
          <span class="px-2.5 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-md">
            -{{ discountPercent }}%
          </span>
        </div>

        <!-- Strip urgencia "Últimas X unidades" -->
        <div v-if="product.stock > 0 && product.stock <= 5" class="absolute bottom-0 inset-x-0 z-10 bg-amber-500/90 backdrop-blur-sm text-white text-xs font-semibold text-center py-1.5">
          Últimas {{ product.stock }} unidades
        </div>
      </div>
    </NuxtLink>

    <!-- Content -->
    <div class="p-5 flex flex-col flex-1">
      <!-- Category tag -->
      <div class="mb-2">
        <span class="text-xs px-2.5 py-1 bg-teal-50 text-teal-600 rounded-md font-medium">
          {{ getCategoryName(product.category) }}
        </span>
      </div>

      <!-- Title -->
      <NuxtLink :to="`/productos/${product.slug}`">
        <h3 class="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-purple-600 transition-colors line-clamp-2">
          {{ product.name }}
        </h3>
      </NuxtLink>

      <!-- Description -->
      <p class="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
        {{ product.description }}
      </p>

      <!-- Price + Cart button -->
      <div class="flex items-end justify-between mt-auto">
        <!-- Price block -->
        <div>
          <span v-if="product.originalPrice > product.price" class="block text-sm text-gray-400 line-through leading-none mb-0.5">
            {{ formatPrice(product.originalPrice) }}
          </span>
          <span class="text-xl font-black text-deep-blue-800">{{ formatPrice(product.price) }}</span>
        </div>

        <!-- Cart icon-only button (oculto: sin metodo de pago funcional) -->
        <button
          v-if="false"
          @click="handleAddToCart"
          :disabled="product.stock <= 0"
          :class="[
            'w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0',
            inCart
              ? 'bg-green-100 text-green-600 border border-green-200'
              : product.stock > 0
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-md hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          ]"
          :aria-label="inCart ? 'Ya en el carrito' : product.stock > 0 ? 'Agregar al carrito' : 'Agotado'"
        >
          <svg v-if="inCart" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 000-4z"/>
          </svg>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  product: { type: Object, required: true }
})

const { addToCart, isInCart } = useCart()
const { formatPrice } = usePayments()

const inCart = computed(() => isInCart(props.product.id))

const discountPercent = computed(() => {
  if (props.product.originalPrice > props.product.price) {
    return Math.round(((props.product.originalPrice - props.product.price) / props.product.originalPrice) * 100)
  }
  return 0
})

const handleAddToCart = () => {
  if (props.product.stock <= 0) return
  addToCart(props.product.id, 1)
}

const categoryNames = {
  therapy: 'Terapéuticos',
  oral: 'Orales',
  tools: 'Herramientas',
  premium: 'Premium',
  pediatric: 'Pediátricos',
  evaluation: 'Evaluación',
  general: 'General'
}

const getCategoryName = (id) => categoryNames[id] || id || 'General'

const getBadgeClasses = (color) => {
  const map = {
    green: 'bg-green-500 text-white',
    blue: 'bg-blue-500 text-white',
    purple: 'bg-purple-500 text-white',
    red: 'bg-red-500 text-white',
    orange: 'bg-orange-500 text-white'
  }
  return map[color] || 'bg-gray-500 text-white'
}
</script>

<style scoped>
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.text-deep-blue-800 {
  color: #1e3a5f;
}
</style>
