<template>
  <div class="min-h-screen bg-[#080c14] font-sans text-[#f1f5f9]">

    <!-- ═══════════ NAVBAR ═══════════ -->
    <nav
      class="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.07] transition-all duration-300 backdrop-blur-xl"
      :class="isScrolled ? 'bg-[#080c14]/95' : 'bg-[#080c14]/80'"
    >
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[72px]">
        <NuxtLink to="/" class="flex items-center gap-2">
          <span class="font-space-grotesk font-bold text-base bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent">FONOCAROH</span>
          <span class="w-px h-[18px] bg-white/10"></span>
          <span class="font-space-mono text-[0.6rem] text-[#64748b] tracking-widest uppercase">NeuroLaserMap</span>
        </NuxtLink>

        <!-- Desktop Links -->
        <div class="hidden md:flex items-center gap-8">
          <a href="#programa" @click.prevent="scrollTo('programa')" class="text-sm text-[#94a3b8] hover:text-white transition-colors">Programa</a>
          <a href="#docentes" @click.prevent="scrollTo('docentes')" class="text-sm text-[#94a3b8] hover:text-white transition-colors">Docentes</a>
          <a href="#inscripcion" @click.prevent="scrollTo('inscripcion')" class="text-sm text-[#94a3b8] hover:text-white transition-colors">Inscripción</a>
          <a
            href="#inscripcion"
            @click.prevent="scrollTo('inscripcion')"
            class="text-[0.8rem] font-semibold px-6 py-2.5 rounded-lg bg-gradient-to-r from-pink-500 to-indigo-500 text-white hover:opacity-90 transition-opacity"
          >
            Reservar mi lugar
          </a>
        </div>

        <!-- Mobile Toggle -->
        <button class="md:hidden flex flex-col gap-[5px] p-2" @click="mobileOpen = !mobileOpen" aria-label="Menú">
          <span class="block w-[22px] h-[2px] bg-[#94a3b8] rounded transition-transform" :class="mobileOpen ? 'rotate-45 translate-y-[7px]' : ''"></span>
          <span class="block w-[22px] h-[2px] bg-[#94a3b8] rounded transition-opacity" :class="mobileOpen ? 'opacity-0' : ''"></span>
          <span class="block w-[22px] h-[2px] bg-[#94a3b8] rounded transition-transform" :class="mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''"></span>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="mobileOpen"
        class="md:hidden absolute top-[72px] left-0 right-0 bg-[#080c14]/98 backdrop-blur-xl border-b border-white/[0.07] p-6 flex flex-col gap-5"
      >
        <a href="#programa" @click.prevent="scrollTo('programa'); mobileOpen = false" class="text-[#94a3b8] hover:text-white transition-colors">Programa</a>
        <a href="#docentes" @click.prevent="scrollTo('docentes'); mobileOpen = false" class="text-[#94a3b8] hover:text-white transition-colors">Docentes</a>
        <a href="#inscripcion" @click.prevent="scrollTo('inscripcion'); mobileOpen = false" class="text-[#94a3b8] hover:text-white transition-colors">Inscripción</a>
        <a
          href="#inscripcion"
          @click.prevent="scrollTo('inscripcion'); mobileOpen = false"
          class="text-center font-semibold px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-indigo-500 text-white"
        >
          Reservar mi lugar
        </a>
      </div>
    </nav>

    <!-- ═══════════ HERO ═══════════ -->
    <section id="inicio" class="relative pt-[calc(72px+80px)] pb-20 lg:min-h-screen lg:flex lg:items-center overflow-hidden">
      <!-- Background Glows -->
      <div class="absolute top-[-200px] right-[-300px] w-[900px] h-[900px] bg-[radial-gradient(ellipse,rgba(99,102,241,0.06)_0%,transparent_70%)] pointer-events-none"></div>
      <div class="absolute top-[100px] left-[-200px] w-[600px] h-[600px] bg-[radial-gradient(ellipse,rgba(236,72,153,0.04)_0%,transparent_70%)] pointer-events-none"></div>

      <div class="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <!-- Eyebrow -->
        <div class="flex items-center gap-3 mb-5 reveal-el">
          <span class="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse"></span>
          <span class="font-space-mono text-[0.65rem] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#a5b4fc] break-words">19 · 20 · 21 de Noviembre 2026 · Online en vivo & Presencial</span>
        </div>

        <!-- Certification headline -->
        <p class="font-space-grotesk text-[clamp(1.1rem,2.5vw,1.4rem)] font-semibold bg-gradient-to-r from-pink-500 to-indigo-500 bg-clip-text text-transparent mb-6 reveal-el overflow-wrap-anywhere" style="transition-delay:.05s; overflow-wrap: anywhere; word-break: break-word; hyphens: auto;">
          Certificación interdisciplinaria en neurofotobiomodulación clínica multidisciplinaria.
        </p>

        <!-- Title -->
        <h1 class="font-space-grotesk text-[clamp(1.75rem,5.5vw,3.6rem)] font-bold leading-[1.1] max-w-[860px] mb-6 reveal-el" style="transition-delay:.1s; overflow-wrap: anywhere; word-break: break-word; hyphens: auto;">
          La primera inmersión clínica donde la neurofotobiomodulación
          <span class="bg-gradient-to-r from-pink-500 to-indigo-500 bg-clip-text text-transparent">se convierte en protocolo.</span>
        </h1>

        <!-- Subtitle -->
        <p class="text-[#94a3b8] text-base font-light max-w-[620px] leading-relaxed mb-12 reveal-el" style="transition-delay:.2s">
          Tres días de formación intensiva basada en evidencia científica con los dos mayores referentes de fotobiomodulación en Chile y Latinoamérica. Protocolos actualizados, aplicación transcraneal, certificación interdisciplinaria, <strong class="text-white font-medium">casco Butterfly, protocolos de uso y envío incluido</strong> a toda Latinoamérica y Europa.
        </p>

        <!-- Countdown Timer -->
        <div class="flex flex-wrap gap-3 mb-8 reveal-el" style="transition-delay:.3s">
          <div v-for="(unit, i) in countdownUnits" :key="i" class="relative bg-[#0f1520] border border-white/10 rounded-xl px-5 sm:px-6 py-4 sm:py-5 min-w-[80px] sm:min-w-[90px] text-center overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500 to-indigo-500 opacity-50"></div>
            <div class="absolute top-0 left-1/2 -translate-x-1/2 w-2/5 h-px bg-[#a5b4fc] opacity-30 blur-[1px]"></div>
            <span class="font-space-mono text-[2rem] sm:text-[2.2rem] font-bold leading-none block tracking-tight">{{ unit.value }}</span>
            <span class="font-space-mono text-[0.6rem] tracking-[0.2em] uppercase text-[#64748b] mt-2 block">{{ unit.label }}</span>
          </div>
        </div>

        <!-- Progress Bar — Cupos Dinámicos -->
        <div class="max-w-[420px] mb-10 reveal-el" style="transition-delay:.3s">
          <div class="flex justify-between text-[0.78rem] text-[#94a3b8] mb-2">
            <span>
              <strong class="text-white cupos-pulse">{{ cuposLabel }}</strong> disponibles
            </span>
            <span class="font-space-mono" :class="progressTextColor">{{ progressPercent }}% completado</span>
          </div>
          <div class="h-1 bg-[#0f1520] rounded-full overflow-hidden relative">
            <div
              class="h-full rounded-full relative transition-all duration-700"
              :style="{ width: progressPercent + '%' }"
              :class="progressBarClass"
            >
              <span class="absolute right-0 top-[-3px] w-2 h-2 rounded-full shadow-[0_0_12px_rgba(236,72,153,0.4)]" :class="progressDotColor"></span>
            </div>
          </div>
        </div>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-4 reveal-el" style="transition-delay:.4s">
          <div class="flex flex-col items-start gap-2">
            <a
              href="#inscripcion"
              @click.prevent="scrollTo('inscripcion')"
              class="inline-flex items-center justify-center gap-3 px-5 sm:px-8 py-4 rounded-xl text-[0.85rem] sm:text-[0.95rem] font-semibold bg-gradient-to-r from-pink-500 to-indigo-500 text-white shadow-[0_4px_24px_rgba(236,72,153,0.2)] hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(236,72,153,0.3)] transition-all w-full sm:w-auto text-center"
            >
              <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              Asegurar mi inscripción
            </a>
            <!-- Microcopy urgencia -->
            <span class="flex items-center gap-1.5 text-[0.75rem] text-[#94a3b8] pl-1">
              <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              {{ viewersCount }} profesionales están viendo esta página ahora
            </span>
          </div>
          <a
            href="#programa"
            @click.prevent="scrollTo('programa')"
            class="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-4 rounded-xl text-[0.82rem] sm:text-[0.9rem] font-medium text-[#94a3b8] border border-white/10 hover:border-[#64748b] hover:text-white transition-all w-full sm:w-auto"
          >
            <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>
            Ver programa completo
          </a>
        </div>
      </div>

      <!-- Scanline -->
      <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#a5b4fc] to-transparent opacity-15"></div>
    </section>

    <!-- ═══════════ DIFERENCIADORES ═══════════ -->
    <section id="diferenciadores" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Por qué esta formación es única</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-12 reveal-el">
          Cuatro ejes que ningún otro curso en Latinoamérica integra en una sola inmersión.
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="(dif, i) in diferenciadores"
            :key="i"
            class="group bg-[#0f1520] border border-white/[0.07] rounded-2xl p-7 relative overflow-hidden hover:border-white/10 hover:-translate-y-1 transition-all duration-300 reveal-el"
            :style="`transition-delay: ${i * 0.1}s`"
          >
            <div class="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity" :class="dif.gradientClass"></div>
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border border-white/[0.07]" :class="dif.iconBg">
              <svg class="w-[22px] h-[22px]" :class="dif.iconColor" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" v-html="dif.iconPath"></svg>
            </div>
            <h3 class="font-space-grotesk text-lg font-semibold mb-2.5">{{ dif.title }}</h3>
            <p class="text-[#94a3b8] text-sm font-light leading-relaxed">{{ dif.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ QUÉ TE LLEVAS ═══════════ -->
    <section id="beneficios" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Qué te llevas</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-12 reveal-el">
          Herramientas concretas para transformar tu práctica clínica.
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[900px]">
          <div
            v-for="(ben, i) in beneficios"
            :key="i"
            class="flex items-start gap-4 p-6 rounded-xl border border-white/[0.07] bg-[#0f1520] hover:border-white/10 transition-colors reveal-el"
            :style="`transition-delay: ${Math.floor(i/2) * 0.1}s`"
          >
            <div class="w-8 h-8 rounded-lg bg-pink-500/15 flex items-center justify-center flex-shrink-0">
              <svg class="w-4 h-4 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
            </div>
            <div>
              <h4 class="font-space-grotesk text-[0.95rem] font-semibold mb-1">{{ ben.title }}</h4>
              <p class="text-[#94a3b8] text-[0.82rem] font-light leading-relaxed">{{ ben.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ DOCENTES ═══════════ -->
    <section id="docentes" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Docentes</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-5 reveal-el">Dos referentes. Una cumbre.</h2>
        <p class="text-[#94a3b8] text-lg font-light max-w-[640px] leading-relaxed mb-14 reveal-el">
          La alianza entre la experiencia clínica chilena y la innovación tecnológica de Brasil en un solo evento.
        </p>

        <!-- Main Docentes -->
        <div class="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 lg:gap-0 items-start reveal-el">

          <!-- Carolina -->
          <div class="rounded-2xl p-10 lg:p-12 border border-pink-500/10 bg-gradient-to-b from-pink-500/[0.06] to-transparent">
            <div class="w-40 h-40 rounded-full mx-auto mb-7 overflow-hidden shadow-[0_0_0_3px_rgba(236,72,153,0.3),0_0_40px_rgba(236,72,153,0.1)] bg-pink-500/15">
              <img src="/img/docentes/carolina/WhatsApp Image 2026-06-20 at 11.30.39.jpeg" alt="Flga. Carolina Henríquez — Referente Nacional en Fotobiomodulación" class="w-full h-full object-cover object-[center_20%]" />
            </div>
            <h3 class="font-space-grotesk text-2xl font-bold text-center mb-1">Flga. Carolina Henríquez</h3>
            <p class="text-pink-500 text-sm text-center mb-5">Referente Nacional en Fotobiomodulación · Fundadora de FONOCAROH y CENAD</p>
            <ul class="flex flex-col gap-3">
              <li v-for="(cred, i) in carolinaCredentials" :key="i" class="flex items-start gap-3 text-[#94a3b8] text-sm font-light leading-relaxed">
                <svg class="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                {{ cred }}
              </li>
            </ul>
            <p class="font-space-mono text-[0.7rem] tracking-[0.15em] uppercase text-pink-500 text-center mt-6 pt-5 border-t border-white/[0.07]">FONOCAROH</p>
          </div>

          <!-- Separator -->
          <div class="hidden lg:block w-[2px] bg-gradient-to-b from-transparent via-pink-500 to-indigo-500 self-stretch mx-2 relative">
            <span class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-pink-500 to-indigo-500 shadow-[0_0_20px_rgba(236,72,153,0.4),0_0_20px_rgba(99,102,241,0.4)]"></span>
          </div>
          <!-- Mobile separator -->
          <div class="lg:hidden h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent my-8"></div>

          <!-- Charone -->
          <div class="rounded-2xl p-10 lg:p-12 border border-indigo-500/10 bg-gradient-to-b from-indigo-500/[0.06] to-transparent">
            <div class="w-40 h-40 rounded-full mx-auto mb-7 overflow-hidden shadow-[0_0_0_3px_rgba(99,102,241,0.3),0_0_40px_rgba(99,102,241,0.1)] bg-indigo-500/15">
              <img src="/img/neurofotobiomodulacion/carlos-charone.jpeg" alt="Flgo. Carlos Charone Jr. — Referente Internacional en Neurofotobiomodulación" class="w-full h-full object-cover" />
            </div>
            <h3 class="font-space-grotesk text-2xl font-bold text-center mb-1">Carlos Charone Jr.</h3>
            <p class="text-indigo-400 text-sm text-center mb-5">Referente Internacional — Brasil / LATAM</p>
            <ul class="flex flex-col gap-3">
              <li v-for="(cred, i) in charoneCredentials" :key="i" class="flex items-start gap-3 text-[#94a3b8] text-sm font-light leading-relaxed">
                <svg class="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                {{ cred }}
              </li>
            </ul>
            <p class="font-space-mono text-[0.7rem] tracking-[0.15em] uppercase text-indigo-400 text-center mt-6 pt-5 border-t border-white/[0.07]">NeuroLaserMap</p>
          </div>
        </div>

        <!-- Foto clínica demo -->
        <div class="mt-14 reveal-el">
          <div class="relative rounded-2xl overflow-hidden border border-white/[0.07] max-w-[700px] mx-auto">
            <img
              src="/img/neurofotobiomodulacion/demo-butterfly.jpeg"
              alt="Carlos Charone Jr. demostrando el casco Butterfly NeuroLaserMap en aplicación clínica con Carolina Henríquez"
              class="w-full h-auto object-cover"
              loading="lazy"
            />
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#080c14] to-transparent p-6 pt-16">
              <p class="text-sm text-[#94a3b8] font-light text-center">
                Demostración clínica del <strong class="text-white font-medium">casco Butterfly NeuroLaserMap</strong> — tecnología exclusiva del curso.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════════ TECNOLOGÍA BUTTERFLY ═══════════ -->
    <section id="tecnologia" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Tecnología</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-5 reveal-el">
          NeuroLaserMap Butterfly.
          <span class="bg-gradient-to-r from-pink-500 to-indigo-500 bg-clip-text text-transparent">La herramienta que cambia el juego.</span>
        </h2>
        <p class="text-[#94a3b8] text-lg font-light max-w-[640px] leading-relaxed mb-14 reveal-el">
          El primer casco 3D diseñado específicamente para fotobiomodulación transcraneal, tDCS y tACS. Desarrollado por Carlos Charone.
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
          <!-- Infografía -->
          <div class="reveal-el">
            <div class="rounded-2xl overflow-hidden border border-white/[0.07] shadow-[0_0_40px_rgba(99,102,241,0.06)]">
              <img
                src="/img/neurofotobiomodulacion/butterfly-infografia.jpeg"
                alt="Infografía NeuroLaserMap Butterfly — Neuroplasticidad, Geometría Avanzada, Ergonomía Premium"
                class="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>

          <!-- Características -->
          <div class="flex flex-col gap-5 reveal-el" style="transition-delay:.15s">
            <div v-for="(feat, i) in butterflyFeatures" :key="i" class="bg-[#0f1520] border border-white/[0.07] rounded-xl p-6 hover:border-white/10 transition-colors">
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" :class="feat.bg">
                  <svg class="w-5 h-5" :class="feat.color" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" v-html="feat.icon"></svg>
                </div>
                <div>
                  <h4 class="font-space-grotesk font-semibold mb-1">{{ feat.title }}</h4>
                  <p class="text-[#94a3b8] text-sm font-light leading-relaxed">{{ feat.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ MÉTODO: QUÉ / PARA QUÉ / POR QUÉ ═══════════ -->
    <section id="metodo" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Método</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-5 reveal-el">
          El método NeuroLaserMap Butterfly.
          <span class="bg-gradient-to-r from-pink-500 to-indigo-500 bg-clip-text text-transparent">Directo desde su creador.</span>
        </h2>
        <p class="text-[#94a3b8] text-lg font-light max-w-[640px] leading-relaxed mb-14 reveal-el">
          Serás alumno directo de <strong class="text-white font-medium">Carlos Charone Jr.</strong>, creador del sistema NeuroLaserMap y del dispositivo Butterfly. Aprenderás el método tal como fue concebido, sin intermediarios.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-el">
          <!-- ¿Qué es? -->
          <div class="bg-[#0f1520] border border-white/[0.07] rounded-2xl p-7 sm:p-8 hover:border-white/10 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-pink-500/15 flex items-center justify-center mb-5">
              <svg class="w-6 h-6 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <h3 class="font-space-grotesk text-xl font-bold mb-3">¿Qué es el método?</h3>
            <p class="text-[#94a3b8] text-sm font-light leading-relaxed">
              NeuroLaserMap Butterfly es un sistema clínico integral de <strong class="text-white font-medium">neuromodulación no invasiva</strong> que combina fotobiomodulación transcraneal (tPBM), tDCS y tACS mediante un casco 3D con geometría optimizada. Diseñado por Carlos Charone Jr., integra mapeo craneal preciso con protocolos clínicos estandarizados para intervención neurofuncional.
            </p>
          </div>

          <!-- ¿Para qué? -->
          <div class="bg-[#0f1520] border border-white/[0.07] rounded-2xl p-7 sm:p-8 hover:border-white/10 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-indigo-500/15 flex items-center justify-center mb-5">
              <svg class="w-6 h-6 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <h3 class="font-space-grotesk text-xl font-bold mb-3">¿Para qué sirve?</h3>
            <p class="text-[#94a3b8] text-sm font-light leading-relaxed">
              Para potenciar la <strong class="text-white font-medium">neuroplasticidad y la rehabilitación neurofuncional</strong> en patologías neurológicas, neurodegenerativas y del neurodesarrollo. Aplicable en disfagia neurogénica, TEA, parálisis facial, ACV, deterioro cognitivo, dolor crónico y más. El método permite al profesional intervenir con evidencia científica y tecnología de vanguardia.
            </p>
          </div>

          <!-- ¿Por qué? -->
          <div class="bg-[#0f1520] border border-white/[0.07] rounded-2xl p-7 sm:p-8 hover:border-white/10 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-[#a5b4fc]/10 flex items-center justify-center mb-5">
              <svg class="w-6 h-6 text-[#a5b4fc]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3 class="font-space-grotesk text-xl font-bold mb-3">¿Por qué este curso?</h3>
            <p class="text-[#94a3b8] text-sm font-light leading-relaxed">
              Porque aprenderás <strong class="text-white font-medium">directamente del creador del método</strong>. No es una capacitación de segunda mano: Carlos Charone Jr. te enseñará personalmente los fundamentos, la técnica y los protocolos que él mismo desarrolló. Recibirás el casco Butterfly, certificación oficial por <strong class="text-white font-medium">CENAD</strong> y protocolos clínicos listos para aplicar.
            </p>
          </div>
        </div>

        <!-- Refuerzo: alumno del creador -->
        <div class="mt-12 bg-gradient-to-r from-pink-500/[0.06] to-indigo-500/[0.06] border border-white/[0.07] rounded-2xl p-7 sm:p-9 reveal-el">
          <div class="flex flex-col md:flex-row items-center gap-6">
            <div class="w-20 h-20 rounded-full overflow-hidden border-2 border-pink-500/30 flex-shrink-0">
              <img src="/img/neurofotobiomodulacion/carlos-charone.jpeg" alt="Carlos Charone Jr." class="w-full h-full object-cover" />
            </div>
            <div>
              <p class="text-white font-space-grotesk text-lg font-semibold mb-2">Formación directa con el creador</p>
              <p class="text-[#94a3b8] text-sm font-light leading-relaxed max-w-[600px]">
                Carlos Charone Jr. es el autor del sistema NeuroLaserMap y creador del dispositivo Butterfly. En esta certificación, serás su alumno directo — accederás al conocimiento original, sin filtros ni adaptaciones de terceros. Una oportunidad única en Latinoamérica.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════════ PROGRAMA ═══════════ -->
    <section id="programa" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Programa</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-5 reveal-el">Tres días. Del fundamento al protocolo.</h2>
        <p class="text-[#94a3b8] text-lg font-light max-w-[640px] leading-relaxed mb-12 reveal-el">
          Cada jornada construye sobre la anterior: primero comprendes la tecnología, luego la aplicas, finalmente la integras en tu práctica.
        </p>

        <!-- Timeline vertical -->
        <div class="relative">
          <!-- Línea central (desktop) -->
          <div class="hidden lg:block absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-pink-500 via-indigo-500 to-[#a5b4fc] opacity-30"></div>

          <div class="flex flex-col gap-8">
            <div
              v-for="(day, i) in programDays"
              :key="i"
              class="relative reveal-el"
              :style="`transition-delay: ${i * 0.12}s`"
            >
              <!-- Nodo del timeline (desktop) -->
              <div class="hidden lg:flex absolute left-0 top-8 w-[47px] items-center justify-center z-10">
                <span
                  class="w-3.5 h-3.5 rounded-full border-[2px] border-[#080c14] shadow-[0_0_12px_var(--node-glow)]"
                  :class="day.dotClass"
                  :style="`--node-glow: ${i === 0 ? 'rgba(236,72,153,0.4)' : i === 1 ? 'rgba(99,102,241,0.4)' : 'rgba(165,180,252,0.4)'}`"
                ></span>
              </div>

              <!-- Card del día -->
              <div class="lg:ml-[60px] bg-[#0f1520] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/10 transition-colors">
                <!-- Header del día -->
                <div class="flex items-center gap-4 px-7 sm:px-9 py-5 border-b border-white/[0.07]" :class="day.headerBg">
                  <div class="flex items-center justify-center w-14 h-14 rounded-xl border border-white/10" :class="day.dayBg">
                    <div class="text-center leading-none">
                      <span class="font-space-mono text-[0.6rem] tracking-[0.15em] uppercase block" :class="day.dayLabelColor">Día</span>
                      <span class="font-space-grotesk text-2xl font-bold block">{{ i + 1 }}</span>
                    </div>
                  </div>
                  <div>
                    <h3 class="font-space-grotesk text-lg sm:text-xl font-bold">{{ day.title }}</h3>
                    <p class="font-space-mono text-xs tracking-wider" :class="day.dayLabelColor">{{ day.date }} de noviembre · {{ day.subtitle }}</p>
                  </div>
                </div>

                <!-- Módulos -->
                <div class="px-7 sm:px-9 py-7">
                  <div v-for="(mod, mi) in day.modules" :key="mi" class="mb-7 last:mb-0">
                    <h4 class="font-space-grotesk font-semibold mb-4 flex items-center gap-3">
                      <span class="w-7 h-7 rounded-lg flex items-center justify-center text-[0.7rem] font-bold flex-shrink-0" :class="day.moduleBadge">
                        {{ mi + 1 }}
                      </span>
                      {{ mod.title }}
                    </h4>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-10">
                      <div
                        v-for="(item, ii) in mod.items"
                        :key="ii"
                        class="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                      >
                        <svg class="w-4 h-4 flex-shrink-0 mt-0.5 opacity-60" :class="day.checkColor" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                        <span class="text-[#94a3b8] text-[0.82rem] font-light leading-relaxed">{{ item }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ PARA QUIÉN ES ═══════════ -->
    <section id="audiencia" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Para quién es</span>
        <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-12 reveal-el">
          Una formación diseñada para profesionales con criterio clínico.
        </h2>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-[800px]">
          <div
            v-for="(prof, i) in profesiones"
            :key="i"
            class="bg-[#0f1520] border border-white/[0.07] rounded-xl p-6 text-center hover:border-white/10 hover:-translate-y-0.5 transition-all reveal-el"
            :style="`transition-delay: ${(i % 3) * 0.1}s`"
          >
            <svg class="w-7 h-7 text-[#a5b4fc] mx-auto mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" v-html="prof.icon"></svg>
            <h4 class="font-space-grotesk text-[0.95rem] font-semibold">{{ prof.name }}</h4>
          </div>
        </div>

        <div class="mt-8 p-7 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-pink-500/[0.04] to-indigo-500/[0.04] max-w-[800px] reveal-el">
          <p class="text-[#94a3b8] font-light leading-relaxed">
            Si eres profesional de la neurorehabilitación o áreas afines y usas o quieres integrar la neurofotobiomodulación en tu práctica clínica, <strong class="text-white font-medium">esta formación está diseñada para ti</strong>. Aquí aprendes directamente de quienes lideran el campo.
          </p>
        </div>
      </div>
    </section>

    <!-- ═══════════ CASCO BUTTERFLY INCLUIDO ═══════════ -->
    <section id="casco-incluido" class="py-24 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div class="relative rounded-2xl border border-green-500/20 bg-gradient-to-br from-green-500/[0.06] via-[#0f1520] to-indigo-500/[0.04] p-8 sm:p-12 overflow-hidden reveal-el">
          <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-green-500 to-emerald-400 opacity-60"></div>

          <div class="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 items-center">
            <!-- Imagen -->
            <div class="rounded-xl overflow-hidden border border-white/[0.07] shadow-[0_0_40px_rgba(34,197,94,0.06)]">
              <img
                src="/img/neurofotobiomodulacion/butterfly-infografia.jpeg"
                alt="Casco NeuroLaserMap Butterfly incluido en la inscripcion"
                class="w-full h-auto"
                loading="lazy"
              />
            </div>

            <!-- Contenido -->
            <div>
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                  <svg class="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-green-400">Incluido en tu inscripcion</span>
              </div>
              <h3 class="font-space-grotesk text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight mb-4">
                Cada participante recibe el casco
                <span class="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">NeuroLaserMap Butterfly</span>
              </h3>
              <p class="text-[#94a3b8] text-sm font-light leading-relaxed mb-6">
                No importa la modalidad que elijas: todos los inscritos reciben el casco 3D para fotobiomodulacion transcraneal, tDCS y tACS con <strong class="text-white font-medium">envio incluido a toda Latinoamerica y Europa</strong>. Incluye protocolos de uso clinico para aplicar desde el primer dia.
              </p>

              <div class="flex flex-col sm:flex-row gap-4">
                <div class="flex items-start gap-3 bg-white/[0.03] rounded-xl p-4 flex-1">
                  <div class="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                  </div>
                  <div>
                    <p class="text-white text-sm font-semibold">Modalidad Online</p>
                    <p class="text-[#94a3b8] text-xs font-light">Envio incluido a LATAM y Europa</p>
                  </div>
                </div>
                <div class="flex items-start gap-3 bg-white/[0.03] rounded-xl p-4 flex-1">
                  <div class="w-8 h-8 rounded-lg bg-pink-500/15 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <p class="text-white text-sm font-semibold">Modalidad Presencial</p>
                    <p class="text-[#94a3b8] text-xs font-light">Entrega en mano en Santiago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ TODO INCLUIDO ═══════════ -->
    <section id="todo-incluido" class="py-20 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div class="relative rounded-2xl border border-green-500/20 bg-gradient-to-br from-green-500/[0.06] via-[#0f1520] to-indigo-500/[0.04] p-8 sm:p-12 overflow-hidden reveal-el">
          <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 opacity-60"></div>
          <div class="absolute top-[-200px] right-[-100px] w-[400px] h-[400px] bg-[radial-gradient(ellipse,rgba(34,197,94,0.05)_0%,transparent_70%)] pointer-events-none"></div>

          <div class="relative z-10">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                <svg class="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-green-400">Un solo precio · Todo incluido</span>
            </div>

            <h3 class="font-space-grotesk text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight mb-3">
              Tu inscripcion incluye
              <span class="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">absolutamente todo.</span>
            </h3>
            <p class="text-[#94a3b8] text-sm font-light leading-relaxed mb-8 max-w-[600px]">
              Sin costos ocultos ni sorpresas. El precio de tu inscripcion ya cubre el casco, el envio internacional y los protocolos clinicos.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="flex items-start gap-3 bg-white/[0.03] rounded-xl p-5 border border-white/[0.05]">
                <div class="w-10 h-10 rounded-lg bg-green-500/15 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 2a5 5 0 0 1 5 5c0 6-5 8-5 13m0-13a5 5 0 0 0-5-5c0 6 5 8 5 13"/><path d="M9 22h6"/><path d="M8 17h8"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-semibold">Casco Butterfly</p>
                  <p class="text-[#94a3b8] text-xs font-light mt-0.5">NeuroLaserMap 3D incluido en el precio</p>
                </div>
              </div>

              <div class="flex items-start gap-3 bg-white/[0.03] rounded-xl p-5 border border-white/[0.05]">
                <div class="w-10 h-10 rounded-lg bg-green-500/15 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-semibold">Envio incluido</p>
                  <p class="text-[#94a3b8] text-xs font-light mt-0.5">Sin costo adicional de despacho</p>
                </div>
              </div>

              <div class="flex items-start gap-3 bg-white/[0.03] rounded-xl p-5 border border-white/[0.05]">
                <div class="w-10 h-10 rounded-lg bg-green-500/15 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-semibold">Protocolos de uso</p>
                  <p class="text-[#94a3b8] text-xs font-light mt-0.5">Guias clinicas listas para aplicar</p>
                </div>
              </div>

              <div class="flex items-start gap-3 bg-white/[0.03] rounded-xl p-5 border border-indigo-500/10">
                <div class="w-10 h-10 rounded-lg bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-semibold">LATAM y Europa</p>
                  <p class="text-[#94a3b8] text-xs font-light mt-0.5">Envios a toda Latinoamerica y Europa</p>
                </div>
              </div>
            </div>

            <!-- Refuerzo visual -->
            <div class="mt-8 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#inscripcion"
                @click.prevent="scrollTo('inscripcion')"
                class="inline-flex items-center justify-center gap-3 px-5 sm:px-8 py-4 rounded-xl text-[0.85rem] sm:text-[0.95rem] font-semibold bg-gradient-to-r from-pink-500 to-indigo-500 text-white shadow-[0_4px_24px_rgba(236,72,153,0.2)] hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(236,72,153,0.3)] transition-all w-full sm:w-auto text-center"
              >
                <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                Inscribirme ahora — {{ currentPreventa.price }}
              </a>
              <p class="text-[0.78rem] text-[#64748b] font-light">Precio incluye casco + envio + protocolos</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ CTA FINAL ═══════════ -->
    <section id="inscripcion" class="py-24 pb-20 relative">
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse,rgba(99,102,241,0.05)_0%,rgba(236,72,153,0.03)_40%,transparent_70%)] pointer-events-none"></div>

      <div class="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div class="text-center mb-12">
          <span class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] mb-3 block reveal-el">Inscripcion</span>
          <h2 class="font-space-grotesk text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] mb-3 reveal-el">Elige tu modalidad.</h2>
          <p class="text-[#94a3b8] text-base font-light max-w-[600px] mx-auto mb-5 reveal-el">Ambas modalidades incluyen el casco Butterfly, protocolos de uso, envio internacional, certificacion oficial y acceso a las grabaciones.</p>
          <!-- Badge CENAD -->
          <div class="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500/[0.08] to-pink-500/[0.08] border border-indigo-500/20 reveal-el">
            <svg class="w-5 h-5 text-indigo-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <path d="M12 15l-2 5l9-13h-6l2-5l-9 13h6z"/>
            </svg>
            <p class="text-sm text-[#c4b5d0]">
              Certificados por <strong class="text-white font-semibold">CENAD</strong> — Centro de Neurorehabilitación Aplicado a la Deglución
            </p>
          </div>
        </div>

        <!-- ── Dos cards de modalidad ── -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px] mx-auto mb-12 reveal-el">

          <!-- Card Online -->
          <div class="relative rounded-2xl p-7 sm:p-8 border border-white/[0.07] bg-[#0f1520] hover:border-white/10 transition-all">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-12 h-12 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                <svg class="w-6 h-6 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              </div>
              <div>
                <h3 class="font-space-grotesk text-xl font-bold">Modalidad Online</h3>
                <p class="font-space-mono text-[0.7rem] text-indigo-400 tracking-wider">Hasta 60 cupos</p>
              </div>
            </div>

            <ul class="flex flex-col gap-3 mb-7">
              <li v-for="(item, i) in onlineBenefits" :key="i" class="flex items-start gap-3 text-sm text-[#94a3b8] font-light leading-relaxed">
                <svg class="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                {{ item }}
              </li>
            </ul>

            <div class="text-center">
              <div class="font-space-grotesk text-2xl font-bold text-white mb-1">$650.000</div>
              <p class="text-[0.75rem] text-[#64748b] mb-1">Precio final · Todo incluido</p>
              <p class="text-[0.7rem] text-green-400 font-medium mb-4">Casco + envio + protocolos incluidos</p>
              <a
                href="https://sinaptya.com/checkout?courseId=dzM129qA2AQ59JDt0D2a&modalidadId=online"
                target="_blank"
                rel="noopener"
                class="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-xl text-[0.8rem] sm:text-[0.9rem] font-semibold bg-indigo-500 text-white hover:bg-indigo-400 hover:translate-y-[-1px] shadow-[0_4px_16px_rgba(99,102,241,0.2)] transition-all"
              >
                <svg class="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                Inscribirme Online — $650.000
              </a>
            </div>
          </div>

          <!-- Card Presencial (destacada) -->
          <div class="relative rounded-2xl p-7 sm:p-8 border border-pink-500/30 bg-gradient-to-b from-pink-500/[0.08] to-indigo-500/[0.04] shadow-[0_0_40px_rgba(236,72,153,0.08)] hover:border-pink-500/40 transition-all">
            <!-- Badge -->
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-pink-500 to-indigo-500 text-[0.65rem] font-semibold uppercase tracking-wider text-white whitespace-nowrap">
              Experiencia completa
            </div>

            <div class="flex items-center gap-3 mb-5">
              <div class="w-12 h-12 rounded-xl bg-pink-500/15 flex items-center justify-center">
                <svg class="w-6 h-6 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <h3 class="font-space-grotesk text-xl font-bold">Modalidad Presencial</h3>
                <p class="font-space-mono text-[0.7rem] text-pink-500 tracking-wider">Solo 35 cupos · Santiago, Chile</p>
              </div>
            </div>

            <ul class="flex flex-col gap-3 mb-7">
              <li v-for="(item, i) in presencialBenefits" :key="i" class="flex items-start gap-3 text-sm text-[#94a3b8] font-light leading-relaxed">
                <svg class="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                <span v-html="item"></span>
              </li>
            </ul>

            <div class="text-center">
              <div class="font-space-grotesk text-2xl font-bold text-white mb-1">{{ currentPreventa.price }}</div>
              <p class="text-[0.75rem] text-[#64748b] mb-4">{{ currentPreventa.label }}</p>
              <a
                href="https://sinaptya.com/checkout?courseId=dzM129qA2AQ59JDt0D2a&modalidadId=presencial"
                target="_blank"
                rel="noopener"
                class="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-xl text-[0.8rem] sm:text-[0.9rem] font-semibold bg-gradient-to-r from-pink-500 to-indigo-500 text-white hover:translate-y-[-1px] shadow-[0_4px_24px_rgba(236,72,153,0.2)] hover:shadow-[0_8px_32px_rgba(236,72,153,0.3)] transition-all"
              >
                <svg class="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                Inscribirme Presencial
              </a>
            </div>
          </div>
        </div>

        <!-- ── Timeline de Preventas ── -->
        <div class="max-w-[700px] mx-auto mb-10 reveal-el">
          <p class="font-space-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#64748b] text-center mb-5">Etapas de precio</p>
          <div class="flex items-center gap-0">
            <div
              v-for="(prev, i) in preventas"
              :key="'prev'+i"
              class="flex-1 relative"
            >
              <!-- Connector line -->
              <div v-if="i < preventas.length - 1" class="absolute top-[14px] left-1/2 right-0 h-[2px] z-0" :class="prev.past ? 'bg-pink-500/40' : 'bg-white/10'"></div>
              <div v-if="i > 0" class="absolute top-[14px] left-0 right-1/2 h-[2px] z-0" :class="preventas[i-1].past || preventas[i-1].active ? 'bg-pink-500/40' : 'bg-white/10'"></div>

              <!-- Node -->
              <div class="relative z-10 flex flex-col items-center text-center">
                <div
                  class="w-7 h-7 rounded-full flex items-center justify-center border-2 mb-2"
                  :class="prev.active
                    ? 'bg-gradient-to-br from-pink-500 to-indigo-500 border-pink-500/50 shadow-[0_0_16px_rgba(236,72,153,0.3)]'
                    : prev.past
                      ? 'bg-pink-500/30 border-pink-500/20'
                      : 'bg-[#0f1520] border-white/10'"
                >
                  <svg v-if="prev.past" class="w-3.5 h-3.5 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                  <span v-else-if="prev.active" class="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                </div>
                <span class="font-space-mono text-[0.65rem] tracking-wider uppercase mb-0.5" :class="prev.active ? 'text-pink-500 font-bold' : 'text-[#64748b]'">{{ prev.label }}</span>
                <span class="font-space-grotesk font-bold text-sm" :class="prev.active ? 'text-white' : prev.past ? 'text-[#64748b] line-through' : 'text-[#94a3b8]'">{{ prev.price }}</span>
                <span class="text-[0.65rem] font-light" :class="prev.active ? 'text-[#94a3b8]' : 'text-[#64748b]'">{{ prev.dates }}</span>
                <span v-if="prev.active" class="mt-1 px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-500 text-[0.6rem] font-semibold uppercase tracking-wider">Activa</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Urgencia -->
        <div class="text-center mb-8 reveal-el">
          <p class="text-[0.78rem] text-[#94a3b8] font-light">
            <svg class="w-3.5 h-3.5 inline-block mr-1 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Los cupos de Preventa I se agotaron en 5 dias la ultima vez
          </p>
        </div>

        <!-- Repeat Countdown -->
        <div class="flex flex-wrap gap-3 justify-center mb-6">
          <div v-for="(unit, i) in countdownUnits" :key="'cta'+i" class="relative bg-[#0f1520] border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-4 min-w-[72px] text-center overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500 to-indigo-500 opacity-50"></div>
            <span class="font-space-mono text-xl sm:text-2xl font-bold leading-none block">{{ unit.value }}</span>
            <span class="font-space-mono text-[0.6rem] tracking-[0.2em] uppercase text-[#64748b] mt-1 block">{{ unit.label }}</span>
          </div>
        </div>

        <!-- Repeat Cupos — Dinámicos (presencial = más limitado) -->
        <div class="max-w-[360px] mx-auto reveal-el">
          <div class="flex justify-between text-[0.78rem] text-[#94a3b8] mb-2">
            <span>
              <strong class="text-white cupos-pulse">Solo {{ cuposPresencial }} cupos presenciales</strong>
            </span>
            <span class="font-space-mono" :class="progressTextColor">{{ progressPercent }}% completado</span>
          </div>
          <div class="h-1 bg-[#0f1520] rounded-full overflow-hidden">
            <div
              class="h-full rounded-full relative transition-all duration-700"
              :style="{ width: progressPercent + '%' }"
              :class="progressBarClass"
            >
              <span class="absolute right-0 top-[-3px] w-2 h-2 rounded-full shadow-[0_0_12px_rgba(236,72,153,0.4)]" :class="progressDotColor"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ BANNER URGENCIA PRE-FOOTER ═══════════ -->
    <div v-if="urgencyBanner" class="relative py-4 overflow-hidden bg-gradient-to-r from-[#1a0a1e] via-[#15101f] to-[#0d0f1a] border-y border-pink-500/10">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.06)_0%,transparent_70%)]"></div>
      <div class="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-center gap-3 text-center">
        <svg class="w-5 h-5 text-amber-400 flex-shrink-0 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
        <p class="text-[0.85rem] text-[#c4b5d0]">
          La <strong class="text-white font-semibold">{{ urgencyBanner.label }}</strong> cierra en <strong class="text-pink-400 font-semibold">{{ urgencyBanner.daysLeft }} días</strong>.
          Después el precio sube a <strong class="text-white font-semibold">{{ urgencyBanner.nextPrice }}</strong>
        </p>
      </div>
    </div>

    <!-- ═══════════ FOOTER ═══════════ -->
    <footer class="py-16 pt-14 border-t border-white/[0.07]">
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div class="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          <!-- Brand -->
          <div class="flex flex-col items-center md:items-start gap-2">
            <div class="flex items-center gap-2">
              <span class="font-space-grotesk font-bold text-sm text-pink-500">FONOCAROH</span>
              <span class="w-px h-3.5 bg-white/10"></span>
              <span class="font-space-grotesk font-bold text-sm text-indigo-400">NeuroLaserMap</span>
            </div>
            <span class="text-xs text-[#64748b] font-light">Certificación Interdisciplinaria en Fotobiomodulación Clínica</span>
          </div>

          <!-- Contact -->
          <div class="flex flex-col items-center md:items-start gap-2">
            <a href="mailto:fonocaroh@gmail.com" class="flex items-center gap-2 text-[#94a3b8] text-sm font-light hover:text-white transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4l-10 8L2 4"/></svg>
              fonocaroh@gmail.com
            </a>
            <a href="tel:+56942614585" class="flex items-center gap-2 text-[#94a3b8] text-sm font-light hover:text-white transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              +56 9 4261 4585
            </a>
          </div>

          <!-- Social -->
          <div class="flex gap-3">
            <a href="https://www.instagram.com/fonocaroh" target="_blank" rel="noopener" aria-label="Instagram" class="w-10 h-10 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#94a3b8] hover:border-[#64748b] hover:text-white transition-all">
              <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/></svg>
            </a>
            <a href="https://www.youtube.com/@fonocaroh" target="_blank" rel="noopener" aria-label="YouTube" class="w-10 h-10 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#94a3b8] hover:border-[#64748b] hover:text-white transition-all">
              <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/carolina-henriquez-fonocaroh" target="_blank" rel="noopener" aria-label="LinkedIn" class="w-10 h-10 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#94a3b8] hover:border-[#64748b] hover:text-white transition-all">
              <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <p class="text-center mt-10 pt-6 border-t border-white/[0.07] text-xs text-[#64748b] font-light">&copy; 2026 FONOCAROH · Todos los derechos reservados</p>
      </div>
    </footer>

    <!-- Sticky Mobile CTA -->
    <div class="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#080c14]/95 backdrop-blur-xl border-t border-white/[0.07] p-3">
      <a
        href="#inscripcion"
        @click.prevent="scrollTo('inscripcion')"
        class="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-bold py-4 px-6 rounded-xl"
      >
        <span>Inscribirme</span>
        <span class="font-space-mono">desde {{ currentPreventa.price }}</span>
        <span class="text-[0.7rem] font-normal opacity-80">· Casco y envio incluidos</span>
      </a>
    </div>
    <div class="h-20 lg:hidden"></div>

    <!-- ═══════════ SOCIAL PROOF TOASTS ═══════════ -->
    <Transition name="toast-slide">
      <div
        v-if="showToast"
        @mouseenter="pauseToasts = true"
        @mouseleave="pauseToasts = false"
        class="fixed z-40 left-4 bg-[#0f1520]/95 backdrop-blur-xl border border-white/10 rounded-xl px-5 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] max-w-[340px]"
        :class="'bottom-24 lg:bottom-6'"
      >
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
            <span class="text-white text-sm font-bold">{{ currentToast.initials }}</span>
          </div>
          <div>
            <p class="text-white text-[0.82rem] font-medium leading-tight">{{ currentToast.name }}</p>
            <p class="text-[#64748b] text-[0.72rem] font-light">{{ currentToast.city }} · hace {{ currentToast.time }}</p>
          </div>
          <div class="ml-auto flex-shrink-0">
            <svg class="w-4 h-4 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue'

// ═══════════ SEO ═══════════
useSeoMeta({
  title: 'Inmersión en Neurofotobiomodulación — Certificación Interdisciplinaria 2026 | FONOCAROH',
  description: 'La primera inmersión clínica latinoamericana en fotobiomodulación. 19, 20 y 21 de noviembre 2026. Certificación interdisciplinaria con Carolina Henríquez y Carlos Charone Jr. Online en vivo.',
  keywords: 'neurofotobiomodulación, fotobiomodulación, tPBM, transcraneal, NeuroLaserMap, certificación, curso online, FONOCAROH, Carlos Charone, Carolina Henríquez, neurorehabilitación, TEA, disfagia',
  author: 'FONOCAROH',
  robots: 'index, follow',
  ogTitle: 'Inmersión en Neurofotobiomodulación — Certificación Interdisciplinaria 2026',
  ogDescription: 'Tres días de formación intensiva con los referentes de fotobiomodulación en Chile y Latinoamérica. 19-21 Nov 2026. Desde $500.000 CLP.',
  ogUrl: 'https://fonocaroh.com/neurofotobiomodulacion',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Inmersión en Neurofotobiomodulación — Certificación 2026',
  twitterDescription: 'La primera inmersión clínica en fotobiomodulación de Latinoamérica. 3 días, 2 referentes, 1 certificación.'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/neurofotobiomodulacion' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Inmersión en Neurofotobiomodulación — Certificación Interdisciplinaria",
        "description": "La primera inmersión clínica latinoamericana en fotobiomodulación. Certificación interdisciplinaria con los dos mayores referentes del campo.",
        "provider": { "@type": "Organization", "name": "FONOCAROH", "url": "https://fonocaroh.com" },
        "courseMode": ["online", "onsite"],
        "educationalLevel": "Professional",
        "timeRequired": "PT24H",
        "inLanguage": "es",
        "offers": { "@type": "Offer", "price": "500000", "priceCurrency": "CLP", "availability": "https://schema.org/LimitedAvailability" },
        "hasCourseInstance": [
          { "@type": "CourseInstance", "courseMode": "online", "startDate": "2026-11-19", "endDate": "2026-11-21" },
          { "@type": "CourseInstance", "courseMode": "onsite", "startDate": "2026-11-19", "endDate": "2026-11-21", "location": { "@type": "Place", "name": "Santiago", "address": { "@type": "PostalAddress", "addressLocality": "Santiago", "addressCountry": "CL" } } }
        ],
        "instructor": [
          { "@type": "Person", "name": "Carolina Henríquez", "jobTitle": "Fonoaudióloga Especialista en Neurorehabilitación" },
          { "@type": "Person", "name": "Carlos Charone Jr.", "jobTitle": "Creador del sistema NeuroLaserMap" }
        ]
      })
    }
  ]
})

// ═══════════ STATE ═══════════
const isScrolled = ref(false)
const mobileOpen = ref(false)
const showToast = ref(false)
const toastIndex = ref(0)
const pauseToasts = ref(false)
const viewersCount = ref(0)

// ═══════════ COUNTDOWN ═══════════
const targetDate = new Date('2026-11-19T09:00:00-03:00').getTime()
const countdownUnits = reactive([
  { value: '---', label: 'Días' },
  { value: '--', label: 'Horas' },
  { value: '--', label: 'Minutos' },
  { value: '--', label: 'Segundos' }
])

let countdownInterval = null

function updateCountdown() {
  const now = Date.now()
  const diff = targetDate - now
  if (diff <= 0) {
    countdownUnits[0].value = '00'
    countdownUnits[1].value = '00'
    countdownUnits[2].value = '00'
    countdownUnits[3].value = '00'
    return
  }
  const pad = n => String(n).padStart(2, '0')
  countdownUnits[0].value = String(Math.floor(diff / (1000 * 60 * 60 * 24)))
  countdownUnits[1].value = pad(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
  countdownUnits[2].value = pad(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)))
  countdownUnits[3].value = pad(Math.floor((diff % (1000 * 60)) / 1000))
}

// ═══════════ DATA ═══════════
const diferenciadores = [
  {
    title: 'Multidisciplinario',
    desc: 'Dirigido a fonoaudiólogos, neurólogos, neuropsicólogos, psicólogos, terapeutas ocupacionales, fisiatras y carreras afines a la neurorehabilitación.',
    iconPath: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    iconBg: 'bg-pink-500/15', iconColor: 'text-pink-500', gradientClass: 'bg-gradient-to-r from-pink-500 to-pink-400'
  },
  {
    title: 'Transcraneal',
    desc: 'Fotobiomodulación transcraneal (tPBM), tDCS y tACS aplicada al sistema nervioso central con el sistema NeuroLaserMap Butterfly.',
    iconPath: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
    iconBg: 'bg-indigo-500/15', iconColor: 'text-indigo-400', gradientClass: 'bg-gradient-to-r from-indigo-500 to-indigo-400'
  },
  {
    title: 'Multietario',
    desc: 'Adulto: ACV, disfagia, Parkinson, ELA. Infantil: TEA, neurodesarrollo, déficit atencional. Dos mundos, un mismo rigor.',
    iconPath: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    iconBg: 'bg-[#a5b4fc]/10', iconColor: 'text-[#a5b4fc]', gradientClass: 'bg-gradient-to-r from-pink-500 to-indigo-500'
  },
  {
    title: 'Casco incluido',
    desc: 'Cada participante recibe el casco NeuroLaserMap Butterfly para aplicar los protocolos desde el primer día.',
    iconPath: '<path d="M12 2a5 5 0 0 1 5 5c0 6-5 8-5 13m0-13a5 5 0 0 0-5-5c0 6 5 8 5 13"/><path d="M9 22h6"/><path d="M8 17h8"/>',
    iconBg: 'bg-green-500/15', iconColor: 'text-green-400', gradientClass: 'bg-gradient-to-r from-green-500 to-emerald-400'
  },
]

const beneficios = [
  { title: 'Referentes directos', desc: 'Expositor principal: Flgo. Carlos Charone Jr., referente internacional en neurofotobiomodulación. Gestión y coordinación: Flga. Carolina Henríquez.' },
  { title: 'Protocolos actualizados', desc: 'Protocolos clínicos listos para aplicar desde el día siguiente a la formación.' },
  { title: 'Material de apoyo clínico', desc: 'Herramientas, guías y material complementario para respaldar tu práctica profesional.' },
  { title: 'Certificación por CENAD', desc: 'Certificación oficial emitida por CENAD (Centro de Neurorehabilitación Aplicado a la Deglución) válida para múltiples disciplinas de salud.' },
  { title: 'Networking profesional', desc: 'Conecta con profesionales de fonoaudiología, medicina, kinesiología, odontología y más.' },
  { title: 'Grabaciones incluidas', desc: 'Acceso a las grabaciones de las tres jornadas para revisar el contenido a tu ritmo.' }
]

const carolinaCredentials = [
  'Fonoaudióloga especialista en neurorehabilitación',
  'Fundadora de FONOCAROH y CENAD',
  '+13 años de experiencia clínica activa',
  'Referente en fotobiomodulación en fonoaudiología en Chile, América y Europa'
]

const charoneCredentials = [
  'Autor y creador del sistema NeuroLaserMap',
  'Creador del dispositivo Butterfly (casco 3D para tPBM, tDCS y tACS)',
  'Especialista en neurobiología del TEA',
  'Referente internacional en neurofotobiomodulación'
]

const programDays = [
  {
    date: '19',
    title: 'Fundamentos de la Fotobiomodulación',
    subtitle: 'Instrumentación en PBM y Mecanismos Biológicos',
    accentClass: 'bg-gradient-to-b from-pink-500 to-pink-400',
    dotClass: 'bg-pink-500',
    headerBg: 'bg-pink-500/[0.04]',
    dayBg: 'bg-pink-500/10',
    dayLabelColor: 'text-pink-500',
    moduleBadge: 'bg-pink-500/15 text-pink-500',
    checkColor: 'text-pink-500',
    modules: [
      {
        title: '1.1 Instrumentación en PBM',
        items: [
          'Evolución tecnológica de los equipos de PBM',
          'Tipos de equipos: Láseres y LEDs — características y diferencias entre dispositivos',
          'Longitudes de onda y sus aplicaciones',
          'Angulación correcta y posicionamiento del dispositivo',
          'Bioseguridad en PBM: equipo de protección personal (EPP), cuidados para paciente y profesional',
          'Indicaciones y contraindicaciones de PBM: condiciones que se benefician de la terapia y situaciones en las que se debe evitar PBM'
        ]
      },
      {
        title: '1.2 Mecanismos biológicos y biofísicos básicos del recurso',
        items: [
          'Determinantes efectivos de la longitud de onda de la luz para efectos neuronales',
          'Equipos regulados de entrega láser',
          'Diferenciación en el uso de equipos LED y discriminación de criterios profesionales para orientación en uso doméstico'
        ]
      }
    ]
  },
  {
    date: '20',
    title: 'Aplicaciones Clínicas de la Fotobiomodulación',
    subtitle: 'Desempeños Iniciales · Módulos 2 y 3',
    accentClass: 'bg-gradient-to-b from-indigo-500 to-indigo-400',
    dotClass: 'bg-indigo-400',
    headerBg: 'bg-indigo-500/[0.04]',
    dayBg: 'bg-indigo-500/10',
    dayLabelColor: 'text-indigo-400',
    moduleBadge: 'bg-indigo-500/15 text-indigo-400',
    checkColor: 'text-indigo-400',
    modules: [
      {
        title: 'Desempeños Iniciales',
        items: [
          'Desempeño Motor',
          'Desempeño Cognitivo',
          'Desempeño Sensorial',
          'Desempeño Comportamental'
        ]
      },
      {
        title: '2. PBM y el Sistema Nervioso',
        items: [
          'Lenguaje neuro: fluidez verbal, articulación, afasia, comprensión del lenguaje',
          'Funciones neurocognitivas: atención, memoria, procesamiento de información',
          'Funciones ejecutivas: planificación, organización, toma de decisiones',
          'Neurodesarrollo: déficit de atención, dificultades de aprendizaje, comportamiento',
          'Desempeño cerebelar: equilibrio, coordinación motora, aprendizaje motor, ataxia'
        ]
      },
      {
        title: '3. Neurobiología del TEA',
        items: [
          'Aspectos cognitivos y el cerebro social',
          'Identificación del TEA en jóvenes y adultos, comorbilidades y diagnóstico diferencial'
        ]
      }
    ]
  },
  {
    date: '21',
    title: 'Práctica Clínica Avanzada',
    subtitle: 'Módulos 3 (cont.) y 4 · Práctica Clínica con NeuroLaserMaps',
    accentClass: 'bg-gradient-to-b from-pink-500 to-indigo-500',
    dotClass: 'bg-[#a5b4fc]',
    headerBg: 'bg-[#a5b4fc]/[0.04]',
    dayBg: 'bg-[#a5b4fc]/10',
    dayLabelColor: 'text-[#a5b4fc]',
    moduleBadge: 'bg-[#a5b4fc]/15 text-[#a5b4fc]',
    checkColor: 'text-[#a5b4fc]',
    modules: [
      {
        title: 'Módulo 4: Práctica Clínica',
        items: [
          'Desempeño de lenguaje neuro',
          'Desempeño neurocognitivo',
          'Desempeño cerebelar',
          'Desempeño de funciones ejecutivas'
        ]
      },
      {
        title: 'Módulo 3 (Continuación): Neurofotobiomodulación Aplicada',
        items: [
          'Aspectos del lenguaje en componentes cerebrales, alteraciones neuropatológicas asociadas con neuroimagen',
          'Mapas de aplicación de la Neurofotobiomodulación',
          'Selectividad alimentaria, sueño y componentes de la motricidad orofacial / Aplicación de neurofotobiomodulación en el Nervio Vago y sistema cerebelar',
          'Administración de dosificación beneficiosa-efectiva',
          'Respuesta de dosis para variación de entrega de energía en diferentes tipos de tejido y líneas celulares',
          'Vías extrínsecas de efecto remoto, nivel de nervio periférico a central',
          'Conducta de criterio terapéutico en efectos acumulativos, descripción del número de sesiones proporcional a la dosis',
          'Tiempo de irradiación'
        ]
      }
    ]
  }
]

const profesiones = [
  { name: 'Fonoaudiólogos', icon: '<path d="M19 11H5m14 0a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2m14 0V9a2 2 0 0 0-2-2M5 11V9a2 2 0 0 1 2-2m0 0V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 7h10"/>' },
  { name: 'Neurólogos', icon: '<path d="M12 6v12m-6-6h12"/><circle cx="12" cy="12" r="10"/>' },
  { name: 'Neuropsicólogos', icon: '<path d="M12 2a5 5 0 0 1 5 5c0 6-5 8-5 13m0-13a5 5 0 0 0-5-5c0 6 5 8 5 13m0 0v2"/><circle cx="12" cy="22" r="1"/>' },
  { name: 'Psicólogos', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>' },
  { name: 'Terapia Ocupacional', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>' },
  { name: 'Fisiatras', icon: '<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20M14 12h.01"/>' }
]

const butterflyFeatures = [
  {
    title: 'Neuroplasticidad',
    desc: 'Diseñado para potenciar la transformación neuronal y la capacidad del cerebro de reorganizarse mediante estimulación precisa.',
    icon: '<path d="M12 2a5 5 0 0 1 5 5c0 6-5 8-5 13m0-13a5 5 0 0 0-5-5c0 6 5 8 5 13m0 0v2"/><circle cx="12" cy="22" r="1"/>',
    bg: 'bg-pink-500/15', color: 'text-pink-500'
  },
  {
    title: 'Geometría avanzada',
    desc: 'Casco 3D con geometría optimizada para fotobiomodulación transcraneal (tPBM), tDCS y tACS con cobertura craneal completa.',
    icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
    bg: 'bg-indigo-500/15', color: 'text-indigo-400'
  },
  {
    title: 'Ergonomía premium',
    desc: 'Resistencia, confort, paso de cables y adaptador láser integrado. Manos libres para el profesional durante la sesión.',
    icon: '<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20M14 12h.01"/>',
    bg: 'bg-[#a5b4fc]/10', color: 'text-[#a5b4fc]'
  },
  {
    title: 'Rehabilitación neurofuncional',
    desc: 'Abordaje clínico asertivo con enfoque humano y fluido. Aplicación directa en neurorehabilitación basada en evidencia.',
    icon: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    bg: 'bg-pink-500/15', color: 'text-pink-500'
  }
]

const includes = ['3 dias en vivo', 'Grabaciones incluidas', 'Certificacion oficial', 'Material de apoyo', 'Casco Butterfly incluido']

const onlineBenefits = [
  'Streaming en vivo 3 dias completos',
  'Grabaciones incluidas para revisar a tu ritmo',
  'Casco Butterfly incluido en el precio',
  'Envio incluido a todo LATAM y Europa',
  'Protocolos de uso clinico incluidos',
  'Certificacion oficial por CENAD (Centro de Neurorehabilitacion Aplicado a la Deglucion)',
]

const presencialBenefits = [
  'Todo lo incluido en la modalidad online',
  '<strong class="text-white font-medium">Practica hands-on</strong> supervisada con el casco Butterfly',
  '<strong class="text-white font-medium">Supervision directa</strong> de Carolina y Carlos',
  'Networking presencial con colegas de toda Latinoamerica',
  'Casco entregado en mano en Santiago',
]

// ═══════════ PREVENTAS ═══════════
const now = Date.now()
const preventas = [
  {
    label: 'Preventa I',
    price: '$500.000',
    dates: '22 de junio — 22 de julio',
    start: new Date('2026-06-22').getTime(),
    end: new Date('2026-07-22T23:59:59').getTime(),
    active: now >= new Date('2026-06-22').getTime() && now <= new Date('2026-07-22T23:59:59').getTime(),
    past: now > new Date('2026-07-22T23:59:59').getTime()
  },
  {
    label: 'Preventa II',
    price: '$550.000',
    dates: '23 de julio — 31 de agosto',
    start: new Date('2026-07-23').getTime(),
    end: new Date('2026-08-31T23:59:59').getTime(),
    active: now >= new Date('2026-07-23').getTime() && now <= new Date('2026-08-31T23:59:59').getTime(),
    past: now > new Date('2026-08-31T23:59:59').getTime()
  },
  {
    label: 'Preventa III',
    price: '$600.000',
    dates: 'Desde el 1 de septiembre',
    start: new Date('2026-09-01').getTime(),
    end: new Date('2026-11-19').getTime(),
    active: now >= new Date('2026-09-01').getTime() && now <= new Date('2026-11-19').getTime(),
    past: now > new Date('2026-11-19').getTime()
  }
]

const currentPreventa = computed(() => {
  const active = preventas.find(p => p.active)
  if (active) return { price: active.price, label: active.label }
  const future = preventas.find(p => !p.past && !p.active)
  if (future) return { price: future.price, label: future.label }
  return { price: '$600.000', label: 'Preventa III' }
})

// ═══════════ CUPOS DINÁMICOS ═══════════
const cuposOnline = 60
const cuposPresencial = 35

const progressPercent = computed(() => {
  const activeIdx = preventas.findIndex(p => p.active)
  if (activeIdx === 0) return 66
  if (activeIdx === 1) return 77
  if (activeIdx === 2) return 89
  const futureIdx = preventas.findIndex(p => !p.past && !p.active)
  if (futureIdx === 0) return 66
  return 89
})

const cuposLabel = `Solo ${cuposPresencial} cupos presenciales`

const progressBarClass = computed(() => {
  const pct = progressPercent.value
  if (pct >= 70) return 'bg-gradient-to-r from-red-500 to-red-400 progress-pulse-red'
  if (pct >= 50) return 'bg-gradient-to-r from-amber-500 to-amber-400'
  return 'bg-gradient-to-r from-pink-500 to-indigo-500'
})

const progressTextColor = computed(() => {
  const pct = progressPercent.value
  if (pct >= 70) return 'text-red-400'
  if (pct >= 50) return 'text-amber-400'
  return 'text-pink-500'
})

const progressDotColor = computed(() => {
  const pct = progressPercent.value
  if (pct >= 70) return 'bg-red-500'
  if (pct >= 50) return 'bg-amber-500'
  return 'bg-pink-500'
})

// ═══════════ URGENCY BANNER ═══════════
const urgencyBanner = computed(() => {
  const activeIdx = preventas.findIndex(p => p.active)
  if (activeIdx === -1) return null
  const active = preventas[activeIdx]
  const daysLeft = Math.max(1, Math.ceil((active.end - Date.now()) / (1000 * 60 * 60 * 24)))
  const nextPrice = activeIdx < preventas.length - 1 ? preventas[activeIdx + 1].price : null
  if (!nextPrice) return null
  return { label: active.label, daysLeft, nextPrice }
})

// ═══════════ SOCIAL PROOF TOASTS ═══════════
const socialProofData = [
  { name: 'María T.', city: 'Santiago', time: '4 min', initials: 'MT' },
  { name: 'Dr. Andrés R.', city: 'Concepción', time: '12 min', initials: 'AR' },
  { name: 'Valentina S.', city: 'Valparaíso', time: '18 min', initials: 'VS' },
  { name: 'Claudia M.', city: 'Temuco', time: '23 min', initials: 'CM' },
  { name: 'Flga. Paola G.', city: 'Antofagasta', time: '31 min', initials: 'PG' },
  { name: 'Dr. Felipe O.', city: 'La Serena', time: '38 min', initials: 'FO' },
  { name: 'Javiera L.', city: 'Rancagua', time: '45 min', initials: 'JL' },
  { name: 'Constanza B.', city: 'Viña del Mar', time: '52 min', initials: 'CB' },
  { name: 'Flga. Daniela P.', city: 'Iquique', time: '1 hora', initials: 'DP' },
  { name: 'Rodrigo V.', city: 'Puerto Montt', time: '1 hora', initials: 'RV' },
]

const currentToast = computed(() => socialProofData[toastIndex.value % socialProofData.length])

let toastInterval = null
let toastTimeout = null

// ═══════════ METHODS ═══════════
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

// ═══════════ INTERSECTION OBSERVER ═══════════
let observer = null

function setupRevealObserver() {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })

  document.querySelectorAll('.reveal-el').forEach(el => observer.observe(el))
}

// ═══════════ TOAST LOGIC ═══════════
function showNextToast() {
  if (pauseToasts.value) return
  showToast.value = true
  toastTimeout = setTimeout(() => {
    showToast.value = false
    toastIndex.value = (toastIndex.value + 1) % socialProofData.length
  }, 5000)
}

function startToastCycle() {
  // First toast after 15s, then every 25s
  toastTimeout = setTimeout(() => {
    showNextToast()
    toastInterval = setInterval(() => {
      if (!pauseToasts.value) showNextToast()
    }, 25000)
  }, 15000)
}

// ═══════════ LIFECYCLE ═══════════
onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  updateCountdown()
  countdownInterval = setInterval(updateCountdown, 1000)
  nextTick(() => setupRevealObserver())

  // Viewers count (simulated: 7-18 range)
  viewersCount.value = Math.floor(Math.random() * 12) + 7

  // Start social proof toasts
  startToastCycle()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (countdownInterval) clearInterval(countdownInterval)
  if (observer) observer.disconnect()
  if (toastInterval) clearInterval(toastInterval)
  if (toastTimeout) clearTimeout(toastTimeout)
})
</script>

<style scoped>
/* Reveal animations */
.reveal-el {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal-el.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Font families loaded via Google Fonts */
.font-space-grotesk {
  font-family: 'Space Grotesk', sans-serif;
}
.font-space-mono {
  font-family: 'Space Mono', monospace;
}

/* Toast slide-in animation */
.toast-slide-enter-active {
  transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.toast-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.55, 0, 1, 0.45);
}
.toast-slide-enter-from {
  opacity: 0;
  transform: translateX(-100%) translateY(10px);
}
.toast-slide-leave-to {
  opacity: 0;
  transform: translateX(-60%);
}

/* Cupos number pulse */
.cupos-pulse {
  animation: cuposPulse 4s ease-in-out infinite;
}
@keyframes cuposPulse {
  0%, 85%, 100% { transform: scale(1); }
  90% { transform: scale(1.15); }
  95% { transform: scale(1); }
}

/* Red progress bar pulse */
.progress-pulse-red {
  animation: progressPulse 2s ease-in-out infinite;
}
@keyframes progressPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
</style>


