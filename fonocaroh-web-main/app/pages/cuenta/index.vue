<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
    <section class="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl font-bold mb-2">Mi Cuenta</h1>
          <p class="text-purple-100 text-lg">Bienvenido/a, {{ userProfile?.name || 'Usuario' }}</p>
        </div>
      </div>
    </section>

    <div class="py-12">
      <div class="container mx-auto px-6">
        <div class="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

          <NuxtLink
            to="/cuenta/perfil"
            class="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all group"
          >
            <div class="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
              <svg class="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <h2 class="text-xl font-bold text-gray-900 mb-2">Mi Perfil</h2>
            <p class="text-gray-600 text-sm">Edita tus datos personales y direccion de envio</p>
          </NuxtLink>

          <NuxtLink
            to="/cuenta/pedidos"
            class="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all group"
          >
            <div class="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-pink-200 transition-colors">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
              </svg>
            </div>
            <h2 class="text-xl font-bold text-gray-900 mb-2">Mis Pedidos</h2>
            <p class="text-gray-600 text-sm">Revisa el estado e historial de tus compras</p>
          </NuxtLink>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { userProfile } = useAuth()

definePageMeta({
  middleware: ['auth']
})

useSeoMeta({
  title: 'Mi Cuenta | FONOCAROH',
  robots: 'noindex, nofollow'
})
</script>
