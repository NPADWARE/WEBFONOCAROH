<template>
  <footer class="relative bg-gray-50 mt-24">
    <!-- Decorative Top Border -->
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-deep-blue-600 via-teal-500 to-deep-blue-600"></div>

    <!-- Main Footer Content -->
    <div class="relative pt-32 pb-12">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Grid ajustado para mejor distribución -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          <!-- Brand Section - Más ancho -->
          <div class="lg:col-span-5 md:col-span-2">
            <div class="mb-8">
              <!-- Logo y Marca -->
              <div class="flex items-center gap-4 mb-6">
                <img
                  src="/img/logos/fonocaroh.jpg"
                  alt="FONOCAROH Logo"
                  class="h-16 w-auto rounded-xl shadow-sm"
                  @error="handleLogoError"
                >
                <div>
                  <div class="text-3xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent leading-none">
                    FONOCAROH
                  </div>
                  <div class="text-sm font-semibold text-slate-600 uppercase tracking-wider">
                    NEUROREHABILITACIÓN
                  </div>
                </div>
              </div>
            </div>
            
            <p class="text-slate-600 text-base leading-relaxed mb-10">
              Transformando vidas a través de la <strong class="text-deep-blue-700">neurorehabilitación</strong> de
              excelencia. Formamos profesionales que marcan la
              diferencia en el campo de la salud <strong class="text-deep-blue-700">neurológica</strong>.
            </p>

            <!-- Stats en una sola fila -->
            <div class="flex justify-start gap-8 mb-8">
              <div class="text-center">
                <div class="text-3xl font-black text-deep-blue-700">500+</div>
                <div class="text-xs text-slate-500 font-semibold uppercase tracking-wide">PROFESIONALES</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-black text-teal-600">10+</div>
                <div class="text-xs text-slate-500 font-semibold uppercase tracking-wide">PAÍSES</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-black text-deep-blue-700">95%</div>
                <div class="text-xs text-slate-500 font-semibold uppercase tracking-wide">SATISFACCIÓN</div>
              </div>
            </div>
          </div>

          <!-- Enlaces Rápidos Section - Más compacto -->
          <div class="lg:col-span-3">
            <h3 class="flex items-center gap-3 text-lg font-bold text-slate-900 mb-6">
              <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              Enlaces Rápidos
            </h3>
            <ul class="space-y-3">
              <li>
                <NuxtLink to="/servicios" class="flex items-center gap-3 text-slate-600 hover:text-deep-blue-700 transition-colors duration-200 text-sm group">
                  <svg class="w-4 h-4 text-deep-blue-600 group-hover:text-teal-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path>
                  </svg>
                  Servicios Clínicos
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/courses" class="flex items-center gap-3 text-slate-600 hover:text-deep-blue-700 transition-colors duration-200 text-sm group">
                  <svg class="w-4 h-4 text-deep-blue-600 group-hover:text-teal-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  Formación Especializada
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/about" class="flex items-center gap-3 text-slate-600 hover:text-deep-blue-700 transition-colors duration-200 text-sm group">
                  <svg class="w-4 h-4 text-deep-blue-600 group-hover:text-teal-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  Nosotros
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/contact" class="flex items-center gap-3 text-slate-600 hover:text-deep-blue-700 transition-colors duration-200 text-sm group">
                  <svg class="w-4 h-4 text-deep-blue-600 group-hover:text-teal-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  Contacto
                </NuxtLink>
              </li>
              <li>
                <a href="https://www.youtube.com/@Fonocaroh" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 text-slate-600 hover:text-red-600 transition-colors duration-200 text-sm group">
                  <svg class="w-4 h-4 text-red-500 group-hover:text-red-600 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  Canal YouTube
                </a>
              </li>
            </ul>
          </div>
          <!-- Conecta con Nosotros Section - Más compacto -->
          <div class="lg:col-span-4">
            <h3 class="flex items-center gap-3 text-lg font-bold text-slate-900 mb-6">
              <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
              Conecta con Nosotros
            </h3>

            <!-- Contact Info más compacto -->
            <div class="space-y-4 mb-6">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-deep-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div class="flex flex-col">
                  <span class="text-xs text-slate-500 font-semibold uppercase tracking-wide">EMAIL</span>
                  <a href="mailto:fonocaroh@gmail.com" class="text-slate-700 text-sm font-medium hover:text-deep-blue-700 transition-colors">fonocaroh@gmail.com</a>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div class="flex flex-col">
                  <span class="text-xs text-slate-500 font-semibold uppercase tracking-wide">TELÉFONO</span>
                  <a href="tel:+56942614585" class="text-slate-700 text-sm font-medium hover:text-teal-700 transition-colors">+56 9 4261 4585</a>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-deep-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div class="flex flex-col">
                  <span class="text-xs text-slate-500 font-semibold uppercase tracking-wide">UBICACIÓN</span>
                  <div class="text-slate-700 text-sm font-medium">CENAD — O'Higgins 236, 5to piso, Of. 510</div>
                  <div class="text-slate-500 text-xs">Concepción, Bío Bío, Chile</div>
                </div>
              </div>
            </div>

            <!-- Social Media más compacto -->
            <div>
              <h4 class="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide">Síguenos en Redes</h4>
              <div class="flex gap-2">
                <a href="https://www.instagram.com/fonocaroh/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-9 h-9 bg-slate-100 hover:bg-pink-100 text-slate-600 hover:text-pink-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                <a href="https://linkedin.com/company/fonocaroh" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-9 h-9 bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-700 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>

                <a href="https://www.youtube.com/@Fonocaroh" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="w-9 h-9 bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>

                <a href="https://wa.me/56942614585" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" class="w-9 h-9 bg-slate-100 hover:bg-green-100 text-slate-600 hover:text-green-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Newsletter Section -->
    <div class="bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 relative overflow-hidden">
      <div class="relative py-16">
        <div class="max-w-7xl mx-auto px-6">
          <div class="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            <div class="flex-1 max-w-lg text-center lg:text-left px-2">
              <h3 class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-3 text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mb-3 break-words leading-tight" lang="es">
                <svg class="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span class="break-words">Mantente al día con las últimas novedades</span>
              </h3>
              <p class="text-white/90 text-sm sm:text-base leading-relaxed break-words" lang="es">
                Recibe actualizaciones sobre nuevos cursos, recursos y avances en neurorehabilitación
              </p>
            </div>
            <div class="flex-1 max-w-md w-full px-2">
              <form @submit.prevent="subscribeNewsletter" class="relative">
                <div class="flex flex-col sm:flex-row bg-white/20 backdrop-blur-md rounded-lg p-1 border border-white/30 focus-within:bg-white/30 focus-within:border-white/50 transition-all duration-200 gap-1 sm:gap-0">
                  <input
                    type="email"
                    v-model="email"
                    placeholder="Tu email..."
                    required
                    class="flex-1 bg-transparent border-none outline-none px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-white/70 text-sm font-medium rounded-lg"
                  >
                  <button
                    type="submit"
                    :disabled="isSubscribing"
                    class="bg-white text-pink-600 font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span v-if="!isSubscribing" class="text-xs sm:text-sm">Suscribirse</span>
                    <span v-else class="text-xs sm:text-sm flex items-center gap-1">
                      <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Enviando
                    </span>
                    <svg v-if="!isSubscribing" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </button>
                </div>
                <Transition name="fade">
                  <p v-if="newsletterMessage" class="mt-3 text-sm font-medium text-center" :class="newsletterError ? 'text-red-200' : 'text-green-200'">
                    {{ newsletterMessage }}
                  </p>
                </Transition>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>


<!-- Bottom Bar -->
<div class="bg-slate-900">
  <div class="max-w-7xl mx-auto px-6 py-6">
    <div class="flex flex-col lg:flex-row justify-between items-center gap-4">
      <div class="flex flex-col lg:flex-row items-center lg:items-start gap-2 text-center lg:text-left">
        <span class="text-white font-medium text-sm">© {{ currentYear }} FONOCAROH. Todos los derechos reservados.</span>
        <span class="hidden lg:inline text-slate-400">•</span>
        <span class="text-slate-400 text-sm">Hecho con
          <svg class="w-3 h-3 inline text-pink-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
          </svg>
          para profesionales de la neurorehabilitación</span>
      </div>
      <a
        href="https://www.medicalprimemarketing.com"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-700 transition-all duration-200"
      >
        <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
        <span class="text-slate-300 text-xs font-medium">Diseño y desarrollo por Medical Prime Marketing</span>
      </a>
    </div>
  </div>
</div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

// Año actual para copyright
const currentYear = new Date().getFullYear()

// Newsletter functionality
const email = ref('')
const isSubscribing = ref(false)
const newsletterMessage = ref('')
const newsletterError = ref(false)

const subscribeNewsletter = async () => {
  isSubscribing.value = true
  newsletterMessage.value = ''
  newsletterError.value = false

  try {
    const API_URL = 'https://fonocaroh-backend-vbpk.vercel.app'

    const response = await fetch(`${API_URL}/api/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Suscriptor Newsletter',
        email: email.value.trim()
      })
    })

    if (!response.ok) {
      throw new Error('Error al suscribirse')
    }

    newsletterMessage.value = '¡Suscripción exitosa! Pronto recibirás nuestras actualizaciones.'
    newsletterError.value = false
    email.value = ''

    setTimeout(() => {
      newsletterMessage.value = ''
    }, 5000)
  } catch (error) {
    newsletterMessage.value = 'Error al suscribirse. Por favor, inténtalo de nuevo.'
    newsletterError.value = true
  } finally {
    isSubscribing.value = false
  }
}

// Manejo de error del logo
const handleLogoError = (event) => {
  console.warn('Error cargando logo en footer:', event.target.src)
  // Ocultar imagen si no se puede cargar
  event.target.style.display = 'none'
}
</script>