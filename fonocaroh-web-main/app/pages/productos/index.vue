<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-white">

    <!-- Header compacto -->
    <section class="bg-white border-b border-gray-200 pt-28 pb-10">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto">
          <span class="text-sm font-semibold text-purple-600 uppercase tracking-wider">Tienda Profesional</span>
          <h1 class="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-3">Productos Profesionales</h1>
          <p class="text-gray-500 text-lg max-w-2xl">
            Herramientas y materiales especializados para fonoaudiología y neurorehabilitación
          </p>
          <p v-if="filteredProducts.length > 0" class="text-sm text-gray-400 mt-3">
            {{ filteredProducts.length }} {{ filteredProducts.length === 1 ? 'producto' : 'productos' }} encontrados
          </p>
        </div>
      </div>
    </section>

    <!-- Sticky filter bar -->
    <section class="py-4 border-b border-gray-200 bg-white sticky top-16 z-30 shadow-sm">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-4">
          <!-- Search -->
          <div class="relative flex-1 w-full">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar productos..."
              class="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <!-- Clear search -->
            <button
              v-if="searchQuery"
              @click="searchQuery = ''"
              class="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Limpiar búsqueda"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <!-- Category filter -->
          <div class="flex gap-2 flex-wrap justify-center">
            <button
              v-for="cat in categories"
              :key="cat.id"
              @click="selectedCategory = cat.id"
              :class="[
                'px-4 py-2 rounded-full text-sm font-semibold transition-all',
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              ]"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Products grid -->
    <section class="py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto">

          <!-- Empty state -->
          <div v-if="filteredProducts.length === 0" class="text-center py-16">
            <svg class="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
            </svg>
            <h3 class="text-xl font-bold text-gray-600 mb-2">No se encontraron productos</h3>
            <p class="text-gray-500 mb-4">Intenta con otros filtros o búsqueda</p>
            <button
              v-if="searchQuery || selectedCategory !== 'all'"
              @click="searchQuery = ''; selectedCategory = 'all'"
              class="text-purple-600 hover:text-purple-700 font-semibold text-sm"
            >
              Limpiar filtros
            </button>
          </div>

          <!-- Grid -->
          <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <ProductCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Barra de confianza clínica -->
    <section class="py-12 bg-gray-50 border-y border-gray-200">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="flex flex-col items-center text-center">
            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h4 class="text-sm font-bold text-gray-900">Grado Clínico</h4>
            <p class="text-xs text-gray-500 mt-1">Productos profesionales certificados</p>
          </div>
          <div class="flex flex-col items-center text-center">
            <div class="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <h4 class="text-sm font-bold text-gray-900">Envío a Todo Chile</h4>
            <p class="text-xs text-gray-500 mt-1">Despacho seguro a nivel nacional</p>
          </div>
          <div class="flex flex-col items-center text-center">
            <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
              </svg>
            </div>
            <h4 class="text-sm font-bold text-gray-900">Respaldado por Evidencia</h4>
            <p class="text-xs text-gray-500 mt-1">Basado en investigación científica</p>
          </div>
          <div class="flex flex-col items-center text-center">
            <div class="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-3">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
            <h4 class="text-sm font-bold text-gray-900">Soporte Profesional</h4>
            <p class="text-xs text-gray-500 mt-1">Asesoría especializada disponible</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter (al final) -->
    <section class="py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <ProductsNewsletterForm />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const { products } = useProducts()

// Fetch server-side (SSR + prerender) so bots and social previews see
// real content instead of an empty/loading catalog.
const { data: fetchedProducts } = await useAsyncData('products-list', () =>
  $fetch('/api/products').catch(() => [])
)
products.value = fetchedProducts.value || []

const searchQuery = ref('')
const selectedCategory = ref('all')

const categories = [
  { id: 'all', name: 'Todos' },
  { id: 'therapy', name: 'Terapéuticos' },
  { id: 'oral', name: 'Orales' },
  { id: 'tools', name: 'Herramientas' },
  { id: 'premium', name: 'Premium' },
  { id: 'pediatric', name: 'Pediátricos' },
  { id: 'evaluation', name: 'Evaluación' }
]

const filteredProducts = computed(() => {
  let filtered = products.value.filter(p => p.active !== false)

  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase().trim()
    filtered = filtered.filter(p =>
      p.name?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      (p.features || []).some(f => f.toLowerCase().includes(q))
    )
  }

  return filtered
})

useSeoMeta({
  title: 'Productos Profesionales para Fonoaudiología | FONOCAROH',
  description: 'Descubre herramientas y materiales especializados para fonoaudiología y neurorehabilitación. Envío a todo Chile.',
  ogTitle: 'Productos Profesionales | FONOCAROH',
  ogDescription: 'Herramientas y materiales especializados para fonoaudiología y neurorehabilitación.'
})

definePageMeta({
  title: 'Productos'
})
</script>
