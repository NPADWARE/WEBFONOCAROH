<template>
  <div class="libro-landing font-open-sans">

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- HERO — Dark editorial with photon light rays               -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section class="relative min-h-screen flex items-center overflow-hidden bg-[#0a0f1a]">
      <!-- Animated light rays -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="light-ray light-ray--1"></div>
        <div class="light-ray light-ray--2"></div>
        <div class="light-ray light-ray--3"></div>
        <div class="light-ray light-ray--4"></div>
        <!-- Particle dots -->
        <div class="photon-field">
          <span v-for="(p, i) in photons" :key="i" class="photon" :style="{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration }"></span>
        </div>
      </div>

      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-b from-[#0a0f1a]/60 via-transparent to-[#0a0f1a]"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <!-- Left content -->
          <div class="order-2 lg:order-1">
            <!-- Badge -->
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-amber-400/5 mb-4 hero-fade hero-fade--1">
              <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span class="text-amber-300 text-sm font-medium tracking-wider uppercase font-open-sans">Preventa — Disponible el 1 de octubre de 2026</span>
            </div>

            <h1 class="font-montserrat text-[2rem] sm:text-5xl md:text-6xl lg:text-4xl xl:text-5xl leading-[1.05] sm:leading-[0.95] tracking-tight text-white mb-6 hero-fade hero-fade--2 break-words">
              Fotobiomodulación
              <span class="block text-amber-400">en Fonoaudiología</span>
            </h1>

            <p class="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl mb-4 font-open-sans hero-fade hero-fade--3">
              Evidencia científica, protocolos clínicos y aplicaciones prácticas
              para integrar la terapia de luz en tu ejercicio profesional.
            </p>

            <p class="flex items-center gap-2 text-amber-300/90 text-sm font-open-sans font-semibold mb-8 hero-fade hero-fade--3">
              <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              Estás comprando en preventa. El libro estará disponible el 1 de octubre de 2026.
            </p>

            <!-- Stats row -->
            <div class="flex flex-wrap gap-8 mb-10 hero-fade hero-fade--4">
              <div>
                <div class="text-3xl font-montserrat font-bold text-white">8</div>
                <div class="text-sm text-gray-400 font-open-sans">Capítulos</div>
              </div>
              <div class="w-px bg-gray-700"></div>
              <div>
                <div class="text-3xl font-montserrat font-bold text-white">120+</div>
                <div class="text-sm text-gray-400 font-open-sans">Páginas</div>
              </div>
              <div class="w-px bg-gray-700"></div>
              <div>
                <div class="text-3xl font-montserrat font-bold text-white">80+</div>
                <div class="text-sm text-gray-400 font-open-sans">Referencias</div>
              </div>
            </div>

            <!-- CTAs -->
            <div class="flex flex-col sm:flex-row gap-4 hero-fade hero-fade--5">
              <button
                @click="scrollTo('formatos')"
                class="group relative px-8 py-4 bg-amber-400 text-[#0a0f1a] font-bold font-open-sans rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] hover:scale-[1.02]"
              >
                <span class="relative z-10 flex items-center justify-center gap-2">
                  Comprar ebook digital
                  <svg class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </span>
              </button>
              <button
                @click="scrollTo('contenido')"
                class="px-8 py-4 border border-gray-600 text-gray-300 font-open-sans font-semibold rounded-xl hover:border-amber-400/50 hover:text-amber-300 transition-all duration-300"
              >
                Ver Contenido
              </button>
            </div>
          </div>

          <!-- Right — Book visual -->
          <div class="order-1 lg:order-2 flex justify-center hero-fade hero-fade--3">
            <div class="book-wrapper">
              <!-- Glow behind book -->
              <div class="absolute inset-0 bg-amber-400/20 rounded-3xl blur-[80px] scale-75"></div>
              <!-- Book mockup with real cover -->
              <div class="book-3d relative">
                <div class="book-cover">
                  <img
                    src="/img/cursos/fotobiomodulacion/libro-portada.jpg"
                    alt="Portada del libro Fotobiomodulación en Fonoaudiología por Carolina Henríquez"
                    class="w-full h-full object-cover rounded-2xl"
                    loading="eager"
                    fetchpriority="high"
                  />
                </div>
                <!-- Book spine shadow -->
                <div class="book-spine"></div>
                <!-- Book pages -->
                <div class="book-pages"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator (oculto en mobile: el hero ya no cabe en 100vh y se solapa con el CTA) -->
      <div class="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-gray-500 hero-fade hero-fade--5">
        <span class="text-xs font-open-sans tracking-widest uppercase">Descubre más</span>
        <div class="w-5 h-8 border border-gray-600 rounded-full flex justify-center pt-1.5">
          <div class="w-1 h-2 bg-amber-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- ¿PARA QUIÉN ES ESTE LIBRO?                                 -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section class="relative py-24 bg-[#f8f6f1]">
      <!-- Subtle texture overlay -->
      <div class="absolute inset-0 opacity-[0.03]" style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23000&quot; fill-opacity=&quot;1&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>

      <div class="relative max-w-6xl mx-auto px-6">
        <div class="text-center mb-16">
          <span class="inline-block text-amber-600 text-sm font-open-sans font-semibold uppercase tracking-[0.2em] mb-4">Audiencia</span>
          <h2 class="font-montserrat text-4xl lg:text-5xl text-[#1a1a2e] mb-6">¿Para quién es este libro?</h2>
          <p class="text-gray-600 font-open-sans text-lg max-w-2xl mx-auto">
            Diseñado para profesionales que quieren fundamentar su práctica clínica con evidencia
            y protocolos reproducibles.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1 -->
          <div class="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-amber-200 transition-all duration-500 hover:-translate-y-1">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <svg class="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg>
            </div>
            <h3 class="font-montserrat text-xl text-[#1a1a2e] mb-3">Estudiantes de Fonoaudiología</h3>
            <p class="text-gray-500 font-open-sans leading-relaxed text-sm">
              Accede a una base sólida de conocimientos en fotobiomodulación desde la formación académica.
              Diferénciate con competencias que aún no se enseñan en la mayoría de las universidades.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-amber-200 transition-all duration-500 hover:-translate-y-1">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <svg class="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
            </div>
            <h3 class="font-montserrat text-xl text-[#1a1a2e] mb-3">Clínicos en Ejercicio</h3>
            <p class="text-gray-500 font-open-sans leading-relaxed text-sm">
              Protocolos listos para aplicar en consulta. Parámetros de dosificación, longitudes de onda,
              tiempos de exposición y criterios de selección de pacientes.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-amber-200 transition-all duration-500 hover:-translate-y-1">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <svg class="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
            </div>
            <h3 class="font-montserrat text-xl text-[#1a1a2e] mb-3">Investigadores</h3>
            <p class="text-gray-500 font-open-sans leading-relaxed text-sm">
              Revisión exhaustiva de la literatura, análisis de mecanismos de acción y
              líneas de investigación abiertas para proyectos académicos y tesis.
            </p>
          </div>
        </div>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- CONTENIDO DEL LIBRO                                        -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section id="contenido" class="relative py-24 bg-[#0e1525]">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.05),_transparent_70%)]"></div>

      <div class="relative max-w-6xl mx-auto px-6">
        <div class="text-center mb-16">
          <span class="inline-block text-amber-400 text-sm font-open-sans font-semibold uppercase tracking-[0.2em] mb-4">Índice</span>
          <h2 class="font-montserrat text-4xl lg:text-5xl text-white mb-6">Contenido del Libro</h2>
          <p class="text-gray-400 font-open-sans text-lg max-w-2xl mx-auto">
            Cada capítulo combina fundamentación teórica con aplicación práctica directa.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            v-for="(chapter, i) in chapters"
            :key="i"
            class="group flex gap-5 p-6 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-amber-400/[0.05] hover:border-amber-400/20 transition-all duration-400"
          >
            <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-amber-400/10 flex items-center justify-center">
              <span class="font-montserrat text-lg text-amber-400 font-bold">{{ String(i + 1).padStart(2, '0') }}</span>
            </div>
            <div>
              <h3 class="font-montserrat text-lg text-white mb-1 group-hover:text-amber-300 transition-colors">{{ chapter.title }}</h3>
              <p class="text-gray-500 font-open-sans text-sm leading-relaxed">{{ chapter.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- ¿QUÉ ENCONTRARÁS? — Features strip                        -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section class="py-24 bg-[#f8f6f1]">
      <div class="max-w-6xl mx-auto px-6">
        <div class="text-center mb-16">
          <span class="inline-block text-amber-600 text-sm font-open-sans font-semibold uppercase tracking-[0.2em] mb-4">Diferencial</span>
          <h2 class="font-montserrat text-4xl lg:text-5xl text-[#1a1a2e] mb-6">¿Qué hace único a este libro?</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Basado en Evidencia -->
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#1a1a2e] flex items-center justify-center">
              <svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </div>
            <h3 class="font-montserrat text-lg text-[#1a1a2e] mb-2">Basado en Evidencia</h3>
            <p class="text-gray-500 font-open-sans text-sm leading-relaxed">Cada capítulo referencia literatura científica actualizada y revisada por pares.</p>
          </div>
          <!-- Protocolos Listos -->
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#1a1a2e] flex items-center justify-center">
              <svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
            </div>
            <h3 class="font-montserrat text-lg text-[#1a1a2e] mb-2">Protocolos Listos</h3>
            <p class="text-gray-500 font-open-sans text-sm leading-relaxed">Parámetros de dosificación, diagramas de aplicación y flujos clínicos reproducibles.</p>
          </div>
          <!-- Casos Clínicos Reales -->
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#1a1a2e] flex items-center justify-center">
              <svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            </div>
            <h3 class="font-montserrat text-lg text-[#1a1a2e] mb-2">Casos Clínicos Reales</h3>
            <p class="text-gray-500 font-open-sans text-sm leading-relaxed">Análisis de casos con resultados documentados y reflexión clínica paso a paso.</p>
          </div>
          <!-- Contenido Actualizado -->
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#1a1a2e] flex items-center justify-center">
              <svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            </div>
            <h3 class="font-montserrat text-lg text-[#1a1a2e] mb-2">Contenido Actualizado</h3>
            <p class="text-gray-500 font-open-sans text-sm leading-relaxed">Revisión 2026 con los últimos avances y publicaciones del campo.</p>
          </div>
        </div>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- SOBRE LA AUTORA                                            -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section class="py-24 bg-white">
      <div class="max-w-6xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <!-- Image -->
          <div class="lg:col-span-2 flex justify-center">
            <div class="relative">
              <div class="absolute -inset-4 bg-amber-400/10 rounded-3xl rotate-3"></div>
              <div class="relative w-72 h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f3460] flex items-center justify-center">
                <img
                  src="/img/docentes/carolina/carolina-henriquez-hero.jpeg"
                  alt="Carolina Henríquez - Autora"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <!-- Bio -->
          <div class="lg:col-span-3">
            <span class="inline-block text-amber-600 text-sm font-open-sans font-semibold uppercase tracking-[0.2em] mb-4">La Autora</span>
            <h2 class="font-montserrat text-4xl lg:text-5xl text-[#1a1a2e] mb-6">Carolina Henríquez</h2>
            <div class="space-y-4 text-gray-600 font-open-sans leading-relaxed">
              <p>
                Fonoaudióloga especializada en neurorehabilitación con más de 13 años de experiencia clínica.
                Pionera en la integración de fotobiomodulación en fonoaudiología en Latinoamérica.
              </p>
              <p>
                Fundadora de <strong class="text-[#1a1a2e]">FONOCAROH</strong>, plataforma de referencia en formación
                de excelencia para profesionales de la salud. Ha formado a cientos de fonoaudiólogos en el uso
                clínico de terapia de luz basada en evidencia.
              </p>
            </div>
            <!-- Credentials -->
            <div class="flex flex-wrap gap-3 mt-8">
              <span class="px-4 py-2 bg-[#f8f6f1] rounded-full text-sm font-open-sans font-medium text-[#1a1a2e]">Neurorehabilitación</span>
              <span class="px-4 py-2 bg-[#f8f6f1] rounded-full text-sm font-open-sans font-medium text-[#1a1a2e]">Fotobiomodulación</span>
              <span class="px-4 py-2 bg-[#f8f6f1] rounded-full text-sm font-open-sans font-medium text-[#1a1a2e]">Disfagia</span>
              <span class="px-4 py-2 bg-[#f8f6f1] rounded-full text-sm font-open-sans font-medium text-[#1a1a2e]">Docencia Clínica</span>
              <span class="px-4 py-2 bg-[#f8f6f1] rounded-full text-sm font-open-sans font-medium text-[#1a1a2e]">+13 años experiencia</span>
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- EDICIÓN DIGITAL Y PRECIO                                   -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section id="formatos" class="relative py-24 bg-[#0e1525]">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(251,191,36,0.04),_transparent_60%)]"></div>

      <div class="relative max-w-5xl mx-auto px-6">
        <div class="text-center mb-6">
          <span class="inline-block text-amber-400 text-sm font-open-sans font-semibold uppercase tracking-[0.2em] mb-4">Preventa</span>
          <h2 class="font-montserrat text-4xl lg:text-5xl text-white mb-6">Adquiere tu ebook digital</h2>
          <p class="text-gray-400 font-open-sans text-lg max-w-2xl mx-auto">
            Compra hoy a precio de preventa y recibe acceso al libro el
            <strong class="text-white">1 de octubre de 2026</strong>.
          </p>
        </div>

        <!-- Preventa info banner -->
        <div class="flex items-center justify-center gap-3 mb-16 px-6 py-4 rounded-xl bg-amber-400/[0.08] border border-amber-400/20 max-w-2xl mx-auto">
          <svg class="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <p class="text-amber-300/80 font-open-sans text-sm text-center">
            Esto es una <strong class="text-amber-300">preventa</strong>: tu compra se procesa hoy, pero recibirás acceso al libro recién el <strong class="text-amber-300">1 de octubre de 2026</strong>. El precio sube a <strong class="text-amber-300">$55.000 CLP</strong> tras el lanzamiento.
          </p>
        </div>

        <div class="max-w-xl mx-auto">
          <!-- Digital -->
          <div class="relative group rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-amber-400/30 transition-all duration-500">
            <!-- Preventa badge -->
            <div class="absolute -top-3 left-6 px-4 py-1 bg-white/10 text-amber-300 text-xs font-open-sans font-bold rounded-full uppercase tracking-wider border border-white/10">
              Preventa Digital
            </div>
            <div class="flex items-center gap-3 mb-6 mt-2">
              <div class="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center">
                <svg class="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <h3 class="font-montserrat text-xl text-white">Digital</h3>
                <p class="text-gray-500 text-sm font-open-sans">Lectura mediante el lector de libros de Sinaptya</p>
              </div>
            </div>
            <ul class="space-y-3 mb-8">
              <li class="flex items-start gap-3 text-gray-400 text-sm font-open-sans">
                <svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Acceso completo desde el 1 de octubre de 2026
              </li>
              <li class="flex items-start gap-3 text-gray-400 text-sm font-open-sans">
                <svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Lectura mediante el lector de libros de Sinaptya desde cualquier dispositivo
              </li>
              <li class="flex items-start gap-3 text-gray-400 text-sm font-open-sans">
                <svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Acceso digital protegido y actualizaciones incluidas
              </li>
              <li class="flex items-start gap-3 text-gray-400 text-sm font-open-sans">
                <svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Búsqueda y marcadores inteligentes
              </li>
            </ul>
            <div class="mb-6">
              <div class="flex items-baseline gap-3">
                <span class="text-3xl font-montserrat font-bold text-white">$35.000</span>
                <span class="text-lg text-gray-500 line-through font-open-sans">$55.000</span>
              </div>
              <span class="text-amber-400 text-sm font-open-sans font-semibold">Precio de preventa — disponible el 1 de octubre de 2026</span>
            </div>
            <button
              @click="handleDigitalPurchase()"
              class="w-full py-3.5 rounded-xl bg-amber-400 text-[#0a0f1a] font-open-sans font-bold hover:shadow-[0_0_30px_rgba(251,191,36,0.3)] hover:scale-[1.02] transition-all duration-300"
            >
              Comprar Preventa Digital
            </button>
          </div>
        </div>

        <!-- Trust note -->
        <p class="text-center text-gray-500 font-open-sans text-xs mt-8">
          Pago seguro. Recibirás un correo de confirmación con los detalles de tu preventa.
        </p>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- LECTOR SINAPTYA                                            -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section id="lector-sinaptya" class="relative py-24 bg-[#063f3a] overflow-hidden">
      <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#b9ff4a]/15 blur-3xl"></div>
      <div class="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#36c9a1]/15 blur-3xl"></div>

      <div class="relative max-w-6xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
          <div class="relative mx-auto w-full max-w-sm">
            <div class="absolute inset-3 rounded-[2rem] bg-[#012c2a]/80 rotate-2 shadow-2xl"></div>
            <div class="relative rounded-[2rem] bg-[#0b514b] border border-[#36c9a1]/40 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
              <div class="flex items-center justify-between mb-10">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#b9ff4a] to-[#36c9a1] flex items-center justify-center text-[#063f3a] shadow-[0_8px_24px_rgba(185,255,74,0.2)]">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 5.8A2.8 2.8 0 017.8 3H12v15H7.8A2.8 2.8 0 015 15.2V5.8zM19 5.8A2.8 2.8 0 0016.2 3H12v15h4.2a2.8 2.8 0 002.8-2.8V5.8zM8 7h1.5M14.5 7H16"/></svg>
                  </div>
                  <div>
                    <p class="font-montserrat font-bold text-white">Sinaptya</p>
                    <p class="text-xs text-[#a8d8cf] font-open-sans">Lector de libros</p>
                  </div>
                </div>
                <span class="w-2.5 h-2.5 rounded-full bg-[#b9ff4a] shadow-[0_0_12px_rgba(185,255,74,0.7)]" aria-label="Acceso digital"></span>
              </div>

              <div class="space-y-4">
                <div class="h-3 w-2/3 rounded-full bg-white/20"></div>
                <div class="h-3 w-full rounded-full bg-white/10"></div>
                <div class="h-3 w-5/6 rounded-full bg-white/10"></div>
                <div class="h-24 rounded-2xl bg-[#b9ff4a]/15 border border-[#b9ff4a]/40 flex items-center justify-center mt-8">
                  <span class="font-montserrat text-sm font-bold text-[#b9ff4a]">Tu libro, dentro de Sinaptya</span>
                </div>
              </div>

              <div class="flex items-center gap-2 mt-8 text-xs text-[#a8d8cf] font-open-sans">
                <svg class="w-4 h-4 text-[#b9ff4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span class="text-[#d7eee9]">Acceso digital protegido</span>
              </div>
            </div>
          </div>

          <div>
            <span class="inline-block text-[#b9ff4a] text-sm font-open-sans font-bold uppercase tracking-[0.2em] mb-4">Tu acceso digital</span>
            <h2 class="font-montserrat text-4xl lg:text-5xl text-white mb-6 leading-tight">Lee el libro en el lector de Sinaptya</h2>
            <p class="text-lg text-[#d7eee9] font-open-sans leading-relaxed mb-8">
              La edición digital de <strong>Fotobiomodulación en Fonoaudiología</strong> estará disponible dentro del lector de libros de Sinaptya. Después de tu compra, recibirás las instrucciones de acceso cuando el libro esté habilitado.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div class="rounded-2xl bg-[#0b514b] border border-[#36c9a1]/30 p-5">
                <div class="w-10 h-10 rounded-xl bg-[#b9ff4a]/15 border border-[#b9ff4a]/25 flex items-center justify-center mb-4">
                  <svg class="w-5 h-5 text-[#b9ff4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="9" height="18" rx="2" stroke-width="1.8"/><path stroke-width="1.8" stroke-linecap="round" d="M7 6h3M8 18h1M16 7h3a1 1 0 011 1v8a1 1 0 01-1 1h-3a1 1 0 01-1-1V8a1 1 0 011-1z"/></svg>
                </div>
                <h3 class="font-montserrat font-bold text-white mb-2">Acceso desde tus dispositivos</h3>
                <p class="text-sm text-[#b8d9d3] font-open-sans leading-relaxed">Lee tu libro desde el entorno digital de Sinaptya.</p>
              </div>
              <div class="rounded-2xl bg-[#0b514b] border border-[#36c9a1]/30 p-5">
                <div class="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center mb-4">
                  <svg class="w-5 h-5 text-indigo-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 12c0 5.591 3.824 10.29 9 11.622C17.176 22.29 21 17.591 21 12c0-1.407-.242-2.758-.684-4.016z"/></svg>
                </div>
                <h3 class="font-montserrat font-bold text-white mb-2">Contenido protegido</h3>
                <p class="text-sm text-[#b8d9d3] font-open-sans leading-relaxed">Tu acceso queda asociado a la modalidad digital de tu compra.</p>
              </div>
            </div>

            <p class="text-sm text-[#a8d8cf] font-open-sans">El acceso digital se habilitará el 1 de octubre de 2026, según las condiciones de la preventa.</p>
          </div>
        </div>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- CTA FINAL — Preventa                                       -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <section id="registro" class="relative py-24 bg-[#0a0f1a] overflow-hidden">
      <!-- Ambient glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-400/[0.06] rounded-full blur-[120px]"></div>

      <div class="relative max-w-2xl mx-auto px-6 text-center">
        <h2 class="font-montserrat text-4xl lg:text-5xl text-white mb-6">
          Adquiere tu ebook digital al mejor precio
        </h2>
        <p class="text-gray-400 font-open-sans text-lg mb-4 max-w-xl mx-auto">
          Compra la edición digital en preventa por <strong class="text-white">$35.000 CLP</strong> y accede al libro completo en Sinaptya
          el <strong class="text-white">1 de octubre de 2026</strong>. Después del lanzamiento el precio sube a $55.000.
        </p>
        <p class="text-amber-300/80 font-open-sans text-sm mb-10 max-w-md mx-auto">
          Es una preventa: el acceso se entrega el 1 de octubre de 2026, no de inmediato. Te notificaremos por correo cuando tu libro esté listo.
        </p>

        <!-- CTA buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button
            @click="handleDigitalPurchase()"
            class="px-8 py-4 bg-amber-400 text-[#0a0f1a] font-open-sans font-bold rounded-xl hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] hover:scale-[1.02] transition-all duration-300"
          >
            Preventa Digital — $35.000
          </button>
        </div>

        <p class="text-gray-600 font-open-sans text-xs">
          Pago seguro. Recibirás confirmación inmediata por correo electrónico.
        </p>
      </div>
    </section>


    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- FOOTER MINI                                                -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <footer class="py-8 bg-[#080c16] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="text-gray-600 font-open-sans text-sm">
          &copy; {{ new Date().getFullYear() }} FONOCAROH. Todos los derechos reservados.
        </div>
        <div class="flex gap-6">
          <NuxtLink to="/" class="text-gray-500 hover:text-amber-400 font-open-sans text-sm transition-colors">Inicio</NuxtLink>
          <NuxtLink to="/courses" class="text-gray-500 hover:text-amber-400 font-open-sans text-sm transition-colors">Formación</NuxtLink>
          <NuxtLink to="/contact" class="text-gray-500 hover:text-amber-400 font-open-sans text-sm transition-colors">Contacto</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>


<script setup lang="ts">
// ─── SEO ────────────────────────────────────────────────────────
useHead({
  title: 'Fotobiomodulación en Fonoaudiología — El Libro | FONOCAROH',
  meta: [
    { name: 'description', content: 'Libro de Fotobiomodulación en Fonoaudiología por Carolina Henríquez. Evidencia científica, protocolos clínicos y aplicaciones prácticas para profesionales. Preventa disponible, entrega el 1 de octubre de 2026.' },
    { property: 'og:title', content: 'Fotobiomodulación en Fonoaudiología — El Libro | FONOCAROH' },
    { property: 'og:description', content: 'Evidencia científica, protocolos clínicos y aplicaciones prácticas para integrar la terapia de luz en tu ejercicio profesional. Preventa desde $35.000 CLP, disponible el 1 de octubre de 2026.' },
    { property: 'og:type', content: 'product' },
    { property: 'og:url', content: 'https://fonocaroh.com/libro-fotobiomodulacion' },
    { name: 'keywords', content: 'fotobiomodulación, fonoaudiología, libro, protocolos clínicos, terapia de luz, Carolina Henríquez, FONOCAROH, evidencia científica, preventa' },
    { property: 'og:image', content: 'https://fonocaroh.com/img/cursos/fotobiomodulacion/libro-portada.jpg' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: 'https://fonocaroh.com/img/cursos/fotobiomodulacion/libro-portada.jpg' },
  ],
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/libro-fotobiomodulacion' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;600&display=swap' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Book',
        name: 'Fotobiomodulación en Fonoaudiología',
        description: 'Evidencia científica, protocolos clínicos y aplicaciones prácticas para integrar la terapia de luz en el ejercicio profesional fonoaudiológico.',
        author: {
          '@type': 'Person',
          name: 'Carolina Henríquez',
          jobTitle: 'Fonoaudióloga Especialista en Neurorehabilitación',
        },
        publisher: {
          '@type': 'Organization',
          name: 'FONOCAROH',
          url: 'https://fonocaroh.com',
        },
        numberOfPages: '120',
        inLanguage: 'es',
        bookFormat: 'https://schema.org/EBook',
        image: 'https://fonocaroh.com/img/cursos/fotobiomodulacion/libro-portada.jpg',
        offers: {
          '@type': 'Offer',
          price: '35000',
          priceCurrency: 'CLP',
          availability: 'https://schema.org/PreOrder',
          availabilityStarts: '2026-10-01',
          seller: { '@type': 'Organization', name: 'FONOCAROH' },
        },
      }),
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://fonocaroh.com' },
          { '@type': 'ListItem', position: 2, name: 'Formación', item: 'https://fonocaroh.com/courses' },
          { '@type': 'ListItem', position: 3, name: 'Libro Fotobiomodulación en Fonoaudiología', item: 'https://fonocaroh.com/libro-fotobiomodulacion' },
        ],
      }),
    },
  ],
})

// ─── PHOTON PARTICLES (precalculated to avoid SSR hydration mismatch) ───
const photons = Array.from({ length: 20 }, (_, i) => {
  // Deterministic distribution using index-based spread
  const seed = (i * 7 + 3) % 20
  return {
    left: `${(seed * 5 + 2.5) % 100}%`,
    top: `${(i * 13 + 7) % 100}%`,
    delay: `${(i * 0.3) % 6}s`,
    duration: `${3 + (i * 0.2) % 4}s`,
  }
})

// ─── DATA ───────────────────────────────────────────────────────
const chapters = [
  { title: 'Fundamentos Científicos de la Fotobiomodulación', desc: 'Mecanismos moleculares y celulares: de los fotones a la respuesta celular (cromóforos, mitocondrias, especies reactivas de oxígeno, factores de transcripción).' },
  { title: 'Dosimetría y Parámetros en Fotobiomodulación', desc: 'La diferencia entre el éxito y el fracaso terapéutico.' },
  { title: 'FBM en Motricidad Orofacial', desc: 'Protocolos clínicos para DTM, performance muscular y regeneración nerviosa.' },
  { title: 'FBM en Rehabilitación de la Deglución', desc: 'Disfagia, odinofagia, cáncer de cabeza y cuello, y control salival.' },
  { title: 'FBM en Terapia de Voz', desc: 'Optimización del rendimiento vocal y manejo de fatiga laríngea.' },
  { title: 'Neuromodulación Transcraneal (tPBM)', desc: 'Fotobiomodulación cerebral para ictus, afasia, neurodegeneración y TEA.' },
  { title: 'Bioseguridad y Contraindicaciones', desc: 'Práctica segura y responsable de la fotobiomodulación.' },
  { title: 'Implementación Clínica', desc: 'Del conocimiento a la práctica: integrando FBM en tu consulta.' },
]

// ─── COMPRA DIGITAL ─────────────────────────────────────────────
function handleDigitalPurchase() {
  window.open('https://sinaptya.com/checkout?type=ebook&ebookId=A6ju9qgmC5frdQToxIyP&modalidadId=digital', '_blank', 'noopener,noreferrer')
}

// ─── SCROLL ─────────────────────────────────────────────────────
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>


<style scoped>
/* ═══════════════════════════════════════════════════════════════ */
/* LIGHT RAYS — diagonal beams of amber light                      */
/* ═══════════════════════════════════════════════════════════════ */
.light-ray {
  position: absolute;
  width: 2px;
  height: 140%;
  background: linear-gradient(to bottom, transparent, rgba(251, 191, 36, 0.08), rgba(251, 191, 36, 0.15), rgba(251, 191, 36, 0.08), transparent);
  transform-origin: top center;
}
.light-ray--1 { left: 15%; transform: rotate(15deg); animation: ray-drift 8s ease-in-out infinite; }
.light-ray--2 { left: 40%; transform: rotate(-8deg); animation: ray-drift 10s ease-in-out infinite 2s; opacity: 0.6; }
.light-ray--3 { left: 65%; transform: rotate(12deg); animation: ray-drift 9s ease-in-out infinite 4s; opacity: 0.4; }
.light-ray--4 { left: 85%; transform: rotate(-5deg); animation: ray-drift 11s ease-in-out infinite 1s; opacity: 0.3; }

@keyframes ray-drift {
  0%, 100% { transform: rotate(var(--r, 15deg)) translateX(0); opacity: var(--o, 1); }
  50% { transform: rotate(var(--r, 15deg)) translateX(20px); opacity: calc(var(--o, 1) * 0.6); }
}
.light-ray--1 { --r: 15deg; --o: 1; }
.light-ray--2 { --r: -8deg; --o: 0.6; }
.light-ray--3 { --r: 12deg; --o: 0.4; }
.light-ray--4 { --r: -5deg; --o: 0.3; }

/* ═══════════════════════════════════════════════════════════════ */
/* PHOTON PARTICLES                                                */
/* ═══════════════════════════════════════════════════════════════ */
.photon-field {
  position: absolute;
  inset: 0;
}
.photon {
  position: absolute;
  width: 3px;
  height: 3px;
  background: rgba(251, 191, 36, 0.5);
  border-radius: 50%;
  animation: photon-float ease-in-out infinite;
  box-shadow: 0 0 6px rgba(251, 191, 36, 0.3);
}
@keyframes photon-float {
  0%, 100% { transform: translateY(0) scale(1); opacity: 0; }
  10% { opacity: 1; }
  50% { transform: translateY(-40px) scale(1.5); opacity: 0.8; }
  90% { opacity: 0; }
}

/* ═══════════════════════════════════════════════════════════════ */
/* HERO FADE-IN ANIMATIONS                                         */
/* ═══════════════════════════════════════════════════════════════ */
.hero-fade {
  opacity: 0;
  transform: translateY(24px);
  animation: hero-enter 0.8s ease-out forwards;
}
.hero-fade--1 { animation-delay: 0.1s; }
.hero-fade--2 { animation-delay: 0.25s; }
.hero-fade--3 { animation-delay: 0.4s; }
.hero-fade--4 { animation-delay: 0.55s; }
.hero-fade--5 { animation-delay: 0.7s; }

@keyframes hero-enter {
  to { opacity: 1; transform: translateY(0); }
}

/* ═══════════════════════════════════════════════════════════════ */
/* 3D BOOK                                                         */
/* ═══════════════════════════════════════════════════════════════ */
.book-wrapper {
  position: relative;
  perspective: 1200px;
}
.book-3d {
  width: 280px;
  height: 400px;
  transform: rotateY(-15deg) rotateX(3deg);
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}
.book-3d:hover {
  transform: rotateY(-5deg) rotateX(1deg);
}
.book-cover {
  position: absolute;
  inset: 0;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow:
    0 20px 60px rgba(0,0,0,0.5),
    0 0 40px rgba(251,191,36,0.1);
  transform: translateZ(12px);
}
.book-spine {
  position: absolute;
  left: -12px;
  top: 4px;
  width: 24px;
  height: calc(100% - 8px);
  background: linear-gradient(to right, #0f1a30, #16213e);
  transform: rotateY(90deg) translateZ(0px);
  transform-origin: right;
  border-radius: 2px 0 0 2px;
}
.book-pages {
  position: absolute;
  right: 2px;
  top: 6px;
  width: 22px;
  height: calc(100% - 12px);
  background: repeating-linear-gradient(
    to right,
    #f5f0e8, #f5f0e8 1px,
    #e8e4dc 1px, #e8e4dc 2px
  );
  transform: translateZ(-1px);
  border-radius: 0 2px 2px 0;
}

/* ═══════════════════════════════════════════════════════════════ */
/* RESPONSIVE                                                      */
/* ═══════════════════════════════════════════════════════════════ */
@media (max-width: 640px) {
  .book-3d {
    width: 220px;
    height: 320px;
    transform: rotateY(-10deg) rotateX(2deg);
  }
  .book-3d:hover {
    transform: rotateY(-3deg) rotateX(1deg);
  }
}
</style>



