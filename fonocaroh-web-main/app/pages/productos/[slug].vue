<template>
  <div class="min-h-screen bg-white">

    <!-- Loading -->
    <div v-if="loadingProduct" class="flex items-center justify-center py-32">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
    </div>

    <!-- Not found -->
    <div v-else-if="!product" class="flex flex-col items-center justify-center py-32 px-6">
      <svg class="w-24 h-24 text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <h1 class="text-2xl font-bold text-gray-600 mb-2">Producto no encontrado</h1>
      <NuxtLink to="/productos" class="text-purple-600 hover:underline font-semibold">Ver todos los productos</NuxtLink>
    </div>

    <!-- Product detail -->
    <div v-else>
      <!-- Preview banner -->
      <div v-if="isPreview && !product.active" class="bg-yellow-50 border-b-2 border-yellow-400 px-6 py-3">
        <div class="container mx-auto flex items-center justify-between">
          <div class="flex items-center gap-2 text-yellow-800">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            <span class="font-semibold text-sm">VISTA PREVIA</span>
            <span class="text-sm">- Este producto es un borrador y no es visible para el publico</span>
          </div>
          <NuxtLink to="/admin/productos" class="text-sm font-semibold text-yellow-700 hover:text-yellow-900 underline">
            Volver al admin
          </NuxtLink>
        </div>
      </div>

      <!-- Breadcrumb -->
      <div class="bg-gray-50 border-b border-gray-100 pt-20">
        <div class="container mx-auto px-6 py-3">
          <nav class="flex items-center gap-2 text-sm text-gray-400">
            <NuxtLink to="/" class="hover:text-purple-600 transition-colors">Inicio</NuxtLink>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            <NuxtLink to="/productos" class="hover:text-purple-600 transition-colors">Productos</NuxtLink>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            <span class="text-gray-700 font-medium">{{ product.name }}</span>
          </nav>
        </div>
      </div>

      <div class="container mx-auto px-6 py-10 md:py-14">
        <div class="max-w-6xl mx-auto">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">

            <!-- Image gallery with zoom -->
            <div>
              <!-- Main image (desktop with zoom) -->
              <div
                class="hidden lg:block relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4 cursor-crosshair"
                @mouseenter="zoomActive = true"
                @mouseleave="zoomActive = false"
                @mousemove="handleZoom"
              >
                <img
                  :src="currentImage"
                  :alt="product.name"
                  class="w-full h-full object-cover"
                />
                <!-- Zoom overlay -->
                <div
                  v-show="zoomActive"
                  class="absolute inset-0 z-10"
                  :style="{
                    backgroundImage: `url(${currentImage})`,
                    backgroundSize: '200%',
                    backgroundPosition: zoomPosition,
                    backgroundRepeat: 'no-repeat'
                  }"
                ></div>
              </div>

              <!-- Main image (mobile, no zoom) -->
              <div class="lg:hidden aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
                <img
                  :src="currentImage"
                  :alt="product.name"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Thumbnails -->
              <div v-if="productImages.length > 1" class="flex gap-3 overflow-x-auto pb-2">
                <button
                  v-for="(img, i) in productImages"
                  :key="i"
                  @click="selectedImage = img"
                  :class="[
                    'w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 transition-all',
                    currentImage === img
                      ? 'border-2 border-purple-500 ring-2 ring-purple-200'
                      : 'border-2 border-gray-200 hover:border-gray-300'
                  ]"
                >
                  <img :src="img" :alt="`${product.name} - imagen ${i + 1}`" class="w-full h-full object-cover" />
                </button>
              </div>
            </div>

            <!-- Product info -->
            <div class="flex flex-col">
              <!-- Category -->
              <div class="mb-3">
                <span class="text-xs px-2.5 py-1 bg-teal-50 text-teal-600 rounded-md font-medium">
                  {{ getCategoryName(product.category) }}
                </span>
              </div>

              <!-- Badge -->
              <div v-if="product.badge" class="mb-3">
                <span :class="['px-3 py-1 rounded-full text-xs font-bold uppercase', getBadgeClasses(product.badgeColor)]">
                  {{ product.badge }}
                </span>
              </div>

              <!-- Title -->
              <h1 class="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-4">{{ product.name }}</h1>

              <!-- Description -->
              <p class="text-gray-500 text-base md:text-lg mb-6 leading-relaxed">{{ product.description }}</p>

              <!-- Price -->
              <div class="flex items-center gap-3 mb-4">
                <span class="text-3xl font-black text-deep-blue-800">{{ formatPrice(product.price) }}</span>
                <span v-if="product.originalPrice > product.price" class="text-lg text-gray-400 line-through">
                  {{ formatPrice(product.originalPrice) }}
                </span>
                <span v-if="discountPercent > 0" class="bg-green-100 text-green-800 px-2.5 py-1 rounded-full text-sm font-bold">
                  -{{ discountPercent }}%
                </span>
              </div>

              <!-- Stock indicator -->
              <div class="flex items-center gap-2 mb-6">
                <div :class="['w-2.5 h-2.5 rounded-full', product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500']"></div>
                <span :class="['text-sm font-medium', product.stock > 10 ? 'text-green-700' : product.stock > 0 ? 'text-amber-700' : 'text-red-600']">
                  {{ product.stock > 10 ? 'En stock' : product.stock > 0 ? `Solo ${product.stock} disponibles` : 'Agotado' }}
                </span>
              </div>

              <!-- Quantity + CTA (oculto: sin metodo de pago funcional) -->
              <div v-if="false && product.stock > 0" class="bg-gray-50 rounded-2xl p-4 mb-4">
                <div class="flex items-center gap-4">
                  <div class="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white">
                    <button @click="quantity > 1 && quantity--" class="px-4 py-3 hover:bg-gray-100 text-lg font-bold transition-colors">-</button>
                    <span class="px-5 py-3 border-x border-gray-300 font-semibold min-w-[3rem] text-center">{{ quantity }}</span>
                    <button @click="quantity < product.stock && quantity++" class="px-4 py-3 hover:bg-gray-100 text-lg font-bold transition-colors">+</button>
                  </div>
                  <button
                    @click="handleAddToCart"
                    class="flex-1 py-3 px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
                    </svg>
                    <span>{{ alreadyInCart ? 'Actualizar carrito' : 'Agregar al carrito' }}</span>
                  </button>
                </div>
              </div>

              <div v-if="addedFeedback" class="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium flex items-center gap-2">
                <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                Producto agregado al carrito
              </div>

              <!-- Trust signals grid 2x2 -->
              <div class="grid grid-cols-2 gap-3 mt-auto pt-4">
                <div class="flex items-center gap-2.5 p-3 bg-gray-50 rounded-xl">
                  <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                  </div>
                  <span class="text-xs font-medium text-gray-700">Grado clínico profesional</span>
                </div>
                <div class="flex items-center gap-2.5 p-3 bg-gray-50 rounded-xl">
                  <div class="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <span class="text-xs font-medium text-gray-700">Envío a todo Chile</span>
                </div>
                <div class="flex items-center gap-2.5 p-3 bg-gray-50 rounded-xl">
                  <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                    </svg>
                  </div>
                  <span class="text-xs font-medium text-gray-700">Respaldado por evidencia</span>
                </div>
                <div class="flex items-center gap-2.5 p-3 bg-gray-50 rounded-xl">
                  <div class="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
                    </svg>
                  </div>
                  <span class="text-xs font-medium text-gray-700">Soporte profesional</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Tabs section -->
          <div v-if="availableTabs.length > 0" class="mt-14 border-t border-gray-200 pt-8">
            <!-- Tab bar -->
            <div class="flex gap-6 border-b border-gray-200 mb-8">
              <button
                v-for="tab in availableTabs"
                :key="tab.id"
                @click="activeTab = tab.id"
                :class="[
                  'pb-3 text-sm font-semibold transition-all -mb-px',
                  activeTab === tab.id
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                ]"
              >
                {{ tab.label }}
              </button>
            </div>

            <!-- Tab: Características -->
            <div v-if="activeTab === 'features' && product.features?.length" class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div v-for="(feature, i) in product.features" :key="i" class="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
                <svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span class="text-gray-700 text-sm">{{ feature }}</span>
              </div>
            </div>

            <!-- Tab: Descripción -->
            <div v-if="activeTab === 'description' && product.longDescription" class="prose prose-gray max-w-none">
              <div class="bg-gray-50 rounded-2xl p-6 md:p-8">
                <p class="text-gray-600 leading-relaxed whitespace-pre-line">{{ product.longDescription }}</p>
              </div>
            </div>

            <!-- Tab: Especificaciones -->
            <div v-if="activeTab === 'specs'" class="max-w-lg">
              <table class="w-full text-sm">
                <tbody>
                  <tr v-if="product.weight" class="border-b border-gray-100">
                    <td class="py-3 text-gray-500 font-medium">Peso</td>
                    <td class="py-3 text-gray-900 text-right">{{ product.weight }} g</td>
                  </tr>
                  <tr v-if="product.dimensions" class="border-b border-gray-100">
                    <td class="py-3 text-gray-500 font-medium">Dimensiones</td>
                    <td class="py-3 text-gray-900 text-right">{{ product.dimensions }}</td>
                  </tr>
                  <tr class="border-b border-gray-100">
                    <td class="py-3 text-gray-500 font-medium">Categoría</td>
                    <td class="py-3 text-gray-900 text-right">{{ getCategoryName(product.category) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Related products -->
          <div v-if="relatedProducts.length" class="mt-16 pt-12 border-t border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-8">Productos Relacionados</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProductCard v-for="rp in relatedProducts" :key="rp.id" :product="rp" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const route = useRoute()
const { products, formatProductPrice } = useProducts()
const { addToCart, isInCart, updateQuantity } = useCart()
const { formatPrice } = usePayments()

const isPreviewQuery = route.query.preview === 'true'

// Fetch server-side (SSR + hydration) so crawlers, bots and social-link
// previews get the real product title/description/image.
const { data: fetchedProduct } = await useAsyncData(
  `product-${route.params.slug}`,
  () => $fetch(`/api/products/${route.params.slug}`).catch(() => null)
)

const product = ref(
  fetchedProduct.value && !fetchedProduct.value.active && !isPreviewQuery
    ? null
    : fetchedProduct.value
)

// Cargar todos los productos para la seccion de relacionados
const { data: fetchedProducts } = await useAsyncData('products-list', () =>
  $fetch('/api/products').catch(() => [])
)
products.value = fetchedProducts.value || []

const loadingProduct = ref(false)
const selectedImage = ref(null)
const quantity = ref(1)
const addedFeedback = ref(false)
const isPreview = computed(() => route.query.preview === 'true')
const activeTab = ref('features')

// Zoom state
const zoomActive = ref(false)
const zoomPosition = ref('50% 50%')

const currentImage = computed(() => selectedImage.value || product.value?.imageUrl)

const productImages = computed(() => {
  if (!product.value) return []
  const imgs = product.value.images?.length ? [...product.value.images] : []
  // Ensure main imageUrl is included
  if (product.value.imageUrl && !imgs.includes(product.value.imageUrl)) {
    imgs.unshift(product.value.imageUrl)
  }
  return imgs
})

const discountPercent = computed(() => {
  if (!product.value) return 0
  if (product.value.originalPrice > product.value.price) {
    return Math.round(((product.value.originalPrice - product.value.price) / product.value.originalPrice) * 100)
  }
  return 0
})

const availableTabs = computed(() => {
  if (!product.value) return []
  const tabs = []
  if (product.value.features?.length > 0) {
    tabs.push({ id: 'features', label: 'Características' })
  }
  if (product.value.longDescription) {
    tabs.push({ id: 'description', label: 'Descripción' })
  }
  if (product.value.weight || product.value.dimensions) {
    tabs.push({ id: 'specs', label: 'Especificaciones' })
  }
  return tabs
})

const alreadyInCart = computed(() => product.value ? isInCart(product.value.id) : false)

const handleAddToCart = () => {
  if (!product.value) return
  if (alreadyInCart.value) {
    updateQuantity(product.value.id, quantity.value)
  } else {
    addToCart(product.value.id, quantity.value)
  }
  addedFeedback.value = true
  setTimeout(() => { addedFeedback.value = false }, 2500)
}

const handleZoom = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  zoomPosition.value = `${x}% ${y}%`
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

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products.value
    .filter(p => p.id !== product.value.id && p.category === product.value.category && p.active)
    .slice(0, 3)
})

// Set default active tab to first available
if (product.value) {
  const tabs = []
  if (product.value.features?.length > 0) tabs.push('features')
  else if (product.value.longDescription) tabs.push('description')
  else if (product.value.weight || product.value.dimensions) tabs.push('specs')
  if (tabs.length > 0) activeTab.value = tabs[0]
}

if (product.value?.seo?.metaTitle) {
  useSeoMeta({
    title: product.value.seo.metaTitle,
    description: product.value.seo.metaDescription || product.value.description,
    ogTitle: product.value.seo.metaTitle,
    ogDescription: product.value.seo.metaDescription || product.value.description,
    ogImage: product.value.imageUrl
  })
} else if (product.value) {
  useSeoMeta({
    title: `${product.value.name} | FONOCAROH`,
    description: product.value.description,
    ogTitle: product.value.name,
    ogDescription: product.value.description,
    ogImage: product.value.imageUrl
  })
}

definePageMeta({
  title: 'Detalle de Producto'
})
</script>

<style scoped>
.text-deep-blue-800 {
  color: #1e3a5f;
}
</style>
