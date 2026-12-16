<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="10" />

    <!-- ============================================ -->
    <!-- 1. HERO SECTION - Autoridad Personal -->
    <!-- ============================================ -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <!-- Left Content -->
          <div class="relative z-10 space-y-8">
            <!-- Badge -->
            <span class="inline-block px-4 py-2 bg-rehab-purple-50 text-rehab-purple-700 font-semibold text-sm uppercase tracking-wide rounded-full border border-rehab-purple-200">
              Pionera en FBM aplicada a Fonoaudiología en Chile
            </span>

            <!-- Main Headline -->
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Fotobiomodulación
              <span class="block bg-gradient-to-r from-rehab-purple-700 via-rehab-magenta-500 to-rehab-purple-700 bg-clip-text text-transparent font-black mt-2">en Fonoaudiología</span>
            </h1>

            <!-- Subheadline -->
            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              {{ clinic.professional }} lidera la formación y aplicación clínica de la fotobiomodulación en fonoaudiología,
              con {{ clinic.experience }} años de experiencia, presencia internacional y la primera app de protocolos FBM del mundo.
            </p>

            <!-- Stats Inline -->
            <div class="flex flex-wrap gap-6 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-rehab-purple-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">{{ clinic.experience }}</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Años experiencia</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">10+</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Países</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">500+</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Profesionales</div>
                </div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <NuxtLink to="/courses"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-rehab-purple-700 to-rehab-magenta-500 text-white font-semibold rounded-lg transition-all duration-200 hover:from-rehab-purple-800 hover:to-rehab-magenta-600 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Ver Cursos de FBM
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </span>
              </NuxtLink>

              <a href="https://fbmfonoaudiologia.com/" target="_blank" rel="noopener"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-rehab-purple-700 font-semibold rounded-lg border-2 border-rehab-purple-200 transition-all duration-200 hover:border-rehab-purple-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Acceder a la App
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <!-- Right Image Column -->
          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-rehab-purple-700/10 via-rehab-magenta-500/5 to-rehab-purple-700/10"></div>
              <NuxtImg
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henríquez - Pionera en fotobiomodulación aplicada a fonoaudiología en Chile"
                class="w-full h-full object-cover"
                format="webp"
                loading="eager"
                fetchpriority="high"
                sizes="sm:100vw md:50vw lg:600px"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-rehab-purple-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-rehab-purple-100 to-rehab-magenta-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Creadora</div>
                    <div class="text-lg font-bold bg-gradient-to-r from-rehab-purple-700 to-rehab-magenta-500 bg-clip-text text-transparent">App FBM Fonoaudiología</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #78118B 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 2. QUIEN ES CAROLINA HENRIQUEZ -->
    <!-- ============================================ -->
    <section class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">

          <div class="max-w-3xl mb-16">
            <span class="inline-block px-4 py-2 bg-rehab-purple-50 text-rehab-purple-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Trayectoria Profesional
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              Quién es
              <span class="block text-rehab-purple-700">Carolina Henríquez</span>
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed">
              Fonoaudióloga especialista en neurorehabilitación, pionera en la aplicación de fotobiomodulación
              en fonoaudiología en Chile y creadora de la primera app de protocolos FBM para profesionales del área.
            </p>
          </div>

          <!-- Timeline -->
          <div class="relative">
            <!-- Vertical line -->
            <div class="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rehab-purple-200 via-rehab-magenta-200 to-teal-200"></div>

            <div class="space-y-12">
              <!-- Hito 1 -->
              <div class="relative md:pl-24">
                <div class="hidden md:flex absolute left-0 top-1 w-16 h-16 bg-rehab-purple-100 rounded-2xl items-center justify-center border-4 border-white shadow-md z-10">
                  <svg class="w-7 h-7 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                  </svg>
                </div>
                <div class="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                  <h3 class="text-xl font-bold text-slate-900 mb-2">Formación Especializada en Fotobiomodulación</h3>
                  <p class="text-slate-600">Formación avanzada en laserterapia de baja potencia y fotobiomodulación aplicada a la rehabilitación orofacial y neurológica, con certificaciones internacionales.</p>
                </div>
              </div>

              <!-- Hito 2 -->
              <div class="relative md:pl-24">
                <div class="hidden md:flex absolute left-0 top-1 w-16 h-16 bg-rehab-magenta-100 rounded-2xl items-center justify-center border-4 border-white shadow-md z-10">
                  <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <div class="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                  <h3 class="text-xl font-bold text-slate-900 mb-2">Primera en Aplicar FBM en Fonoaudiología en Chile</h3>
                  <p class="text-slate-600">Pionera en integrar la fotobiomodulación como herramienta terapéutica complementaria en la práctica fonoaudiológica clínica en Chile, abriendo un nuevo campo de aplicación.</p>
                </div>
              </div>

              <!-- Hito 3 -->
              <div class="relative md:pl-24">
                <div class="hidden md:flex absolute left-0 top-1 w-16 h-16 bg-teal-100 rounded-2xl items-center justify-center border-4 border-white shadow-md z-10">
                  <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                  <h3 class="text-xl font-bold text-slate-900 mb-2">Creación de la App de Protocolos FBM</h3>
                  <p class="text-slate-600">Desarrollo de la primera aplicación del mundo con protocolos clínicos validados de fotobiomodulación para fonoaudiología, con 40+ protocolos en 3 idiomas.</p>
                </div>
              </div>

              <!-- Hito 4 -->
              <div class="relative md:pl-24">
                <div class="hidden md:flex absolute left-0 top-1 w-16 h-16 bg-deep-blue-100 rounded-2xl items-center justify-center border-4 border-white shadow-md z-10">
                  <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                  <h3 class="text-xl font-bold text-slate-900 mb-2">Ponencias Internacionales</h3>
                  <p class="text-slate-600">Conferencista invitada en Argentina, Perú y Chile, compartiendo su experiencia en fotobiomodulación aplicada a fonoaudiología ante profesionales de toda Latinoamérica.</p>
                </div>
              </div>

              <!-- Hito 5 -->
              <div class="relative md:pl-24">
                <div class="hidden md:flex absolute left-0 top-1 w-16 h-16 bg-plum-100 rounded-2xl items-center justify-center border-4 border-white shadow-md z-10">
                  <svg class="w-7 h-7 text-plum-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <div class="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                  <h3 class="text-xl font-bold text-slate-900 mb-2">Formación de 500+ Profesionales</h3>
                  <p class="text-slate-600">Más de 500 fonoaudiólogos formados en fotobiomodulación a través de cursos, diplomados y talleres presenciales y online en más de 10 países.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 3. QUE ES LA FOTOBIOMODULACION - Educativa -->
    <!-- ============================================ -->
    <section class="py-24 bg-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">

          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-teal-50 text-teal-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Guía Completa
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Qué es la <span class="text-rehab-purple-700">Fotobiomodulación</span>
            </h2>
            <p class="text-lg text-slate-600 max-w-3xl mx-auto">
              La fotobiomodulación (FBM) es una técnica terapéutica que utiliza luz láser de baja intensidad
              para estimular procesos de reparación celular, con aplicaciones clínicas en fonoaudiología
            </p>
          </div>

          <!-- Mecanismo + Modalidades -->
          <div class="grid lg:grid-cols-2 gap-12 items-start">

            <!-- Mecanismo de Accion -->
            <div class="bg-white rounded-2xl p-8 lg:p-10 border border-slate-100 shadow-sm">
              <h3 class="text-2xl font-bold text-slate-900 mb-6">Mecanismo de Acción</h3>
              <div class="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  La <strong class="text-slate-900">fotobiomodulación</strong> actúa a nivel celular estimulando
                  la cadena respiratoria mitocondrial, particularmente el citocromo c oxidasa, lo que aumenta la producción de ATP
                  y modula especies reactivas de oxígeno.
                </p>
                <p>
                  Este proceso desencadena cascadas de señalización que promueven:
                </p>
                <ul class="space-y-3">
                  <li class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Regeneración y reparación tisular</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Reducción de la inflamación</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Modulación del dolor</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Estimulación de neuroplasticidad</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Modalidades -->
            <div class="space-y-6">
              <h3 class="text-2xl font-bold text-slate-900 mb-6">Modalidades de Aplicación</h3>

              <div class="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-rehab-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-rehab-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-900 mb-1">FBM Local</h4>
                    <p class="text-sm text-slate-600">Aplicación directa sobre tejidos orofaciales, laríngeos y musculatura deglutoria. La modalidad más utilizada en fonoaudiología.</p>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-rehab-magenta-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-900 mb-1">ILIB (Irradiación Intravascular con Láser)</h4>
                    <p class="text-sm text-slate-600">Fotobiomodulación sistémica mediante irradiación transcutánea sobre vasos sanguíneos, con efectos antiinflamatorios y moduladores.</p>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-900 mb-1">FBM Transcraneal</h4>
                    <p class="text-sm text-slate-600">Aplicación de luz láser sobre el cráneo para estimulación cerebral no invasiva, con potencial en patologías neurodegenerativas y neurorehabilitación.</p>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-900 mb-1">PDT (Terapia Fotodinámica)</h4>
                    <p class="text-sm text-slate-600">Combina luz láser con agentes fotosensibilizantes para efectos antimicrobianos y de regeneración tisular específicos.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 4. FORMACION EN FBM - Cursos (Conversion) -->
    <!-- ============================================ -->
    <section class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">

          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-rehab-magenta-50 text-rehab-magenta-500 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Formación Profesional
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Cursos de <span class="text-rehab-purple-700">Fotobiomodulación</span>
            </h2>
            <p class="text-lg text-slate-600 max-w-3xl mx-auto">
              Programas de formación impartidos por {{ clinic.professional }}, diseñados para que puedas
              integrar la FBM en tu práctica clínica con seguridad y respaldo científico
            </p>
          </div>

          <!-- Loading -->
          <div v-if="loading" class="text-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-rehab-purple-700 mx-auto"></div>
            <p class="mt-4 text-slate-600">Cargando cursos...</p>
          </div>

          <!-- Courses Grid -->
          <div v-else-if="fbmCourses.length > 0" class="grid md:grid-cols-2 gap-8">
            <div v-for="course in fbmCourses" :key="course.id"
              class="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1">
              <!-- Image -->
              <div class="relative h-52 overflow-hidden bg-gradient-to-br from-rehab-purple-50 to-rehab-magenta-50">
                <NuxtImg v-if="course.imageUrl"
                  :src="course.imageUrl"
                  :alt="course.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  format="webp"
                  loading="lazy"
                  sizes="sm:100vw md:50vw"
                />
                <div v-else class="w-full h-full flex items-center justify-center">
                  <svg class="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <div v-if="course.badge" class="absolute top-4 left-4">
                  <span class="bg-rehab-magenta-500 text-white px-3 py-1 rounded-lg text-xs font-semibold">
                    {{ course.badge }}
                  </span>
                </div>
              </div>
              <!-- Content -->
              <div class="p-6">
                <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-rehab-purple-700 transition-colors">
                  {{ course.title }}
                </h3>
                <p class="text-slate-600 text-sm mb-4 line-clamp-2">{{ course.description }}</p>
                <div class="flex flex-wrap gap-3 mb-4 text-sm text-slate-500">
                  <span v-if="course.level" class="flex items-center gap-1 capitalize">
                    <svg class="w-4 h-4 text-rehab-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    {{ course.level }}
                  </span>
                  <span v-if="course.duration" class="flex items-center gap-1">
                    <svg class="w-4 h-4 text-rehab-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    {{ course.duration }}
                  </span>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span class="text-lg font-bold text-rehab-purple-700">{{ formatCoursePrice(course) }}</span>
                  <NuxtLink :to="`/courses/${course.slug}`"
                    class="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-rehab-purple-700 to-rehab-magenta-500 text-white rounded-lg font-semibold text-sm hover:from-rehab-purple-800 hover:to-rehab-magenta-600 transition-all duration-200">
                    Ver Detalles
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Fallback static links -->
          <div v-else class="grid md:grid-cols-2 gap-8">
            <NuxtLink v-for="item in staticCourses" :key="item.slug" :to="`/courses/${item.slug}`"
              class="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-slate-100 hover:-translate-y-1">
              <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-rehab-purple-700 transition-colors">{{ item.title }}</h3>
              <p class="text-slate-600 text-sm mb-4">{{ item.description }}</p>
              <span class="inline-flex items-center gap-2 text-rehab-purple-700 font-semibold text-sm">
                Ver Detalles
                <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </span>
            </NuxtLink>
          </div>

          <!-- Docente highlight -->
          <div class="mt-12 bg-rehab-purple-50 rounded-2xl p-8 border border-rehab-purple-100">
            <div class="flex flex-col md:flex-row items-center gap-6">
              <div class="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-4 border-white shadow-lg">
                <NuxtImg
                  src="/img/instructors/carolina-henriquez.jpg"
                  alt="Carolina Henríquez - Docente principal de cursos de fotobiomodulación"
                  class="w-full h-full object-cover" style="object-position: center 80%;"
                  format="webp"
                  loading="lazy"
                  width="96"
                  height="96"
                />
              </div>
              <div class="text-center md:text-left">
                <p class="text-sm text-rehab-purple-600 font-semibold uppercase tracking-wide mb-1">Docente Principal</p>
                <h4 class="text-xl font-bold text-slate-900">{{ clinic.professional }}</h4>
                <p class="text-slate-600 mt-1">{{ clinic.jobTitle }} con {{ clinic.experience }} años de experiencia. Pionera en FBM en fonoaudiología en Chile y creadora de la <NuxtLink to="/aplicacion-fotobiomodulacion-fonoaudiologia" class="text-rehab-purple-700 font-semibold hover:underline">App de Fotobiomodulación</NuxtLink> con 40+ protocolos clínicos validados.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- CENAD - Centro de Neurorehabilitacion -->
    <!-- ============================================ -->
    <section class="py-24 bg-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">

          <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div class="grid lg:grid-cols-2 gap-0">

              <!-- Content -->
              <div class="p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
                <div class="flex items-center gap-4 mb-6">
                  <img
                    src="/img/logos/cenad-logo.jpg"
                    alt="Logo de CENAD - Centro de Neurorehabilitación y Desarrollo"
                    width="56"
                    height="56"
                    class="w-14 h-14 rounded-xl object-cover border border-slate-100"
                  />
                  <div>
                    <h2 class="text-2xl font-bold text-slate-900">{{ clinic.center }}</h2>
                    <p class="text-sm text-slate-500 font-semibold">Centro de Neurorehabilitación y Desarrollo</p>
                  </div>
                </div>

                <p class="text-lg text-slate-600 leading-relaxed mb-6">
                  CENAD es el centro de salud especializado en neurorehabilitación donde {{ clinic.professional }}
                  aplica clínicamente las técnicas de fotobiomodulación. Ubicado en {{ clinic.address.locality }},
                  es el espacio donde la FBM se integra con la práctica fonoaudiológica para ofrecer atención
                  de vanguardia a pacientes con patologías neurológicas y orofaciales.
                </p>

                <div class="space-y-4 mb-8">
                  <div class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span class="text-slate-600">Aplicación clínica de FBM local, ILIB y transcraneal</span>
                  </div>
                  <div class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span class="text-slate-600">Rehabilitación de parálisis facial, disfagia y TTM con láser</span>
                  </div>
                  <div class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span class="text-slate-600">Equipamiento láser de última generación</span>
                  </div>
                  <div class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span class="text-slate-600">Protocolos basados en evidencia y experiencia clínica de {{ clinic.experience }} años</span>
                  </div>
                </div>

                <div class="flex items-center gap-3 text-sm text-slate-500 mb-6">
                  <svg class="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span>{{ clinic.address.formatted }}</span>
                </div>

                <div class="flex flex-col sm:flex-row gap-4">
                  <a :href="getWhatsAppLink('Hola, me interesa agendar una sesión de fotobiomodulación en CENAD, Concepción')" target="_blank" rel="noopener"
                    class="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-lg transition-all duration-200 hover:from-teal-700 hover:to-teal-800 hover:shadow-lg">
                    <span class="flex items-center gap-2">
                      Agendar Sesión de FBM
                      <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                      </svg>
                    </span>
                  </a>
                  <NuxtLink to="/concepcion/fotobiomodulacion"
                    class="group inline-flex items-center justify-center px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg border-2 border-slate-200 transition-all duration-200 hover:border-teal-500 hover:text-teal-700 hover:shadow-md">
                    <span class="flex items-center gap-2">
                      Ver Servicio en Concepción
                      <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                      </svg>
                    </span>
                  </NuxtLink>
                </div>
              </div>

              <!-- Map / Visual -->
              <div class="relative min-h-[300px] lg:min-h-0 order-1 lg:order-2 bg-slate-100">
                <iframe
                  :src="clinic.mapEmbed"
                  class="absolute inset-0 w-full h-full border-0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  title="Ubicación de CENAD en Concepción"
                ></iframe>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 5. APP DE PROTOCOLOS FBM -->
    <!-- ============================================ -->
    <section class="py-24 bg-gradient-to-br from-rehab-purple-800 via-rehab-purple-900 to-slate-900 text-white relative overflow-hidden">
      <div class="absolute inset-0">
        <div class="absolute top-0 right-0 w-96 h-96 bg-rehab-magenta-500 rounded-full blur-3xl opacity-10"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-rehab-purple-400 rounded-full blur-3xl opacity-10"></div>
      </div>

      <div class="relative z-10 container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">
          <div class="grid lg:grid-cols-2 gap-12 items-center">

            <!-- Content -->
            <div class="space-y-8">
              <span class="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm uppercase tracking-wide rounded-full">
                Herramienta Clínica Digital
              </span>

              <h2 class="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
                App de Protocolos de
                <span class="block text-rehab-magenta-400">Fotobiomodulación</span>
              </h2>

              <p class="text-lg text-white/80 leading-relaxed">
                La primera aplicación especializada con protocolos clínicos validados, parámetros exactos
                y respaldo científico para cada patología en fonoaudiología.
              </p>

              <!-- Features -->
              <div class="grid grid-cols-2 gap-4">
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div class="text-2xl font-bold text-white mb-1">40+</div>
                  <div class="text-xs text-white/70 uppercase tracking-wide font-semibold">Protocolos Clínicos</div>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div class="text-2xl font-bold text-white mb-1">3</div>
                  <div class="text-xs text-white/70 uppercase tracking-wide font-semibold">Idiomas</div>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div class="text-2xl font-bold text-white mb-1">100%</div>
                  <div class="text-xs text-white/70 uppercase tracking-wide font-semibold">Basada en Evidencia</div>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div class="text-2xl font-bold text-white mb-1">24/7</div>
                  <div class="text-xs text-white/70 uppercase tracking-wide font-semibold">Acceso Inmediato</div>
                </div>
              </div>

              <!-- CTA -->
              <div class="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="https://fbmfonoaudiologia.com/" target="_blank" rel="noopener"
                  class="group inline-flex items-center justify-center px-8 py-4 bg-rehab-magenta-500 text-white font-semibold rounded-lg transition-all duration-200 hover:bg-rehab-magenta-600 hover:shadow-lg hover:-translate-y-1">
                  <span class="flex items-center gap-2">
                    Acceder a la App
                    <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </span>
                </a>

                <NuxtLink to="/aplicacion-fotobiomodulacion-fonoaudiologia"
                  class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 transition-all duration-200 hover:bg-white/20 hover:border-white/30 backdrop-blur-sm">
                  <span class="flex items-center gap-2">
                    Ver Landing Completa
                    <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                    </svg>
                  </span>
                </NuxtLink>
              </div>
            </div>

            <!-- Visual: app features list -->
            <div class="space-y-6">
              <div v-for="(feature, i) in appFeatures" :key="i"
                class="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 bg-rehab-magenta-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-5 h-5 text-rehab-magenta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="feature.icon"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-white mb-1">{{ feature.title }}</h4>
                    <p class="text-sm text-white/70">{{ feature.description }}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 6. DÓNDE ADQUIRIR EL EQUIPO -->
    <!-- ============================================ -->
    <section class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">

          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-teal-50 text-teal-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Equipamiento Profesional
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              ¿Dónde Adquirir tu <span class="text-rehab-purple-700">Equipo Láser</span>?
            </h2>
            <p class="text-lg text-slate-600 max-w-3xl mx-auto">
              Te asesoramos en la elección del equipo láser adecuado para tu práctica clínica.
              Trabajamos con marcas de confianza y te orientamos según tus necesidades y presupuesto.
            </p>
          </div>

          <!-- Products Grid -->
          <div v-if="equipmentProducts.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div v-for="product in equipmentProducts" :key="product.id"
              class="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1">
              <div class="relative h-52 overflow-hidden bg-gradient-to-br from-teal-50 to-rehab-purple-50">
                <NuxtImg v-if="product.imageUrl"
                  :src="product.imageUrl"
                  :alt="product.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  format="webp"
                  loading="lazy"
                  sizes="sm:100vw md:50vw lg:33vw"
                />
                <div v-else class="w-full h-full flex items-center justify-center">
                  <svg class="w-16 h-16 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <div v-if="product.badge" class="absolute top-4 left-4">
                  <span class="bg-teal-600 text-white px-3 py-1 rounded-lg text-xs font-semibold">
                    {{ product.badge }}
                  </span>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-rehab-purple-700 transition-colors">
                  {{ product.name }}
                </h3>
                <p class="text-slate-600 text-sm mb-4 line-clamp-2">{{ product.description }}</p>
                <ul v-if="product.features && product.features.length > 0" class="space-y-1 mb-4">
                  <li v-for="feat in product.features.slice(0, 3)" :key="feat" class="flex items-center gap-2 text-xs text-slate-500">
                    <svg class="w-3.5 h-3.5 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    {{ feat }}
                  </li>
                </ul>
                <a :href="getWhatsAppLink(`Hola, me interesa obtener información sobre el equipo: ${product.name}. ¿Podrían asesorarme?`)"
                  target="_blank" rel="noopener"
                  class="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg font-semibold text-sm hover:from-teal-700 hover:to-teal-800 transition-all duration-200">
                  Consultar por este equipo
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Fallback estático si no hay productos cargados -->
          <div v-else class="grid md:grid-cols-3 gap-8 mb-12">
            <div v-for="equip in staticEquipment" :key="equip.name"
              class="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1">
              <div class="relative h-48 overflow-hidden bg-gradient-to-br from-teal-50 to-rehab-purple-50 flex items-center justify-center">
                <svg class="w-20 h-20 text-slate-200 group-hover:text-rehab-purple-300 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" :d="equip.icon"/>
                </svg>
                <div class="absolute top-4 left-4">
                  <span class="bg-teal-600 text-white px-3 py-1 rounded-lg text-xs font-semibold">{{ equip.badge }}</span>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-rehab-purple-700 transition-colors">{{ equip.name }}</h3>
                <p class="text-slate-600 text-sm mb-4">{{ equip.description }}</p>
                <a :href="getWhatsAppLink(`Hola, me interesa obtener información sobre: ${equip.name}. ¿Podrían asesorarme?`)"
                  target="_blank" rel="noopener"
                  class="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg font-semibold text-sm hover:from-teal-700 hover:to-teal-800 transition-all duration-200">
                  Consultar por este equipo
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <!-- CTA asesoría -->
          <div class="bg-gradient-to-r from-teal-50 to-rehab-purple-50 rounded-2xl p-8 lg:p-12 border border-teal-100">
            <div class="flex flex-col lg:flex-row items-center gap-8">
              <div class="flex-1 text-center lg:text-left">
                <h3 class="text-2xl font-bold text-slate-900 mb-3">¿No sabes qué equipo elegir?</h3>
                <p class="text-slate-600 leading-relaxed">
                  Te asesoramos de forma personalizada según tu especialidad, tipo de pacientes y presupuesto.
                  Con {{ clinic.experience }} años de experiencia en FBM, te ayudamos a tomar la mejor decisión.
                </p>
              </div>
              <a :href="getWhatsAppLink('Hola, necesito asesoría para elegir un equipo láser para fotobiomodulación en fonoaudiología. ¿Pueden orientarme?')"
                target="_blank" rel="noopener"
                class="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-lg transition-all duration-200 hover:from-teal-700 hover:to-teal-800 hover:shadow-lg hover:-translate-y-1 whitespace-nowrap flex-shrink-0">
                <span class="flex items-center gap-2">
                  Solicitar Asesoría de Equipos
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                </span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 7. PRESENCIA INTERNACIONAL -->
    <!-- ============================================ -->
    <section class="py-24 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-6xl mx-auto">

          <div class="max-w-3xl mb-16">
            <span class="inline-block px-4 py-2 bg-deep-blue-50 text-deep-blue-800 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Alcance Global
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              Presencia
              <span class="block text-deep-blue-800">Internacional</span>
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed">
              {{ clinic.professional }} ha llevado la fotobiomodulación en fonoaudiología a más de 10 países
              a través de ponencias presenciales, cursos online y congresos internacionales.
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <!-- Chile -->
            <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-center hover:shadow-lg transition-shadow duration-300">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span class="text-2xl">🇨🇱</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-1">Chile</h3>
              <p class="text-slate-600 text-sm">Base de operaciones. Cursos presenciales y atención clínica en CENAD, Concepción.</p>
            </div>

            <!-- Argentina -->
            <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-center hover:shadow-lg transition-shadow duration-300">
              <div class="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span class="text-2xl">🇦🇷</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-1">Argentina</h3>
              <p class="text-slate-600 text-sm">Ponencias en congresos de fonoaudiología y formación de profesionales en FBM.</p>
            </div>

            <!-- Peru -->
            <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-center hover:shadow-lg transition-shadow duration-300">
              <div class="w-14 h-14 bg-rehab-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span class="text-2xl">🇵🇪</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-1">Perú</h3>
              <p class="text-slate-600 text-sm">Conferencista invitada en eventos internacionales y talleres prácticos presenciales.</p>
            </div>

            <!-- Online / Global -->
            <div class="bg-gradient-to-br from-rehab-purple-50 to-deep-blue-50 rounded-2xl p-6 border border-rehab-purple-100 text-center hover:shadow-lg transition-shadow duration-300">
              <div class="w-14 h-14 bg-rehab-magenta-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg class="w-7 h-7 text-rehab-magenta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-1">10+ Países Online</h3>
              <p class="text-slate-600 text-sm">Formación online para profesionales de Colombia, México, Brasil, España, Ecuador, Bolivia y más.</p>
            </div>
          </div>

          <!-- Image + CTA -->
          <div class="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
            <div class="grid lg:grid-cols-2 gap-0">
              <div class="relative h-64 lg:h-auto">
                <NuxtImg
                  src="/img/internacional/carolina-henriquez-evento-internacional-peru-conferencista.jpg"
                  alt="Carolina Henríquez como conferencista en evento internacional de fonoaudiología"
                  class="w-full h-full object-cover"
                  format="webp"
                  loading="lazy"
                  sizes="sm:100vw lg:50vw"
                />
              </div>
              <div class="p-8 lg:p-12 flex flex-col justify-center">
                <h3 class="text-2xl font-bold text-slate-900 mb-4">Eventos y Ponencias Destacadas</h3>
                <p class="text-slate-600 mb-6">
                  Participación activa como conferencista y formadora en congresos internacionales de fonoaudiología,
                  compartiendo avances en fotobiomodulación y neurorehabilitación.
                </p>
                <NuxtLink to="/internacional"
                  class="group inline-flex items-center gap-2 text-deep-blue-800 font-semibold hover:text-deep-blue-600 transition-colors">
                  Ver todos los eventos internacionales
                  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </NuxtLink>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 7. FAQ SECTION -->
    <!-- ============================================ -->
    <section class="py-24 bg-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto">

          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-teal-50 text-teal-700 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              Resuelve tus Dudas
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Preguntas Frecuentes sobre <span class="text-rehab-purple-700">Fotobiomodulación</span>
            </h2>
          </div>

          <div class="space-y-4">
            <div v-for="(faq, i) in faqs" :key="i" class="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <details class="group">
                <summary class="flex items-center justify-between p-6 cursor-pointer hover:bg-slate-50 transition-colors">
                  <h3 class="text-lg font-semibold text-slate-900 pr-4">{{ faq.question }}</h3>
                  <svg class="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </summary>
                <div class="px-6 pb-6">
                  <p class="text-slate-600 leading-relaxed" v-html="faq.answer"></p>
                </div>
              </details>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- 8. CTA FINAL -->
    <!-- ============================================ -->
    <section class="py-24 bg-gradient-to-r from-rehab-purple-800 via-rehab-purple-900 to-slate-900 text-white relative overflow-hidden">
      <div class="absolute inset-0">
        <div class="absolute top-0 right-0 w-96 h-96 bg-rehab-magenta-500 rounded-full blur-3xl opacity-15"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-rehab-purple-400 rounded-full blur-3xl opacity-15"></div>
      </div>

      <div class="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Integra la Fotobiomodulación
          <span class="block text-rehab-magenta-400">en tu Práctica Clínica</span>
        </h2>
        <p class="text-lg md:text-xl mb-12 text-white/80 max-w-3xl mx-auto">
          Fórmate con {{ clinic.professional }}, pionera en FBM aplicada a fonoaudiología, y accede a herramientas
          clínicas que transformarán tu ejercicio profesional
        </p>

        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <NuxtLink to="/courses"
            class="group inline-flex items-center px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 bg-white text-rehab-purple-700 hover:bg-rehab-purple-50 shadow-xl hover:shadow-2xl">
            <span class="flex items-center gap-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              Ver Cursos de FBM
            </span>
          </NuxtLink>

          <a href="https://fbmfonoaudiologia.com/" target="_blank" rel="noopener"
            class="group inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 bg-rehab-magenta-500 text-white hover:bg-rehab-magenta-600 shadow-lg hover:shadow-xl">
            <span class="flex items-center gap-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
              </svg>
              Acceder a la App
            </span>
          </a>

          <a :href="getWhatsAppLink('Hola, me interesa saber más sobre fotobiomodulación en fonoaudiología')" target="_blank" rel="noopener"
            class="group inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 bg-white/10 text-white border-2 border-white/20 hover:bg-white/20 hover:border-white/30 backdrop-blur-sm">
            <span class="flex items-center gap-2">
              Consultar por WhatsApp
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { clinic, getWhatsAppLink } = useClinicInfo()
const { courses, loading, loadCourses, formatCoursePrice } = useCourses()
const { activeProducts, loading: productsLoading, loadProducts } = useProducts()

// Load FBM courses and products
onMounted(() => {
  loadCourses({ published: true, category: 'fotobiomodulacion' }).then(() => {
    if (courses.value.length === 0) {
      loadCourses({ published: true })
    }
  })
  loadProducts()
})

// Filter FBM + laser courses
const fbmCourses = computed(() => {
  return courses.value.filter(c =>
    c.category === 'fotobiomodulacion' || c.category === 'laser'
  )
})

// Filter equipment products
const equipmentProducts = computed(() => {
  return activeProducts.value.filter(p => p.active)
})

// Static fallback equipment
const staticEquipment = [
  {
    name: 'Láser Terapéutico de Baja Potencia',
    description: 'Equipo profesional para aplicación de fotobiomodulación local en tejidos orofaciales, laríngeos y musculatura deglutoria.',
    badge: 'Más Vendido',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  {
    name: 'Equipo Láser para FBM Transcraneal',
    description: 'Dispositivo especializado para fotobiomodulación transcraneal, con parámetros específicos para estimulación cerebral no invasiva.',
    badge: 'Avanzado',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  },
  {
    name: 'Kit ILIB - Irradiación Intravascular',
    description: 'Accesorios y equipo complementario para aplicación de fotobiomodulación sistémica mediante irradiación transcutánea.',
    badge: 'Especializado',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
  }
]

// Static fallback courses
const staticCourses = [
  {
    slug: 'fotobiomodulacion-principiantes',
    title: 'Fotobiomodulación para Principiantes',
    description: 'Curso introductorio para fonoaudiólogos que desean incorporar la FBM en su práctica clínica.'
  },
  {
    slug: 'especializacion-en-fotobiomodulacion',
    title: 'Especialización en Fotobiomodulación',
    description: 'Programa avanzado con certificación para profesionales que quieren dominar la FBM en fonoaudiología.'
  }
]

// App features
const appFeatures = [
  {
    title: 'Protocolos Validados Científicamente',
    description: 'Cada protocolo está basado en evidencia científica actualizada y ha sido probado en práctica clínica real.',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    title: 'Parámetros Exactos por Patología',
    description: 'Longitud de onda, potencia, dosis, tiempo y puntos de aplicación específicos para cada condición.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  {
    title: 'Disponible en 3 Idiomas',
    description: 'Español, portugués e inglés para profesionales de toda Latinoamérica y el mundo.',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    title: 'Actualizaciones Continuas',
    description: 'Nuevos protocolos y actualizaciones basadas en la evidencia más reciente, sin costo adicional.',
    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
  }
]

// FAQ data
const faqs = [
  {
    question: '¿Qué es la fotobiomodulación y cómo se aplica en fonoaudiología?',
    answer: 'La <strong>fotobiomodulación (FBM)</strong> es una técnica terapéutica que utiliza luz láser de baja intensidad para estimular procesos de reparación celular. En fonoaudiología, se aplica sobre tejidos orofaciales, laríngeos y musculatura deglutoria para tratar patologías como parálisis facial, disfagia, trastornos temporomandibulares y rehabilitación post-quirúrgica.'
  },
  {
    question: '¿Es segura la fotobiomodulación para los pacientes?',
    answer: 'Sí, la fotobiomodulación es segura cuando es aplicada por profesionales capacitados. Utiliza láser de baja intensidad que no produce calor ni daño tisular. En la actualidad no hay evidencia de efectos secundarios conocidos, y es compatible con otras terapias fonoaudiológicas. Sin embargo, es fundamental contar con formación adecuada, aplicar criterio clínico en cada caso y seguir los protocolos establecidos según la patología y las características del paciente. <a href="/courses/especializacion-en-fotobiomodulacion" class="text-rehab-purple-700 font-semibold hover:underline">Conoce más en nuestro curso de Especialización en FBM →</a>'
  },
  {
    question: '¿Qué diferencia hay entre fotobiomodulación y láser convencional?',
    answer: 'La fotobiomodulación utiliza <strong>láser de baja intensidad (LLLT)</strong> que no corta ni quema tejidos. Su objetivo es estimular procesos biológicos celulares para promover la reparación y regeneración. A diferencia del láser quirúrgico, la FBM es no invasiva, indolora y no requiere anestesia. Se enfoca en la bioestimulación celular.'
  },
  {
    question: '¿Cuántas sesiones se necesitan para ver resultados con FBM?',
    answer: 'No existe un número único de sesiones, ya que depende del logro de los objetivos terapéuticos y de la rapidez con la que responda cada organismo. Factores como la severidad del cuadro, la edad del paciente y la patología de base influyen directamente en la evolución. Lo que sí hay que considerar es que la <strong>laserterapia disminuye el tiempo de rehabilitación de forma considerable</strong> si la comparamos con el número de sesiones de una terapia tradicional.'
  },
  {
    question: '¿Qué formación necesito para aplicar fotobiomodulación?',
    answer: 'Se recomienda formación especializada en fotobiomodulación aplicada a fonoaudiología. FONOCAROH ofrece cursos desde nivel principiante hasta especialización avanzada, con certificación y práctica clínica supervisada. La formación incluye fundamentos físicos, protocolos clínicos y práctica con equipos reales. Además, contamos con una <a href="/courses/pasantia-fonoaudiologia-adulto" class="text-rehab-purple-700 font-semibold hover:underline">Pasantía en Fonoaudiología del Adulto</a> donde podrás vivir la experiencia clínica presencial integrando la FBM en casos reales. <a href="/courses" class="text-rehab-purple-700 font-semibold hover:underline">Explora todos nuestros cursos →</a>'
  },
  {
    question: '¿Carolina Henríquez ofrece consultas de fotobiomodulación?',
    answer: 'Sí, Carolina Henríquez realiza atención clínica presencial con fotobiomodulación en CENAD, Concepción. Además, ofrece cursos de formación para profesionales y la app de protocolos FBM para que otros fonoaudiólogos puedan implementar la técnica en sus consultas.'
  }
]

// SEO
useSeoMeta({
  title: 'Fotobiomodulación en Fonoaudiología | Carolina Henríquez - Pionera en FBM',
  description: 'Carolina Henríquez, pionera en fotobiomodulación aplicada a fonoaudiología en Chile. Cursos, app de protocolos FBM, presencia internacional. 12+ años, 500+ profesionales formados.',
  keywords: 'fotobiomodulación, fotobiomodulación fonoaudiología, láser terapia fonoaudiología, Carolina Henríquez fotobiomodulación, curso fotobiomodulación, app FBM, LLLT fonoaudiología',
  ogTitle: 'Fotobiomodulación en Fonoaudiología | Carolina Henríquez - Pionera en FBM',
  ogDescription: 'Pionera en FBM aplicada a fonoaudiología en Chile. Cursos especializados, app de protocolos y presencia internacional. 500+ profesionales formados.',
  ogImage: '/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg',
  ogUrl: 'https://fonocaroh.com/fotobiomodulacion',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  'og:locale': 'es_CL',
  'og:site_name': 'FONOCAROH',
  robots: 'index, follow'
})

definePageMeta({
  layout: 'default'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/fotobiomodulacion' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Fotobiomodulación en Fonoaudiología",
        "description": "Página pilar sobre fotobiomodulación aplicada a fonoaudiología por Carolina Henríquez, pionera en FBM en Chile.",
        "url": "https://fonocaroh.com/fotobiomodulacion",
        "mainEntity": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista en Neurorehabilitación",
          "description": "Pionera en fotobiomodulación aplicada a fonoaudiología en Chile. Creadora de la app de protocolos FBM. 12+ años de experiencia, 500+ profesionales formados.",
          "url": "https://fonocaroh.com",
          "worksFor": {
            "@type": "Organization",
            "name": "FONOCAROH",
            "url": "https://fonocaroh.com"
          },
          "knowsAbout": [
            "Fotobiomodulación",
            "Fonoaudiología",
            "Neurorehabilitación",
            "Laserterapia",
            "Disfagia",
            "Parálisis Facial"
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
            "name": "¿Qué es la fotobiomodulación y cómo se aplica en fonoaudiología?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La fotobiomodulación (FBM) es una técnica terapéutica que utiliza luz láser de baja intensidad para estimular procesos de reparación celular. En fonoaudiología, se aplica sobre tejidos orofaciales, laríngeos y musculatura deglutoria para tratar patologías como parálisis facial, disfagia, trastornos temporomandibulares y rehabilitación post-quirúrgica."
            }
          },
          {
            "@type": "Question",
            "name": "¿Es segura la fotobiomodulación para los pacientes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, la fotobiomodulación es segura cuando es aplicada por profesionales capacitados. Utiliza láser de baja intensidad que no produce calor ni daño tisular. En la actualidad no hay evidencia de efectos secundarios conocidos, y es compatible con otras terapias fonoaudiológicas. Sin embargo, es fundamental contar con formación adecuada, aplicar criterio clínico en cada caso y seguir los protocolos establecidos según la patología y las características del paciente."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué diferencia hay entre fotobiomodulación y láser convencional?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La fotobiomodulación utiliza láser de baja intensidad (LLLT) que no corta ni quema tejidos. Su objetivo es estimular procesos biológicos celulares para promover la reparación y regeneración. A diferencia del láser quirúrgico, la FBM es no invasiva, indolora y no requiere anestesia."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cuántas sesiones se necesitan para ver resultados con FBM?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No existe un número único de sesiones, ya que depende del logro de los objetivos terapéuticos y de la rapidez con la que responda cada organismo. Factores como la severidad del cuadro, la edad del paciente y la patología de base influyen directamente en la evolución. Lo que sí hay que considerar es que la laserterapia disminuye el tiempo de rehabilitación de forma considerable si la comparamos con el número de sesiones de una terapia tradicional."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué formación necesito para aplicar fotobiomodulación?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Se recomienda formación especializada en fotobiomodulación aplicada a fonoaudiología. FONOCAROH ofrece cursos desde nivel principiante hasta especialización avanzada, con certificación y práctica clínica supervisada. Además, contamos con una Pasantía en Fonoaudiología del Adulto donde podrás vivir la experiencia clínica presencial integrando la FBM en casos reales."
            }
          },
          {
            "@type": "Question",
            "name": "¿Carolina Henríquez ofrece consultas de fotobiomodulación?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, Carolina Henríquez realiza atención clínica presencial con fotobiomodulación en CENAD, Concepción. Además, ofrece cursos de formación para profesionales y la app de protocolos FBM."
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
          { "@type": "ListItem", "position": 2, "name": "Fotobiomodulación", "item": "https://fonocaroh.com/fotobiomodulacion" }
        ]
      })
    }
  ]
})
</script>
