<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Breadcrumb -->
    <nav class="container mx-auto px-6 lg:px-12 pt-28 pb-4" aria-label="Breadcrumb">
      <ol class="flex items-center gap-2 text-sm text-slate-500">
        <li>
          <NuxtLink to="/" class="hover:text-pink-600 transition-colors">Inicio</NuxtLink>
        </li>
        <li class="flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          <NuxtLink to="/concepcion" class="hover:text-pink-600 transition-colors">Concepcion</NuxtLink>
        </li>
        <li class="flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          <span class="text-slate-900 font-medium">Tinnitus</span>
        </li>
      </ol>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pb-16">
        <div class="max-w-4xl space-y-8">
          <div>
            <span class="inline-block px-4 py-2 bg-gradient-to-r from-deep-blue-50 to-purple-50 border border-deep-blue-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              <span class="bg-gradient-to-r from-deep-blue-700 to-purple-600 bg-clip-text text-transparent">Evaluacion Audiologica Especializada</span>
            </span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
            Tratamiento de Tinnitus en
            <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Concepcion</span>
          </h1>

          <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
            Evaluacion integral, consejeria especializada y estrategias de manejo del tinnitus basadas en evidencia cientifica.
            Atencion personalizada con {{ clinic.professional }} en {{ clinic.center }}, Concepcion.
          </p>

          <div class="flex flex-wrap gap-6 pt-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                </svg>
              </div>
              <div>
                <div class="text-2xl font-bold text-slate-900">13+</div>
                <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Anos Experiencia</div>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <div>
                <div class="text-2xl font-bold text-slate-900">CENAD</div>
                <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Concepcion</div>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              <div>
                <div class="text-2xl font-bold text-slate-900">EBE</div>
                <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Basado en Evidencia</div>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <a :href="getWhatsAppLink('Hola, necesito evaluacion de tinnitus en Concepcion')" target="_blank" rel="noopener noreferrer"
              class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
              <span class="flex items-center gap-2">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Solicitar Evaluacion de Tinnitus
                <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </span>
            </a>

            <a href="#enfoques-manejo"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
              <span class="flex items-center gap-2">
                Enfoques de Manejo
              </span>
            </a>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0f4c81 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Seccion Educativa: Entendiendo el Tinnitus -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Informacion para el Paciente</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Entendiendo el
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Tinnitus</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            El tinnitus es una condicion frecuente que puede afectar significativamente la calidad de vida. Conocer sus causas y efectos es el primer paso para un manejo efectivo.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          <div v-for="card in educationalCards" :key="card.title" class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center" :class="card.iconBg">
                <svg class="w-7 h-7" :class="card.iconColor" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="card.iconPath"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">{{ card.title }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ card.description }}</p>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Enfoques de Manejo del Tinnitus (Dark Section) -->
    <section id="enfoques-manejo" class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Enfoques Terapeuticos
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Estrategias de
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Manejo del Tinnitus</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Utilizamos un enfoque multidimensional y basado en evidencia para el manejo del tinnitus, adaptando cada estrategia a las necesidades individuales del paciente.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div v-for="approach in managementApproaches" :key="approach.title" class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 transition-all duration-200 hover:bg-white/10">
            <div class="w-12 h-12 mb-4 rounded-lg flex items-center justify-center" :class="approach.iconBg">
              <svg class="w-6 h-6" :class="approach.iconColor" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="approach.iconPath"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">{{ approach.title }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed">{{ approach.description }}</p>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Para Quien Es -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Perfiles de Pacientes</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Para Quien es este
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Servicio</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Nuestro servicio de evaluacion y manejo de tinnitus esta disenado para personas que experimentan distintas manifestaciones de esta condicion.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="profile in patientProfiles" :key="profile.title" class="bg-gradient-to-br from-slate-50 to-white rounded-lg border border-slate-200 p-8 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="profile.iconPath"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3">{{ profile.title }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ profile.description }}</p>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Enlace a Especialidades -->
    <section class="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Conoce todas nuestras
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">especialidades</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed mb-8">
            El tinnitus puede estar relacionado con otras condiciones audiologicas y neurologicas. Descubre el abanico completo de servicios que ofrecemos en Concepcion.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/servicios/especialidades#tinnitus"
              class="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              Ver Todas las Especialidades
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </NuxtLink>
            <NuxtLink to="/concepcion/fotobiomodulacion"
              class="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 hover:border-pink-500 transition-all duration-200 hover:shadow-md">
              Fotobiomodulacion en Concepcion
            </NuxtLink>
            <NuxtLink to="/concepcion/neurorehabilitacion"
              class="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 hover:border-pink-500 transition-all duration-200 hover:shadow-md">
              Neurorehabilitacion en Concepcion
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Resolvemos tus Dudas</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Preguntas Frecuentes sobre
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Tinnitus</span>
          </h2>
        </div>

        <div class="max-w-3xl mx-auto space-y-4">
          <div v-for="(faq, index) in faqs" :key="index" class="bg-white border border-slate-200 rounded-lg overflow-hidden transition-all duration-200" :class="{ 'shadow-md border-pink-200': faq.open }">
            <button
              @click="toggleFaq(index)"
              class="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200 hover:bg-slate-50"
            >
              <span class="text-lg font-semibold text-slate-900 pr-4">{{ faq.question }}</span>
              <svg
                class="w-5 h-5 text-pink-600 flex-shrink-0 transition-transform duration-200"
                :class="{ 'rotate-180': faq.open }"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="faq.open" class="px-6 pb-5">
              <p class="text-slate-600 leading-relaxed">{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-6 border border-pink-500/30">
            Agenda tu Evaluacion
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Comienza el Manejo de tu
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Tinnitus en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Agenda tu evaluacion con {{ clinic.professional }}. Diagnostico integral, consejeria personalizada y estrategias de manejo basadas en evidencia. Atencion presencial en {{ clinic.address.street }}, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="getWhatsAppLink('Hola, necesito evaluacion de tinnitus en Concepcion')" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar Evaluacion por WhatsApp
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>

          <div class="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              {{ clinic.center }}, {{ clinic.address.street }}
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {{ clinic.hours.display }}
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              {{ clinic.phoneFormatted }}
            </div>
          </div>
        </div>
      </div>

      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const { clinic, getWhatsAppLink, getSchemaAddress, getSchemaGeo, getSchemaOpeningHours } = useClinicInfo()

const pageUrl = 'https://fonocaroh.com/concepcion/tinnitus'

// Educational Cards
const educationalCards = ref([
  {
    title: 'Que es el Tinnitus',
    description: 'El tinnitus es la percepcion de un sonido como zumbido, pitido o silbido en los oidos sin una fuente externa que lo produzca. Es una condicion muy frecuente que afecta aproximadamente al 10-15% de la poblacion adulta y puede presentarse de forma temporal o cronica.',
    iconBg: 'bg-deep-blue-100',
    iconColor: 'text-deep-blue-800',
    iconPath: 'M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z'
  },
  {
    title: 'Causas Comunes',
    description: 'Las causas mas frecuentes del tinnitus incluyen la exposicion prolongada a ruidos fuertes, el envejecimiento natural del sistema auditivo (presbiacusia), uso de ciertos medicamentos ototoxicos, estres cronico, tension muscular cervical y condiciones como la enfermedad de Meniere.',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
  },
  {
    title: 'Impacto en la Calidad de Vida',
    description: 'El tinnitus puede afectar significativamente el sueno, la concentracion, el rendimiento laboral y el bienestar emocional. Muchos pacientes experimentan ansiedad, irritabilidad y dificultades para relajarse, lo que hace fundamental un abordaje integral y personalizado.',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    iconPath: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
  }
])

// Management Approaches
const managementApproaches = ref([
  {
    title: 'Evaluacion Audiologica Completa',
    description: 'Realizamos una evaluacion audiologica integral que incluye audiometria, logoaudiometria e impedanciometria para identificar posibles causas audiologicas del tinnitus y determinar el mejor plan de manejo.',
    iconBg: 'bg-teal-500/20',
    iconColor: 'text-teal-400',
    iconPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
  },
  {
    title: 'Terapia de Habituacion (TRT)',
    description: 'Aplicamos conceptos de la Terapia de Reentrenamiento del Tinnitus (TRT), que busca que el cerebro se habitue al sonido del tinnitus, reduciendo progresivamente la percepcion y la molestia asociada.',
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    iconPath: 'M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342'
  },
  {
    title: 'Consejeria y Educacion',
    description: 'Proporcionamos informacion detallada sobre el tinnitus, estrategias de manejo del estres, tecnicas de relajacion y pautas de higiene auditiva para que el paciente asuma un rol activo en su proceso de recuperacion.',
    iconBg: 'bg-pink-500/20',
    iconColor: 'text-pink-400',
    iconPath: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
  },
  {
    title: 'Fotobiomodulacion para Tinnitus',
    description: 'Utilizamos terapia laser de baja potencia (fotobiomodulacion) como complemento terapeutico. Estudios sugieren que puede contribuir a la reduccion de la percepcion del tinnitus y mejorar la funcion coclear en ciertos pacientes.',
    iconBg: 'bg-teal-500/20',
    iconColor: 'text-teal-400',
    iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  }
])

// Patient Profiles
const patientProfiles = ref([
  {
    title: 'Personas con Zumbido Constante',
    description: 'Pacientes que perciben un zumbido, pitido o silbido permanente en uno o ambos oidos, afectando su vida diaria y bienestar general.',
    iconPath: 'M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z'
  },
  {
    title: 'Pacientes con Hipoacusia y Tinnitus',
    description: 'Personas que presentan perdida auditiva acompanada de tinnitus, una combinacion frecuente que requiere evaluacion audiologica completa y manejo integrado.',
    iconPath: 'M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2'
  },
  {
    title: 'Personas con Tinnitus y Estres',
    description: 'Pacientes cuyo tinnitus se intensifica con el estres, la ansiedad o la tension emocional, y que necesitan estrategias de manejo psicoacustico y tecnicas de relajacion.',
    iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  },
  {
    title: 'Tinnitus Post-Trauma Acustico',
    description: 'Pacientes que desarrollaron tinnitus despues de exposicion a ruidos intensos, explosiones o trauma acustico, y que necesitan evaluacion audiologica urgente y seguimiento especializado.',
    iconPath: 'M13 10V3L4 14h7v7l9-11h-7z'
  }
])

// FAQ
const faqs = ref([
  {
    question: 'Tiene cura el tinnitus?',
    answer: 'Actualmente no existe una cura definitiva para todos los tipos de tinnitus. Sin embargo, existen estrategias de manejo muy efectivas que permiten reducir significativamente la percepcion y la molestia asociada. Muchos pacientes logran habituarse al tinnitus hasta el punto de que deja de interferir con su vida cotidiana. El enfoque terapeutico depende de la causa subyacente y de las caracteristicas individuales de cada paciente.',
    open: false
  },
  {
    question: 'La fotobiomodulacion ayuda con el tinnitus?',
    answer: 'La fotobiomodulacion (terapia laser de baja potencia) es un enfoque complementario prometedor. Algunos estudios cientificos sugieren que puede contribuir a mejorar la funcion coclear y reducir la percepcion del tinnitus en ciertos pacientes. En nuestra consulta, la utilizamos como parte de un plan de manejo integral, combinandola con otras estrategias terapeuticas para obtener los mejores resultados posibles.',
    open: false
  },
  {
    question: 'Necesito una audiometria antes del tratamiento?',
    answer: `Si, la evaluacion audiologica es un paso fundamental antes de iniciar cualquier plan de manejo del tinnitus. La audiometria nos permite identificar si existe perdida auditiva asociada, determinar las caracteristicas del tinnitus y descartar condiciones que requieran derivacion medica. En ${clinic.center} realizamos evaluaciones audiologicas completas como parte del proceso diagnostico.`,
    open: false
  },
  {
    question: 'Cuantas sesiones se necesitan para manejar el tinnitus?',
    answer: 'El numero de sesiones varia segun cada paciente y la estrategia de manejo seleccionada. Generalmente, el proceso incluye una evaluacion inicial exhaustiva, seguida de sesiones de consejeria y terapia que pueden extenderse entre 4 y 12 sesiones. Los enfoques de habituacion como la TRT requieren un seguimiento mas prolongado. En la primera consulta establecemos un plan personalizado con objetivos claros.',
    open: false
  },
  {
    question: 'El estres empeora el tinnitus?',
    answer: 'Si, existe una relacion bidireccional entre el estres y el tinnitus. El estres, la ansiedad y la tension emocional pueden intensificar la percepcion del tinnitus, y a su vez, el tinnitus puede generar estres adicional. Por esta razon, nuestro enfoque de manejo incluye tecnicas de relajacion, estrategias de control del estres y consejeria para romper este ciclo y mejorar la calidad de vida del paciente.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Tratamiento de Tinnitus en Concepcion | FONOCAROH',
  description: `Evaluacion y manejo especializado del tinnitus en Concepcion. Audiometria, terapia de habituacion, fotobiomodulacion y consejeria. ${clinic.professional} en ${clinic.center}, ${clinic.address.street}.`,
  keywords: 'tinnitus Concepcion, tratamiento tinnitus, zumbido oidos Concepcion, evaluacion audiologica Concepcion, fotobiomodulacion tinnitus, Carolina Henriquez, CENAD, fonoaudiologa Concepcion',
  ogTitle: 'Tratamiento de Tinnitus en Concepcion - FONOCAROH',
  ogDescription: `Evaluacion audiologica especializada y manejo del tinnitus en Concepcion. Terapia de habituacion, consejeria y fotobiomodulacion. ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: pageUrl,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Tratamiento de Tinnitus en Concepcion - FONOCAROH',
  twitterDescription: 'Evaluacion y manejo especializado del tinnitus. Audiometria, terapia de habituacion y fotobiomodulacion en CENAD, Concepcion.'
})

// Structured Data
useHead({
  link: [
    { rel: 'canonical', href: pageUrl }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Tratamiento de Tinnitus en Concepcion",
        "description": "Evaluacion y manejo especializado del tinnitus en Concepcion. Audiometria, terapia de habituacion, fotobiomodulacion y consejeria personalizada.",
        "url": pageUrl,
        "about": {
          "@type": "MedicalCondition",
          "name": "Tinnitus",
          "alternateName": "Zumbido en los oidos",
          "associatedAnatomy": {
            "@type": "AnatomicalStructure",
            "name": "Oido interno"
          }
        },
        "mainContentOfPage": {
          "@type": "WebPageElement",
          "cssSelector": "main"
        },
        "specialty": {
          "@type": "MedicalSpecialty",
          "name": "Audiologia"
        },
        "lastReviewed": "2026-06-01"
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": clinic.fullName,
        "description": "Evaluacion y manejo especializado del tinnitus en Concepcion. Audiometria, terapia de habituacion, fotobiomodulacion y consejeria.",
        "url": pageUrl,
        "telephone": clinic.phone,
        "email": clinic.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": clinic.address.street,
          "addressLocality": clinic.address.locality,
          "addressRegion": clinic.address.region,
          "postalCode": clinic.address.postalCode,
          "addressCountry": clinic.address.country
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": clinic.geo.latitude,
          "longitude": clinic.geo.longitude
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": clinic.hours.daysOfWeek,
          "opens": clinic.hours.open,
          "closes": clinic.hours.close
        },
        "medicalSpecialty": "Speech-Language Pathology",
        "founder": {
          "@type": "Person",
          "name": clinic.professional,
          "jobTitle": clinic.jobTitle
        },
        "image": clinic.image,
        "priceRange": clinic.priceRange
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
            "name": "Tiene cura el tinnitus?",
            "acceptedAnswer": { "@type": "Answer", "text": "Actualmente no existe una cura definitiva para todos los tipos de tinnitus. Sin embargo, existen estrategias de manejo muy efectivas que permiten reducir significativamente la percepcion y la molestia asociada. Muchos pacientes logran habituarse al tinnitus hasta el punto de que deja de interferir con su vida cotidiana." }
          },
          {
            "@type": "Question",
            "name": "La fotobiomodulacion ayuda con el tinnitus?",
            "acceptedAnswer": { "@type": "Answer", "text": "La fotobiomodulacion es un enfoque complementario prometedor. Algunos estudios sugieren que puede contribuir a mejorar la funcion coclear y reducir la percepcion del tinnitus en ciertos pacientes. Se utiliza como parte de un plan de manejo integral." }
          },
          {
            "@type": "Question",
            "name": "Necesito una audiometria antes del tratamiento?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, la evaluacion audiologica es un paso fundamental antes de iniciar cualquier plan de manejo del tinnitus. La audiometria permite identificar perdida auditiva asociada, determinar las caracteristicas del tinnitus y descartar condiciones que requieran derivacion medica." }
          },
          {
            "@type": "Question",
            "name": "Cuantas sesiones se necesitan para manejar el tinnitus?",
            "acceptedAnswer": { "@type": "Answer", "text": "El numero de sesiones varia segun cada paciente. Generalmente incluye una evaluacion inicial exhaustiva, seguida de sesiones de consejeria y terapia que pueden extenderse entre 4 y 12 sesiones. Los enfoques de habituacion requieren seguimiento mas prolongado." }
          },
          {
            "@type": "Question",
            "name": "El estres empeora el tinnitus?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, existe una relacion bidireccional entre el estres y el tinnitus. El estres puede intensificar la percepcion del tinnitus, y a su vez, el tinnitus puede generar estres adicional. El manejo incluye tecnicas de relajacion y estrategias de control del estres." }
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
          { "@type": "ListItem", "position": 2, "name": "Concepcion", "item": "https://fonocaroh.com/concepcion" },
          { "@type": "ListItem", "position": 3, "name": "Tinnitus", "item": pageUrl }
        ]
      })
    }
  ]
})
</script>


