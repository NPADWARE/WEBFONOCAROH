<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section Internacional -->
    <section class="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <!-- Left Content Column -->
          <div class="relative z-10 space-y-8">
            <!-- Main Headline -->
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Formacion Internacional
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">en Fonoaudiologia</span>
            </h1>

            <!-- Subheadline -->
            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Ponencias, cursos presenciales y congresos en Argentina, Peru y Chile.
              Formacion especializada en laserterapia, neurorehabilitacion y fonoaudiologia clinica.
            </p>

            <!-- Stats Inline -->
            <div class="flex flex-wrap gap-6 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">{{ uniqueCountries }}</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Paises</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">{{ publishedEvents.length }}</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Eventos</div>
                </div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a v-if="publishedPastEvents.length > 0" href="#eventos-realizados"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Ver Eventos Realizados
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <!-- Right Image Column -->
          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-pink-600/10 via-purple-600/5 to-pink-600/10"></div>
              <NuxtImg
                src="/img/docentes/carolina/carolina-henriquez-hero.jpeg"
                alt="Carolina Henriquez presentando en evento internacional de fonoaudiologia en Peru"
                class="w-full h-full object-cover"
                format="webp"
                loading="eager"
                width="600"
                height="750"
              />
            </div>
          </div>

        </div>
      </div>

      <!-- Subtle background pattern -->
      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0f4c81 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Proximos Eventos -->
    <section v-if="publishedUpcomingEvents.length > 0" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-green-50 text-green-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            Proximos Eventos
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Eventos
            <span class="block text-green-700">Programados</span>
          </h2>
        </div>

        <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          <div v-for="event in publishedUpcomingEvents" :key="event.id"
            class="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-200 ring-2 ring-green-200">
            <div class="relative aspect-[16/10] overflow-hidden">
              <NuxtImg v-if="event.imageUrl"
                :src="event.imageUrl"
                :alt="event.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                format="webp"
                loading="lazy"
                width="640"
                height="400"
              />
              <div v-else class="w-full h-full bg-gradient-to-br from-green-50 to-teal-50 flex flex-col items-center justify-center p-6 text-center">
                <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg class="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <span class="text-sm font-semibold text-green-700">{{ event.location?.city }}, {{ event.location?.country }}</span>
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                <span class="inline-block px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full uppercase tracking-wide">
                  Proximo
                </span>
                <span class="inline-block px-3 py-1 bg-slate-800/70 text-white text-xs font-semibold rounded-full">
                  {{ event.location?.country }}
                </span>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-slate-900 mb-2">{{ event.title }}</h3>
              <p class="text-slate-600 text-sm leading-relaxed">{{ event.description }}</p>
              <div class="mt-3 text-xs text-slate-400 font-medium uppercase tracking-wide">
                {{ event.role }} - {{ formatEventDate(event) }}
              </div>
              <a v-if="event.contactLink" :href="event.contactLink" target="_blank" rel="noopener noreferrer"
                class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700">
                Mas informacion
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Eventos Realizados -->
    <section id="eventos-realizados" class="py-32 bg-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-purple-50 text-purple-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            Trayectoria Internacional
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Eventos Realizados
            <span class="block text-deep-blue-800">en Latinoamerica</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Participacion como ponente invitada y docente en eventos de formacion profesional en fonoaudiologia, laserterapia y neurorehabilitacion.
          </p>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p class="mt-4 text-slate-500">Cargando eventos...</p>
        </div>

        <div v-else-if="publishedPastEvents.length > 0" class="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          <div v-for="event in publishedPastEvents" :key="event.id"
            class="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-200">
            <div class="relative aspect-[16/10] overflow-hidden">
              <NuxtImg v-if="event.imageUrl"
                :src="event.imageUrl"
                :alt="event.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                format="webp"
                loading="lazy"
                width="640"
                height="400"
              />
              <div v-else class="w-full h-full bg-gradient-to-br from-teal-50 to-purple-50 flex flex-col items-center justify-center p-6 text-center group-hover:scale-105 transition-transform duration-300">
                <div class="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                  <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <span class="text-sm font-semibold text-teal-700">{{ event.location?.city }}, {{ event.location?.country }}</span>
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                <span class="inline-block px-3 py-1 bg-pink-500 text-white text-xs font-semibold rounded-full uppercase tracking-wide">
                  {{ event.location?.country }}
                </span>
                <span class="inline-block px-3 py-1 bg-slate-800/70 text-white text-xs font-semibold rounded-full">
                  {{ formatEventDate(event) }}
                </span>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-slate-900 mb-2">{{ event.title }}</h3>
              <p class="text-slate-600 text-sm leading-relaxed">{{ event.description }}</p>
              <div class="mt-3 text-xs text-slate-400 font-medium uppercase tracking-wide">{{ event.role }}</div>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-12">
          <p class="text-slate-500">No hay eventos realizados por mostrar.</p>
        </div>
      </div>
    </section>

    <!-- Invita a FONOCAROH -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Para Organizaciones</span>
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              Invita a FONOCAROH
              <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">a tu Evento</span>
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Si representas una institucion educativa, asociacion profesional u organizacion de salud y deseas organizar un evento con Carolina Henriquez, contactanos.
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="bg-slate-50 rounded-xl p-6 border border-slate-200 text-center">
              <div class="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Ponencias</h3>
              <p class="text-sm text-slate-600">Conferencias en congresos y seminarios sobre laserterapia, disfagia y neurorehabilitacion.</p>
            </div>

            <div class="bg-slate-50 rounded-xl p-6 border border-slate-200 text-center">
              <div class="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Cursos Presenciales</h3>
              <p class="text-sm text-slate-600">Formacion teorico-practica intensiva con casos clinicos reales y practica supervisada.</p>
            </div>

            <div class="bg-slate-50 rounded-xl p-6 border border-slate-200 text-center">
              <div class="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Workshops</h3>
              <p class="text-sm text-slate-600">Talleres practicos de fotobiomodulacion y tecnicas avanzadas en rehabilitacion.</p>
            </div>
          </div>

          <!-- CTA -->
          <div class="text-center">
            <a href="https://wa.me/56942614585?text=Hola!%20Represento%20a%20una%20organizaci%C3%B3n%20y%20nos%20gustar%C3%ADa%20invitar%20a%20FONOCAROH%20a%20un%20evento.%20%C2%BFPodr%C3%ADamos%20coordinar%3F"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:shadow-pink-500/30 hover:-translate-y-1">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Coordinar Evento
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action Final -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20"></div>

      <div class="relative z-10 container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
            Quieres asistir a nuestros eventos?
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mt-2">Contactanos</span>
          </h2>
          <p class="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-12">
            Mantente informado sobre nuestros proximos cursos y congresos internacionales en Argentina, Peru y toda Latinoamerica.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="https://wa.me/56942614585?text=Hola!%20Quiero%20recibir%20informaci%C3%B3n%20sobre%20los%20pr%C3%B3ximos%20eventos%20internacionales%20de%20FONOCAROH."
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:shadow-pink-500/30">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Solicitar Informacion
              <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Subtle grid pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
import { Timestamp } from 'firebase/firestore'
import { onMounted } from 'vue'

const {
  events: allEvents,
  loading,
  loadEvents,
  upcomingEvents,
  pastEvents,
  isUpcoming,
  formatEventDate,
  getEventDate
} = useEvents()

// Load only published events on client-side
onMounted(() => {
  loadEvents({ published: true })
})

// Published events separated by status
const publishedEvents = computed(() => allEvents.value.filter(e => e.published))
const publishedUpcomingEvents = computed(() => upcomingEvents.value.filter(e => e.published))
const publishedPastEvents = computed(() => pastEvents.value.filter(e => e.published))

const uniqueCountries = computed(() => {
  const countries = new Set(publishedEvents.value.map(e => e.location?.country).filter(Boolean))
  return countries.size
})

// Dynamic structured data
const structuredData = computed(() => {
  const eventSchemas = publishedEvents.value.map(event => {
    const startDate = getEventDate(event)
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": event.title,
      "description": event.description,
      "startDate": startDate.toISOString().split('T')[0],
      ...(event.dates?.endDate && {
        "endDate": (event.dates.endDate instanceof Timestamp
          ? event.dates.endDate.toDate()
          : new Date(event.dates.endDate)
        ).toISOString().split('T')[0]
      }),
      "eventStatus": isUpcoming(event)
        ? "https://schema.org/EventScheduled"
        : "https://schema.org/EventMovedOnline",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@type": "Place",
        "name": event.location?.city || '',
        "address": {
          "@type": "PostalAddress",
          "addressLocality": event.location?.city || '',
          "addressCountry": event.location?.country || ''
        }
      },
      "organizer": {
        "@type": "Organization",
        "name": event.organizer
      },
      "performer": {
        "@type": "Person",
        "name": "Carolina Henriquez O.",
        "jobTitle": event.role
      },
      ...(event.imageUrl && { "image": event.imageUrl })
    }
  })

  return eventSchemas
})

// SEO Meta Tags
useSeoMeta({
  title: 'Formacion Internacional en Fonoaudiologia - Cursos en Argentina y Peru | FONOCAROH',
  description: 'Cursos presenciales y ponencias internacionales de Carolina Henriquez en Argentina y Peru. Laserterapia, disfagia y neurorehabilitacion.',
  keywords: 'fonoaudiologia internacional, congreso latinoamericano fonoaudiologia, laserterapia fonoaudiologia Argentina, curso presencial Buenos Aires, Carolina Henriquez ponente',
  ogTitle: 'Formacion Internacional en Fonoaudiologia - FONOCAROH',
  ogDescription: 'Cursos presenciales y congresos internacionales en Argentina y Peru. Laserterapia, disfagia y neurorehabilitacion con Carolina Henriquez.',
  ogImage: '/img/internacional/ponencia-argentina-2026.png',
  ogUrl: 'https://fonocaroh.com/internacional',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/internacional' }
  ],
  script: [
    // Dynamic event schemas
    ...structuredData.value.map(schema => ({
      type: 'application/ld+json',
      children: JSON.stringify(schema)
    })),
    // BreadcrumbList
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Inicio",
            "item": "https://fonocaroh.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Internacional",
            "item": "https://fonocaroh.com/internacional"
          }
        ]
      })
    }
  ]
})
</script>
