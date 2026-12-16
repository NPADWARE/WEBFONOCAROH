<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Gestion de Productos</h1>
      <p class="text-gray-600 mt-2">Administra los productos de la tienda</p>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto">
      <!-- Add Product Button -->
      <div class="mb-8">
        <button
          @click="openCreateModal"
          class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          + Agregar Nuevo Producto
        </button>
      </div>

      <!-- Products List -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Cargando productos...</p>
      </div>

      <div v-else-if="products.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay productos aun</h3>
        <p class="text-gray-600 mb-6">Comienza agregando tu primer producto</p>
        <button @click="openCreateModal" class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
          Agregar Primer Producto
        </button>
      </div>

      <div v-else class="bg-white rounded-lg shadow-lg overflow-hidden">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="product in products" :key="product.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <img v-if="product.imageUrl" :src="product.imageUrl" :alt="product.name" class="h-10 w-10 rounded-lg object-cover">
                  <div v-else class="h-10 w-10 rounded-lg bg-gray-200 flex items-center justify-center">
                    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
                    <div class="text-sm text-gray-500 truncate max-w-xs">{{ product.description }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-xs text-gray-500 font-mono">{{ product.slug || '—' }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                  {{ product.category }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">${{ formatPrice(product.price) }}</div>
                <div v-if="product.originalPrice > product.price" class="text-xs text-gray-500 line-through">
                  ${{ formatPrice(product.originalPrice) }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-2">
                  <span :class="getStockClass(product.stock)">
                    {{ product.stock }} unidades
                  </span>
                  <div class="flex items-center gap-1">
                    <button @click="adjustStock(product, -1)"
                      class="w-6 h-6 rounded bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center text-xs font-bold">-</button>
                    <button @click="adjustStock(product, 1)"
                      class="w-6 h-6 rounded bg-green-100 text-green-600 hover:bg-green-200 flex items-center justify-center text-xs font-bold">+</button>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="[
                  'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                  product.active ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                ]">
                  {{ product.active ? 'Publicado' : 'Borrador' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                <button @click="openEditModal(product)" class="text-indigo-600 hover:text-indigo-900">Editar</button>
                <button v-if="product.slug" @click="previewProduct(product)" class="text-blue-600 hover:text-blue-900">Vista previa</button>
                <button @click="toggleProductStatus(product)"
                  :class="product.active ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'"
                  :title="product.active ? 'Volver a borrador' : 'Publicar en la tienda'">
                  {{ product.active ? 'Despublicar' : 'Publicar' }}
                </button>
                <button @click="confirmDeleteProduct(product)" class="text-red-600 hover:text-red-900">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Product Modal -->
    <div v-if="showProductModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <h2 class="text-2xl font-bold mb-6">
            {{ editingProduct ? 'Editar Producto' : 'Nuevo Producto' }}
          </h2>

          <form @submit.prevent="saveProduct" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nombre del Producto *</label>
                <input v-model="productForm.name" type="text" required @input="autoGenerateSlug"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Slug (URL)</label>
                <input v-model="productForm.slug" type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 font-mono text-sm" />
                <p class="text-xs text-gray-500 mt-1">Se genera automaticamente desde el nombre</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                <select v-model="productForm.category"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500">
                  <option value="general">General</option>
                  <option value="therapy">Terapeuticos</option>
                  <option value="oral">Orales</option>
                  <option value="tools">Herramientas</option>
                  <option value="premium">Premium</option>
                  <option value="pediatric">Pediatricos</option>
                  <option value="evaluation">Evaluacion</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Precio *</label>
                <input v-model.number="productForm.price" type="number" step="1" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Precio Original</label>
                <input v-model.number="productForm.originalPrice" type="number" step="1"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                <input v-model.number="productForm.stock" type="number" min="0"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Peso (gramos)</label>
                <input v-model.number="productForm.weight" type="number" min="0"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Dimensiones</label>
                <input v-model="productForm.dimensions" type="text" placeholder="10x20x5 cm"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Orden de visualizacion</label>
                <input v-model.number="productForm.sortOrder" type="number" min="0"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>

            <!-- Image -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Imagen del Producto</label>
              <div class="flex items-center gap-4">
                <div v-if="imagePreview || productForm.imageUrl" class="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                  <img :src="imagePreview || productForm.imageUrl" class="w-full h-full object-cover" />
                </div>
                <input type="file" accept="image/*" @change="handleImageSelect"
                  class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" />
              </div>
            </div>

            <!-- Descriptions -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Descripcion Corta</label>
              <textarea v-model="productForm.description" rows="2"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Descripcion Larga</label>
              <textarea v-model="productForm.longDescription" rows="4"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
            </div>

            <!-- Features -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Caracteristicas (una por linea)</label>
              <textarea v-model="featuresText" rows="4" placeholder="Caracteristica 1&#10;Caracteristica 2"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
            </div>

            <!-- SEO -->
            <div class="border-t pt-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">SEO</h3>
              <div class="grid grid-cols-1 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                  <input v-model="productForm.seoMetaTitle" type="text" placeholder="Titulo para buscadores"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                  <textarea v-model="productForm.seoMetaDescription" rows="2" placeholder="Descripcion para buscadores"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
                </div>
              </div>
            </div>

            <!-- Badge -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Etiqueta (Badge)</label>
                <input v-model="productForm.badge" type="text" placeholder="NUEVO, POPULAR, etc."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Color de Etiqueta</label>
                <select v-model="productForm.badgeColor"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500">
                  <option value="">Sin color</option>
                  <option value="green">Verde</option>
                  <option value="blue">Azul</option>
                  <option value="purple">Purpura</option>
                  <option value="red">Rojo</option>
                  <option value="orange">Naranja</option>
                </select>
              </div>
            </div>

            <!-- Options -->
            <div class="flex items-center gap-6">
              <label class="flex items-center">
                <input v-model="productForm.featured" type="checkbox" class="rounded text-purple-600 focus:ring-purple-500" />
                <span class="ml-2 text-sm text-gray-700">Producto destacado</span>
              </label>
              <label class="flex items-center">
                <input v-model="productForm.active" type="checkbox" class="rounded text-green-600 focus:ring-green-500" />
                <span class="ml-2 text-sm text-gray-700">Publicar (visible en la tienda)</span>
              </label>
            </div>

            <!-- Buttons -->
            <div class="flex justify-between items-center pt-6 border-t">
              <div class="text-sm text-gray-500">
                <span v-if="!productForm.active" class="inline-flex items-center gap-1 text-yellow-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  Se guardara como borrador
                </span>
                <span v-else class="inline-flex items-center gap-1 text-green-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  Se publicara en la tienda
                </span>
              </div>
              <div class="flex gap-3">
                <button type="button" @click="closeModal"
                  class="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  Cancelar
                </button>
                <button type="button" @click="saveAndPreview" :disabled="saving"
                  class="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
                  {{ saving ? 'Guardando...' : 'Guardar y Vista Previa' }}
                </button>
                <button type="submit" :disabled="saving"
                  class="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50">
                  {{ saving ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { products, loading, loadProducts, createProduct, updateProduct, deleteProduct, uploadProductImage } = useProducts()
const { deleteImage } = useImageUpload()

const saving = ref(false)
const showProductModal = ref(false)
const editingProduct = ref(null)
const selectedFile = ref(null)
const imagePreview = ref(null)

const getDefaultForm = () => ({
  name: '',
  slug: '',
  description: '',
  longDescription: '',
  category: 'general',
  price: 0,
  originalPrice: 0,
  currency: 'CLP',
  stock: 100,
  weight: 0,
  dimensions: '',
  images: [],
  imageUrl: '',
  imageStoragePath: '',
  features: [],
  badge: '',
  badgeColor: '',
  featured: false,
  active: false,
  sortOrder: 0,
  seoMetaTitle: '',
  seoMetaDescription: ''
})

const productForm = ref(getDefaultForm())

const featuresText = computed({
  get: () => (productForm.value.features || []).join('\n'),
  set: (val) => { productForm.value.features = val.split('\n').filter(f => f.trim()) }
})

const slugify = (text) => {
  return text.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const autoGenerateSlug = () => {
  if (!editingProduct.value) {
    productForm.value.slug = slugify(productForm.value.name)
  }
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price)
}

const getStockClass = (stock) => {
  if (stock > 50) return 'text-green-600 font-medium'
  if (stock > 20) return 'text-yellow-600 font-medium'
  return 'text-red-600 font-medium'
}

const handleImageSelect = (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  selectedFile.value = file
  imagePreview.value = URL.createObjectURL(file)
}

const openCreateModal = () => {
  editingProduct.value = null
  productForm.value = getDefaultForm()
  selectedFile.value = null
  imagePreview.value = null
  showProductModal.value = true
}

const openEditModal = (product) => {
  editingProduct.value = product
  productForm.value = {
    name: product.name || '',
    slug: product.slug || '',
    description: product.description || '',
    longDescription: product.longDescription || '',
    category: product.category || 'general',
    price: product.price || 0,
    originalPrice: product.originalPrice || 0,
    currency: product.currency || 'CLP',
    stock: product.stock || 0,
    weight: product.weight || 0,
    dimensions: product.dimensions || '',
    images: product.images || [],
    imageUrl: product.imageUrl || '',
    imageStoragePath: product.imageStoragePath || '',
    features: product.features || [],
    badge: product.badge || '',
    badgeColor: product.badgeColor || '',
    featured: product.featured || false,
    active: product.active !== false,
    sortOrder: product.sortOrder || 0,
    seoMetaTitle: product.seo?.metaTitle || '',
    seoMetaDescription: product.seo?.metaDescription || ''
  }
  selectedFile.value = null
  imagePreview.value = null
  showProductModal.value = true
}

const saveProduct = async () => {
  saving.value = true
  try {
    let imageUrl = productForm.value.imageUrl
    let imageStoragePath = productForm.value.imageStoragePath

    if (selectedFile.value) {
      const tempId = editingProduct.value?.id || 'new-' + Date.now()
      const result = await uploadProductImage(selectedFile.value, tempId)
      imageUrl = result.url
      imageStoragePath = result.storagePath
    }

    const data = {
      name: productForm.value.name,
      slug: productForm.value.slug || slugify(productForm.value.name),
      description: productForm.value.description,
      longDescription: productForm.value.longDescription,
      category: productForm.value.category,
      price: productForm.value.price,
      originalPrice: productForm.value.originalPrice,
      currency: productForm.value.currency,
      stock: productForm.value.stock,
      weight: productForm.value.weight,
      dimensions: productForm.value.dimensions,
      images: productForm.value.images,
      imageUrl,
      imageStoragePath,
      features: productForm.value.features,
      badge: productForm.value.badge,
      badgeColor: productForm.value.badgeColor,
      featured: productForm.value.featured,
      active: productForm.value.active,
      sortOrder: productForm.value.sortOrder,
      seo: {
        metaTitle: productForm.value.seoMetaTitle,
        metaDescription: productForm.value.seoMetaDescription
      }
    }

    if (editingProduct.value) {
      await updateProduct(editingProduct.value.id, data)
    } else {
      await createProduct(data)
    }

    await loadProducts()
    closeModal()
  } catch (err) {
    console.error('Error saving product:', err)
    alert('Error al guardar el producto: ' + err.message)
  } finally {
    saving.value = false
  }
}

const notifyingProduct = ref(null)
const notifyResult = ref('')

const toggleProductStatus = async (product) => {
  try {
    const wasInactive = !product.active
    await updateProduct(product.id, { active: !product.active })
    await loadProducts()

    // If publishing (inactive -> active), ask to notify subscribers
    if (wasInactive) {
      const shouldNotify = confirm('Producto publicado. ¿Deseas notificar a los suscriptores por email?')
      if (shouldNotify) {
        notifyingProduct.value = product.id
        notifyResult.value = ''
        try {
          const res = await $fetch('/api/admin/newsletter/notify-new-product', {
            method: 'POST',
            body: { productId: product.id }
          })
          notifyResult.value = `Notificacion enviada a ${res.emailsSent} suscriptores`
          alert(notifyResult.value)
        } catch (err) {
          console.error('Error notifying subscribers:', err)
          alert('Error al enviar notificaciones a suscriptores')
        } finally {
          notifyingProduct.value = null
        }
      }
    }
  } catch (err) {
    console.error('Error toggling product status:', err)
    alert('Error al actualizar el estado del producto')
  }
}

const confirmDeleteProduct = async (product) => {
  if (!confirm(`¿Estás seguro de eliminar "${product.name}"? Esta acción no se puede deshacer.`)) return
  try {
    if (product.imageStoragePath) {
      await deleteImage(product.imageStoragePath)
    }
    await deleteProduct(product.id)
    await loadProducts()
  } catch (err) {
    console.error('Error deleting product:', err)
    alert('Error al eliminar el producto: ' + err.message)
  }
}

const adjustStock = async (product, delta) => {
  const newStock = Math.max(0, (product.stock || 0) + delta)
  try {
    await updateProduct(product.id, { stock: newStock })
    await loadProducts()
  } catch (err) {
    console.error('Error adjusting stock:', err)
  }
}

const saveAndPreview = async () => {
  await saveProduct()
  // Despues de guardar, abrir vista previa del ultimo producto guardado
  const slug = productForm.value.slug || slugify(productForm.value.name)
  if (slug) {
    window.open(`/productos/${slug}?preview=true`, '_blank')
  }
}

const previewProduct = (product) => {
  const slug = product.slug || product.id
  window.open(`/productos/${slug}?preview=true`, '_blank')
}

const closeModal = () => {
  showProductModal.value = false
  editingProduct.value = null
  productForm.value = getDefaultForm()
  selectedFile.value = null
  imagePreview.value = null
}

onMounted(() => {
  loadProducts()
})

definePageMeta({
  title: 'Administrar Productos',
  layout: 'admin',
  middleware: 'admin'
})
</script>
