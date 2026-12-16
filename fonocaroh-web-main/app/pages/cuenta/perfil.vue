<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
    <section class="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <NuxtLink to="/cuenta" class="text-purple-200 hover:text-white text-sm mb-2 inline-flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            Mi Cuenta
          </NuxtLink>
          <h1 class="text-3xl md:text-4xl font-bold">Mi Perfil</h1>
        </div>
      </div>
    </section>

    <div class="py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-3xl mx-auto">
          <form @submit.prevent="handleSave" class="space-y-8">

            <!-- Datos personales -->
            <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Datos Personales</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo</label>
                  <input v-model="form.name" type="text" placeholder="Tu nombre"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input :value="currentUser?.email" type="email" disabled
                    class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Telefono</label>
                  <input v-model="form.phone" type="tel" placeholder="+56 9 1234 5678"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">RUT</label>
                  <input v-model="form.rut" type="text" placeholder="12.345.678-9"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
              </div>
            </div>

            <!-- Direccion de envio -->
            <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Direccion de Envio</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Direccion</label>
                  <input v-model="form.shippingAddress.address" type="text" placeholder="Av. Providencia 123, Depto 45"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Ciudad</label>
                  <input v-model="form.shippingAddress.city" type="text" placeholder="Santiago"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Region</label>
                  <select v-model="form.shippingAddress.region"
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
                <label class="block text-sm font-semibold text-gray-700 mb-2">Comentarios de entrega</label>
                <textarea v-model="form.shippingAddress.comments" rows="3" placeholder="Instrucciones especiales..."
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"></textarea>
              </div>
            </div>

            <div v-if="successMsg" class="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 text-sm">
              {{ successMsg }}
            </div>
            <div v-if="errorMsg" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
              {{ errorMsg }}
            </div>

            <div class="flex justify-end">
              <button
                type="submit"
                :disabled="saving"
                class="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="saving">Guardando...</span>
                <span v-else>Guardar Cambios</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { currentUser, userProfile } = useAuth()
const { updateProfile } = useUserProfile()

definePageMeta({
  middleware: ['auth']
})

useSeoMeta({
  title: 'Mi Perfil | FONOCAROH',
  robots: 'noindex, nofollow'
})

const saving = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

const form = ref({
  name: '',
  phone: '',
  rut: '',
  shippingAddress: {
    address: '',
    city: '',
    region: '',
    comments: ''
  }
})

// Load profile data into form
watch(userProfile, (profile) => {
  if (profile) {
    form.value.name = profile.name || ''
    form.value.phone = profile.phone || ''
    form.value.rut = profile.rut || ''
    form.value.shippingAddress = {
      address: profile.shippingAddress?.address || '',
      city: profile.shippingAddress?.city || '',
      region: profile.shippingAddress?.region || '',
      comments: profile.shippingAddress?.comments || ''
    }
  }
}, { immediate: true })

const handleSave = async () => {
  if (!currentUser.value) return
  saving.value = true
  successMsg.value = ''
  errorMsg.value = ''
  try {
    await updateProfile(currentUser.value.uid, {
      name: form.value.name,
      phone: form.value.phone,
      rut: form.value.rut,
      shippingAddress: { ...form.value.shippingAddress }
    })
    successMsg.value = 'Perfil actualizado correctamente.'
  } catch (err) {
    console.error('Error saving profile:', err)
    errorMsg.value = 'Error al guardar. Intenta nuevamente.'
  } finally {
    saving.value = false
  }
}
</script>
