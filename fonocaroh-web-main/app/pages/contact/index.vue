<template>
  <main class="font-sans text-gray-900 antialiased">
    <!-- Hero Section -->
    <section
      class="min-h-[70vh] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-24 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden"
      role="banner"
    >
      <!-- Elementos decorativos -->
      <div class="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-300 bg-opacity-30 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-300 bg-opacity-30 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-200 bg-opacity-20 rounded-full blur-3xl animate-pulse" style="animation-delay: 0.5s"></div>
      </div>
      
      <div class="max-w-4xl mx-auto relative z-10">
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-gray-900 leading-none tracking-tight">
          ¿Listo para 
          <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Transformar
          </span>
          <span class="block text-gray-700 font-bold mt-2">
            tu Práctica Profesional?
          </span>
        </h1>
        <p class="text-lg sm:text-xl lg:text-2xl mb-12 text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Conecta conmigo y descubre cómo puedo ayudarte a llevar tu 
          <span class="font-semibold text-purple-700">carrera fonoaudiológica</span> 
          al siguiente nivel con formación especializada y evidencia científica.
        </p>
        
        <!-- Quick Contact Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a 
            href="https://wa.me/56942614585" 
            target="_blank"
            class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-green-500 rounded-2xl hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300 hover:scale-105 hover:shadow-2xl"
          >
            <span class="relative flex items-center">
              <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
              </svg>
              WhatsApp Directo
            </span>
          </a>
          
          <button 
            @click="scrollToForm"
            class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-purple-700 transition-all duration-300 bg-white border-2 border-purple-600 rounded-2xl hover:bg-purple-50 focus:outline-none focus:ring-4 focus:ring-purple-300 hover:scale-105 hover:shadow-2xl"
          >
            <span class="relative flex items-center">
              Formulario de Contacto
              <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>

    <!-- Contact Methods Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header class="text-center mb-16 lg:mb-20">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Múltiples Formas de 
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Conectar
            </span>
          </h2>
          <div class="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
          <p class="text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto text-gray-600 leading-relaxed">
            Elige la forma que más te convenga para comenzar tu proceso de formación profesional
          </p>
        </header>

        <!-- Contact Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12">
          
          <!-- WhatsApp Card -->
          <article class="group relative overflow-hidden bg-gradient-to-br from-green-50 to-green-100 p-8 lg:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-green-100">
            <div class="absolute inset-0 bg-gradient-to-br from-green-400 to-green-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
            
            <div class="relative">
              <div class="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl shadow-lg bg-gradient-to-br from-green-500 to-green-600">
                <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                </svg>
              </div>
              
              <h3 class="text-2xl lg:text-3xl font-black mb-4 group-hover:scale-105 transition-transform duration-300 text-green-700">
                WhatsApp
              </h3>
              
              <p class="text-gray-600 leading-relaxed text-lg mb-6">
                Respuesta inmediata para consultas rápidas y asesoramiento personalizado sobre nuestros programas.
              </p>
              
              <div class="space-y-3 mb-6">
                <div class="flex items-center text-green-700">
                  <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span class="font-medium">Respuesta en menos de 1 hora</span>
                </div>
                <div class="flex items-center text-green-700">
                  <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span class="font-medium">Horario: Lun-Vie 9:00-18:00</span>
                </div>
              </div>
              
              <a 
                href="https://wa.me/56942614585" 
                target="_blank"
                class="inline-flex items-center justify-center w-full px-6 py-3 text-white bg-green-500 rounded-xl hover:bg-green-600 transition-colors duration-300 font-bold"
              >
                Enviar Mensaje
              </a>
              
              <div class="absolute top-4 right-4 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 bg-green-300"></div>
            </div>
          </article>

          <!-- Email Card -->
          <article class="group relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 p-8 lg:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-blue-100">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
            
            <div class="relative">
              <div class="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl shadow-lg bg-gradient-to-br from-blue-500 to-blue-600">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              
              <h3 class="text-2xl lg:text-3xl font-black mb-4 group-hover:scale-105 transition-transform duration-300 text-blue-700">
                Email
              </h3>
              
              <p class="text-gray-600 leading-relaxed text-lg mb-6">
                Para consultas detalladas, envío de documentos o información completa sobre programas específicos.
              </p>
              
              <div class="space-y-3 mb-6">
                <div class="flex items-center text-blue-700">
                  <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span class="font-medium">Respuesta en 24 horas</span>
                </div>
                <div class="flex items-center text-blue-700">
                  <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span class="font-medium">Consultas detalladas</span>
                </div>
              </div>
              
              <a 
                href="mailto:fonocaroh@gmail.com"
                class="inline-flex items-center justify-center w-full px-6 py-3 text-white bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors duration-300 font-bold"
              >
                Enviar Email
              </a>
              
              <div class="absolute top-4 right-4 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 bg-blue-300"></div>
            </div>
          </article>

          <!-- Video Call Card -->
          
        </div>
      </div>
    </section>

    <!-- Contact Form Section -->
    <section 
      id="contact-form"
      class="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header class="text-center mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Formulario de 
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Contacto
            </span>
          </h2>
          <div class="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
          <p class="text-lg sm:text-xl max-w-2xl mx-auto text-gray-600 leading-relaxed">
            Completa el formulario y te contactaremos en menos de 24 horas con una propuesta personalizada
          </p>
        </header>

        <!-- Contact Form -->
        <form @submit.prevent="submitForm" class="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-gray-100">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <!-- Nombre -->
            <div class="space-y-2">
              <label for="name" class="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                Nombre Completo *
              </label>
              <input 
                type="text" 
                id="name"
                v-model="form.name"
                required
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300"
                placeholder="Tu nombre completo"
              >
            </div>

            <!-- Email -->
            <div class="space-y-2">
              <label for="email" class="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                Email *
              </label>
              <input 
                type="email" 
                id="email"
                v-model="form.email"
                required
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300"
                placeholder="tu@email.com"
              >
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <!-- Teléfono -->
            <div class="space-y-2">
              <label for="phone" class="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                Teléfono
              </label>
              <input 
                type="tel" 
                id="phone"
                v-model="form.phone"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300"
                placeholder="+56 9 1234 5678"
              >
            </div>

            <!-- Especialidad -->
            <div class="space-y-2">
              <label for="specialty" class="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                Área de Interés
              </label>
              <select 
                id="specialty"
                v-model="form.specialty"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300"
              >
                <option value="">Selecciona un área</option>
                <option value="neurorehabilitacion">Neurorehabilitación</option>
                <option value="voz">Voz Profesional</option>
                <option value="deglucion">Deglución</option>
                <option value="pediatria">Fonoaudiología Pediátrica</option>
                <option value="audiologia">Audiología</option>
                <option value="general">Formación General</option>
              </select>
            </div>
          </div>

          <!-- Mensaje -->
          <div class="space-y-2 mb-8">
            <label for="message" class="block text-sm font-bold text-gray-700 uppercase tracking-wide">
              Mensaje *
            </label>
            <textarea 
              id="message"
              v-model="form.message"
              required
              rows="5"
              class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300 resize-none"
              placeholder="Cuéntanos sobre tus objetivos de formación, experiencia actual y cómo podemos ayudarte..."
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="text-center">
            <button 
              type="submit"
              :disabled="isSubmitting"
              class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-4 focus:ring-purple-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="!isSubmitting" class="relative flex items-center">
                Enviar Mensaje
                <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                </svg>
              </span>
              <span v-else class="relative">
                Enviando...
              </span>
            </button>
          </div>

          <!-- Success Message -->
          <div v-if="showSuccess" class="mt-6 p-4 bg-green-100 border border-green-300 rounded-xl text-green-700 text-center">
            <svg class="w-6 h-6 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <strong>¡Mensaje enviado exitosamente!</strong><br>
            Te contactaremos dentro de las próximas 24 horas.
          </div>
        </form>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header class="text-center mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Preguntas 
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Frecuentes
            </span>
          </h2>
          <div class="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
          <p class="text-lg sm:text-xl max-w-2xl mx-auto text-gray-600 leading-relaxed">
            Respuestas a las consultas más comunes sobre nuestros programas de formación
          </p>
        </header>

        <!-- FAQ Accordion -->
        <div class="space-y-4">
          <div 
            v-for="(faq, index) in faqs" 
            :key="index"
            class="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden"
          >
            <button 
              @click="toggleFaq(index)"
              class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:bg-gray-100"
            >
              <h3 class="text-lg font-bold text-gray-900">{{ faq.question }}</h3>
              <svg 
                class="w-5 h-5 text-purple-600 transition-transform duration-300"
                :class="{ 'rotate-180': faq.isOpen }"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div 
              v-show="faq.isOpen"
              class="px-6 pb-4 text-gray-600 leading-relaxed"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 text-white relative overflow-hidden">
      <div class="absolute inset-0 opacity-20" aria-hidden="true">
        <div class="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-300 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      </div>
      
      <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight">
          ¡Tu Transformación Profesional 
          <span class="block text-yellow-300">Comienza Hoy!</span>
        </h2>
        <p class="text-lg sm:text-xl lg:text-2xl mb-12 text-purple-100 leading-relaxed max-w-3xl mx-auto">
          No esperes más para llevar tu carrera al siguiente nivel. Únete a cientos de fonoaudiólogos que ya han transformado su práctica profesional.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="https://wa.me/56942614585" 
            target="_blank"
            class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-purple-700 transition-all duration-300 bg-white rounded-2xl hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-30 hover:scale-105 hover:shadow-2xl"
          >
            <span class="relative flex items-center">
              Comenzar Ahora
              <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </a>
          
          <button 
            @click="scrollToForm"
            class="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white border-2 border-white border-opacity-30 rounded-2xl hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-30 transition-all duration-300"
          >
            Más Información
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, reactive } from 'vue'

// SEO Meta Tags
useSeoMeta({
  title: 'Contacto - FONOCAROH | Asesoramiento Personalizado en Neurorehabilitación',
  description: 'Contáctanos para consultas sobre nuestros cursos de neurorehabilitación y fonoaudiología. WhatsApp, email y redes sociales. Respuesta rápida y asesoramiento personalizado.',
  keywords: 'contacto FONO CAROH, consultas cursos, asesoramiento personalizado, WhatsApp fonoaudiología, Carolina Henríquez contacto, neurorehabilitación consultas',
  ogTitle: 'Contacto - FONOCAROH',
  ogDescription: 'Ponte en contacto con nuestro equipo especializado. Respuesta rápida y asesoramiento personalizado para tu formación profesional.',
  ogImage: '/img/logos/fonocaroh-og-contact.jpg',
  ogUrl: 'https://fonocaroh.com/contact',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Contacta con FONOCAROH',
  twitterDescription: 'Consultas y asesoramiento personalizado en neurorehabilitación y fonoaudiología. Respuesta rápida garantizada.',
})

// Structured Data - ContactPage + FAQ Schema
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contacto - FONOCAROH",
        "description": "Página de contacto para consultas sobre formación en neurorehabilitación y fonoaudiología",
        "url": "https://fonocaroh.com/contact",
        "mainEntity": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "telephone": "+56942614585",
              "contactType": "Customer Service",
              "availableLanguage": "Spanish",
              "contactOption": "TollFree",
              "hoursAvailable": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "18:00"
              }
            },
            {
              "@type": "ContactPoint",
              "email": "contacto@fonocaroh.com",
              "contactType": "Customer Service",
              "availableLanguage": "Spanish"
            }
          ],
          "sameAs": [
            "https://wa.me/56942614585",
            "https://instagram.com/fonocaroh",
            "mailto:contacto@fonocaroh.com"
          ]
        }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Cuánto tiempo duran los programas de formación?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nuestros programas varían según el nivel y especialidad. Los cursos intensivos duran entre 4-8 semanas, mientras que las especializaciones completas pueden extenderse de 3-6 meses. Todos incluyen contenido teórico, práctico y seguimiento personalizado."
            }
          },
          {
            "@type": "Question",
            "name": "¿Los programas tienen certificación oficial?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, todos nuestros programas otorgan certificación oficial reconocida por instituciones académicas y colegios profesionales. Además, proporcionamos créditos de educación continua válidos para el mantenimiento de licencias profesionales."
            }
          },
          {
            "@type": "Question",
            "name": "¿Puedo acceder al contenido desde cualquier lugar?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutamente. Nuestra plataforma está diseñada para el aprendizaje flexible. Puedes acceder a las clases, materiales y recursos desde cualquier dispositivo con conexión a internet, 24/7."
            }
          },
          {
            "@type": "Question",
            "name": "¿Ofrecen planes de pago flexibles?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, entendemos que la inversión en formación debe ser accesible. Ofrecemos múltiples opciones de pago incluyendo planes mensuales, descuentos por pago anticipado y becas parciales para profesionales en formación."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué nivel de experiencia requieren los cursos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Tenemos programas para todos los niveles. Desde cursos introductorios para recién egresados hasta especializaciones avanzadas para profesionales con experiencia. Cada programa especifica claramente sus prerequisitos."
            }
          },
          {
            "@type": "Question",
            "name": "¿Incluyen supervisión clínica o mentoría?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, nuestros programas avanzados incluyen sesiones de supervisión clínica individual y grupal. Además, todos los estudiantes tienen acceso a mentoría personalizada para aplicar los conocimientos en su práctica diaria."
            }
          }
        ]
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://fonocaroh.com" },
          { "@type": "ListItem", "position": 2, "name": "Contacto", "item": "https://fonocaroh.com/contact" }
        ]
      })
    }
  ]
})

// ===== FORMULARIO DE CONTACTO =====

// Estado del formulario
const form = reactive({
  name: '',
  email: '',
  phone: '',
  specialty: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)

// ===== FAQ DATA =====

const faqs = reactive([
  {
    question: '¿Cuánto tiempo duran los programas de formación?',
    answer: 'Nuestros programas varían según el nivel y especialidad. Los cursos intensivos duran entre 4-8 semanas, mientras que las especializaciones completas pueden extenderse de 3-6 meses. Todos incluyen contenido teórico, práctico y seguimiento personalizado.',
    isOpen: false
  },
  {
    question: '¿Los programas tienen certificación oficial?',
    answer: 'Sí, todos nuestros programas otorgan certificación oficial reconocida por instituciones académicas y colegios profesionales. Además, proporcionamos créditos de educación continua válidos para el mantenimiento de licencias profesionales.',
    isOpen: false
  },
  {
    question: '¿Puedo acceder al contenido desde cualquier lugar?',
    answer: 'Absolutamente. Nuestra plataforma está diseñada para el aprendizaje flexible. Puedes acceder a las clases, materiales y recursos desde cualquier dispositivo con conexión a internet, 24/7.',
    isOpen: false
  },
  {
    question: '¿Ofrecen planes de pago flexibles?',
    answer: 'Sí, entendemos que la inversión en formación debe ser accesible. Ofrecemos múltiples opciones de pago incluyendo planes mensuales, descuentos por pago anticipado y becas parciales para profesionales en formación.',
    isOpen: false
  },
  {
    question: '¿Qué nivel de experiencia requieren los cursos?',
    answer: 'Tenemos programas para todos los niveles. Desde cursos introductorios para recién egresados hasta especializaciones avanzadas para profesionales con experiencia. Cada programa especifica claramente sus prerequisitos.',
    isOpen: false
  },
  {
    question: '¿Incluyen supervisión clínica o mentoría?',
    answer: 'Sí, nuestros programas avanzados incluyen sesiones de supervisión clínica individual y grupal. Además, todos los estudiantes tienen acceso a mentoría personalizada para aplicar los conocimientos en su práctica diaria.',
    isOpen: false
  }
])

// ===== FUNCIONES =====

// Función para enviar formulario
const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Simular envío del formulario (aquí integrarías con tu backend)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Resetear formulario
    Object.keys(form).forEach(key => {
      form[key] = ''
    })
    
    // Mostrar mensaje de éxito
    showSuccess.value = true
    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
    
  } catch (error) {
    console.error('Error al enviar formulario:', error)
  } finally {
    isSubmitting.value = false
  }
}

// Función para scroll al formulario
const scrollToForm = () => {
  const element = document.getElementById('contact-form')
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
}

// Función para abrir calendario (placeholder)
const openCalendar = () => {
  // Aquí integrarías con Calendly, Google Calendar, etc.
  window.open('https://calendly.com/tu-usuario', '_blank')
}

// Función para toggle FAQ
const toggleFaq = (index) => {
  faqs[index].isOpen = !faqs[index].isOpen
}
</script>

<style scoped>
/* Animaciones personalizadas */
@keyframes float {
  0%, 100% { 
    transform: translateY(0px);
  }
  50% { 
    transform: translateY(-20px);
  }
}

/* Mejoras de accesibilidad */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Focus states mejorados */
input:focus,
select:focus,
textarea:focus,
button:focus-visible {
  outline: none;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.3);
}

/* Scroll suave */
html {
  scroll-behavior: smooth;
}

/* Efectos hover personalizados */
.hover-lift:hover {
  transform: translateY(-0.25rem);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Gradientes de texto */
.gradient-text {
  background: linear-gradient(to right, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}
</style>