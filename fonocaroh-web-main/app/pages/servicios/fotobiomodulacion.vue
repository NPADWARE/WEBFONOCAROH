<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Breadcrumb -->
    <nav aria-label="Breadcrumb" class="bg-white border-b border-slate-200">
      <div class="container mx-auto px-6 lg:px-12 py-4">
        <ol itemscope itemtype="https://schema.org/BreadcrumbList" class="flex items-center space-x-2 text-sm">
          <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <NuxtLink itemprop="item" to="/" class="text-deep-blue-800 hover:text-pink-600 transition-colors">
              <span itemprop="name">Inicio</span>
            </NuxtLink>
            <meta itemprop="position" content="1" />
          </li>
          <span class="text-slate-400">/</span>
          <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <NuxtLink itemprop="item" to="/servicios" class="text-deep-blue-800 hover:text-pink-600 transition-colors">
              <span itemprop="name">Servicios</span>
            </NuxtLink>
            <meta itemprop="position" content="2" />
          </li>
          <span class="text-slate-400">/</span>
          <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <span itemprop="name" class="text-slate-500 font-semibold">Fotobiomodulaci&oacute;n</span>
            <meta itemprop="position" content="3" />
          </li>
        </ol>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">

          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Laserterapia Fonoaudiologia</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Fotobiomodulaci&oacute;n en
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Fonoaudiolog&iacute;a en Concepci&oacute;n</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Terapia l&aacute;ser de baja potencia (LLLT) aplicada a la rehabilitaci&oacute;n orofacial, par&aacute;lisis facial, disfagia y dolor orofacial. Tratamiento basado en evidencia cient&iacute;fica en CENAD, Concepci&oacute;n.
            </p>

            <div class="flex flex-wrap gap-6 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">PBM</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Certificada</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">13+</div>
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">A&ntilde;os Experiencia</div>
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
                  <div class="text-xs text-slate-500 uppercase tracking-wide font-semibold">Concepci&oacute;n</div>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/56942614585?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20fotobiomodulaci%C3%B3n%20en%20fonoaudiolog%C3%ADa" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  Agendar Consulta por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#que-es-pbm"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Conocer M&aacute;s
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <div class="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/5 to-purple-600/10"></div>
              <img
                src="/img/internacional/carolina-henriquez-fonoaudiologia-formacion-internacional-peru.jpg"
                alt="Carolina Henriquez - Fonoaudioologa especialista en fotobiomodulacion aplicada a fonoaudiologia en Concepcion"
                class="w-full h-full object-cover"
              />
              <div class="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-100">
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm text-slate-500 font-semibold uppercase tracking-wide">Especialista en PBM</div>
                    <div class="text-lg font-bold text-slate-900">Carolina Henr&iacute;quez</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #7c3aed 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Que es la Fotobiomodulacion -->
    <section id="que-es-pbm" class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Fundamentos Cient&iacute;ficos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            &iquest;Qu&eacute; es la
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fotobiomodulaci&oacute;n (PBM)?</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La <strong class="text-slate-900">fotobiomodulaci&oacute;n (PBM)</strong>, tambi&eacute;n conocida como <strong class="text-slate-900">laserterapia de baja potencia (LLLT)</strong>, es una t&eacute;cnica terap&eacute;utica no invasiva que utiliza luz l&aacute;ser o LED de baja intensidad para estimular procesos biol&oacute;gicos a nivel celular.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div class="space-y-8">
            <div class="bg-slate-50 rounded-lg p-8 border border-slate-200">
              <h3 class="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-3">
                <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                Mecanismo de Acci&oacute;n
              </h3>
              <p class="text-slate-600 leading-relaxed mb-4">
                La luz l&aacute;ser de baja intensidad penetra en los tejidos y es absorbida por los cromof&oacute;ros celulares, principalmente la enzima <strong class="text-slate-900">citocromo c oxidasa</strong> en la mitocondria. Esto desencadena una cascada de eventos biol&oacute;gicos:
              </p>
              <ul class="space-y-3">
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span class="text-slate-600">Aumento en la producci&oacute;n de <strong class="text-slate-900">ATP</strong> (energ&iacute;a celular)</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span class="text-slate-600">Modulaci&oacute;n de <strong class="text-slate-900">especies reactivas de ox&iacute;geno</strong> (ROS)</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span class="text-slate-600">Liberaci&oacute;n de <strong class="text-slate-900">&oacute;xido n&iacute;trico</strong> (NO) para vasodilataci&oacute;n</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span class="text-slate-600">Activaci&oacute;n de <strong class="text-slate-900">factores de transcripci&oacute;n</strong> que promueven la reparaci&oacute;n celular</span>
                </li>
              </ul>
            </div>

            <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-8 border border-purple-100">
              <h3 class="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-3">
                <div class="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                Seguridad Cl&iacute;nica
              </h3>
              <p class="text-slate-600 leading-relaxed">
                La fotobiomodulaci&oacute;n utiliza l&aacute;seres de <strong class="text-slate-900">clase III y IIIB</strong>, clasificados como seguros. No produce calor significativo, no es invasiva y no requiere anestesia. La evidencia cient&iacute;fica acumulada respalda su uso seguro en rehabilitaci&oacute;n fonoaudiol&oacute;gica cuando es aplicada por un profesional certificado.
              </p>
            </div>
          </div>

          <div class="space-y-8">
            <div class="bg-slate-50 rounded-lg p-8 border border-slate-200">
              <h3 class="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-3">
                <div class="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                </div>
                Efectos Terap&eacute;uticos
              </h3>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <div class="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-teal-700 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 class="font-semibold text-slate-900">Efecto Antiinflamatorio</h4>
                    <p class="text-slate-600 text-sm">Reduce citoquinas proinflamatorias y edema tisular en la regi&oacute;n orofacial.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-teal-700 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 class="font-semibold text-slate-900">Efecto Analg&eacute;sico</h4>
                    <p class="text-slate-600 text-sm">Modulaci&oacute;n de neurotransmisores del dolor y liberaci&oacute;n de endorfinas.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-teal-700 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 class="font-semibold text-slate-900">Regeneraci&oacute;n Tisular</h4>
                    <p class="text-slate-600 text-sm">Estimula la producci&oacute;n de col&aacute;geno y la reparaci&oacute;n de tejidos da&ntilde;ados.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-teal-700 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 class="font-semibold text-slate-900">Neuromodulaci&oacute;n</h4>
                    <p class="text-slate-600 text-sm">Favorece la neuroplasticidad y la regeneraci&oacute;n de fibras nerviosas perif&eacute;ricas.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-deep-blue-50 rounded-lg p-8 border border-deep-blue-200">
              <h3 class="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-3">
                <div class="w-10 h-10 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                </div>
                Par&aacute;metros T&eacute;cnicos
              </h3>
              <ul class="space-y-2 text-slate-600 text-sm">
                <li class="flex justify-between"><span>Longitud de onda</span><strong class="text-slate-900">660 - 905 nm</strong></li>
                <li class="flex justify-between"><span>Potencia</span><strong class="text-slate-900">50 - 500 mW</strong></li>
                <li class="flex justify-between"><span>Densidad de energ&iacute;a</span><strong class="text-slate-900">1 - 10 J/cm&sup2;</strong></li>
                <li class="flex justify-between"><span>Modo de emisi&oacute;n</span><strong class="text-slate-900">Continuo / Pulsado</strong></li>
                <li class="flex justify-between"><span>Duraci&oacute;n por punto</span><strong class="text-slate-900">30 - 120 seg</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Indicaciones Clinicas -->
    <section class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Indicaciones Cl&iacute;nicas
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Patolog&iacute;as Tratadas con
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Fotobiomodulaci&oacute;n</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            La fotobiomodulaci&oacute;n se utiliza como complemento al tratamiento fonoaudiol&oacute;gico convencional en diversas condiciones cl&iacute;nicas del &aacute;rea orofacial y lar&iacute;ngea.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <!-- Paralisis Facial -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Par&aacute;lisis Facial Perif&eacute;rica</h3>
            <p class="text-slate-400 text-sm mb-3">Estimulaci&oacute;n del nervio facial (VII par craneal) para recuperar la funci&oacute;n motora orofacial.</p>
            <ul class="text-slate-400 text-xs space-y-1">
              <li>- Par&aacute;lisis de Bell</li>
              <li>- Par&aacute;lisis facial post-quir&uacute;rgica</li>
              <li>- Sincinesias faciales</li>
            </ul>
          </div>

          <!-- Disfagia -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Disfagia Orofar&iacute;ngea</h3>
            <p class="text-slate-400 text-sm mb-3">Complemento en la rehabilitaci&oacute;n de la deglici&oacute;n para estimular musculatura supra e infrahioidea.</p>
            <ul class="text-slate-400 text-xs space-y-1">
              <li>- Disfagia post-ACV</li>
              <li>- Disfagia neurodegenerativa</li>
              <li>- Disfagia post-intubaci&oacute;n</li>
            </ul>
          </div>

          <!-- Dolor Orofacial -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Dolor Orofacial</h3>
            <p class="text-slate-400 text-sm mb-3">Manejo del dolor orofacial cr&oacute;nico y agudo mediante efecto analg&eacute;sico y antiinflamatorio.</p>
            <ul class="text-slate-400 text-xs space-y-1">
              <li>- Dolor miofascial</li>
              <li>- Neuralgia del trig&eacute;mino</li>
              <li>- Dolor articular ATM</li>
            </ul>
          </div>

          <!-- Trastornos ATM -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-deep-blue-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Trastornos Temporomandibulares</h3>
            <p class="text-slate-400 text-sm mb-3">Tratamiento del dolor y disfunci&oacute;n de la articulaci&oacute;n temporomandibular (ATM).</p>
            <ul class="text-slate-400 text-xs space-y-1">
              <li>- Disfunci&oacute;n articular ATM</li>
              <li>- Bruxismo y contracturas</li>
              <li>- Limitaci&oacute;n apertura oral</li>
            </ul>
          </div>

          <!-- Cicatrizacion -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Cicatrizaci&oacute;n y Reparaci&oacute;n Tisular</h3>
            <p class="text-slate-400 text-sm mb-3">Aceleraci&oacute;n de la cicatrizaci&oacute;n en tejidos blandos orales y periorales.</p>
            <ul class="text-slate-400 text-xs space-y-1">
              <li>- Post-cirug&iacute;a oral y maxilofacial</li>
              <li>- &Uacute;lceras orales y mucositis</li>
              <li>- Rehabilitaci&oacute;n post-oncol&oacute;gica</li>
            </ul>
          </div>

          <!-- Rehabilitacion Neurologica -->
          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitaci&oacute;n Neurol&oacute;gica</h3>
            <p class="text-slate-400 text-sm mb-3">Complemento en la neurorehabilitaci&oacute;n para potenciar la neuroplasticidad y recuperaci&oacute;n funcional.</p>
            <ul class="text-slate-400 text-xs space-y-1">
              <li>- Accidente cerebrovascular</li>
              <li>- Traumatismo craneoencef&aacute;lico</li>
              <li>- Enfermedades neurodegenerativas</li>
            </ul>
          </div>

        </div>
      </div>
    </section>

    <!-- Beneficios -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Ventajas del Tratamiento</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Beneficios de la
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fotobiomodulaci&oacute;n en Fonoaudiolog&iacute;a</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La fotobiomodulaci&oacute;n ofrece ventajas significativas como complemento al tratamiento fonoaudiol&oacute;gico convencional, potenciando los resultados cl&iacute;nicos.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">No Invasivo</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Procedimiento indoloro que no requiere anestesia ni genera efectos secundarios conocidos. Seguro para todo tipo de pacientes adultos.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Sin Dolor</h3>
            <p class="text-slate-600 text-sm leading-relaxed">El paciente no experimenta dolor durante la aplicaci&oacute;n. Solo puede percibir una sensaci&oacute;n de calor leve o nada en absoluto.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-deep-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Complementa Tratamiento Convencional</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Se integra al plan terap&eacute;utico fonoaudiol&oacute;gico potenciando los resultados de ejercicios y t&eacute;cnicas de rehabilitaci&oacute;n.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Evidencia Cient&iacute;fica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Respaldada por estudios cl&iacute;nicos publicados en revistas indexadas. Protocolos basados en la mejor evidencia disponible.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Resultados M&aacute;s R&aacute;pidos</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Al combinar PBM con terapia convencional, se pueden observar mejoras cl&iacute;nicas en menos tiempo de tratamiento.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Compatible con Otras Terapias</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Puede combinarse con electroestimulaci&oacute;n, ejercicios miofuncionales, maniobras deglutorias y otras intervenciones.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- Equipamiento y Protocolos en CENAD -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-deep-blue-50 to-teal-50 border border-deep-blue-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-deep-blue-700 to-teal-600 bg-clip-text text-transparent">Nuestro Centro</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Equipamiento y Protocolos
            <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">en CENAD Concepci&oacute;n</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            Contamos con equipamiento de &uacute;ltima generaci&oacute;n y protocolos cl&iacute;nicos espec&iacute;ficos para cada patolog&iacute;a, desarrollados con base en la evidencia cient&iacute;fica actual.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">

          <!-- Equipamiento -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 shadow-sm">
            <h3 class="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              Equipamiento Disponible
            </h3>
            <div class="space-y-4">
              <div class="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div class="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">L&aacute;ser Terap&eacute;utico de Baja Potencia</h4>
                  <p class="text-slate-600 text-sm">Equipos clase IIIB con m&uacute;ltiples longitudes de onda (660nm rojo, 808nm infrarrojo) para tratamiento de tejidos superficiales y profundos.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div class="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Protocolos por Patolog&iacute;a</h4>
                  <p class="text-slate-600 text-sm">Par&aacute;metros dosim&eacute;tricos espec&iacute;ficos para cada condici&oacute;n cl&iacute;nica: par&aacute;lisis facial, disfagia, TTM, dolor orofacial.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div class="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Gafas de Protecci&oacute;n</h4>
                  <p class="text-slate-600 text-sm">Elementos de protecci&oacute;n ocular para paciente y profesional durante cada sesi&oacute;n de tratamiento.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Protocolos Clinicos -->
          <div class="bg-white rounded-lg border border-slate-200 p-8 shadow-sm">
            <h3 class="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <div class="w-12 h-12 bg-deep-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-deep-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              Protocolos Cl&iacute;nicos
            </h3>
            <div class="space-y-4">
              <div class="flex items-start gap-4 p-4 bg-deep-blue-50 rounded-lg">
                <div class="w-10 h-10 bg-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-deep-blue-800 font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Evaluaci&oacute;n Inicial</h4>
                  <p class="text-slate-600 text-sm">Evaluaci&oacute;n fonoaudiol&oacute;gica integral para determinar la indicaci&oacute;n y los par&aacute;metros &oacute;ptimos de PBM.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 bg-deep-blue-50 rounded-lg">
                <div class="w-10 h-10 bg-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-deep-blue-800 font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Plan de Tratamiento Personalizado</h4>
                  <p class="text-slate-600 text-sm">Dise&ntilde;o de protocolo con dosimetr&iacute;a espec&iacute;fica, frecuencia de sesiones y objetivos terap&eacute;uticos medibles.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 bg-deep-blue-50 rounded-lg">
                <div class="w-10 h-10 bg-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-deep-blue-800 font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Aplicaci&oacute;n y Seguimiento</h4>
                  <p class="text-slate-600 text-sm">Sesiones de 20-40 minutos con monitoreo continuo del progreso cl&iacute;nico y ajuste de par&aacute;metros seg&uacute;n respuesta.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 bg-deep-blue-50 rounded-lg">
                <div class="w-10 h-10 bg-deep-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-deep-blue-800 font-bold text-sm">4</span>
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Reevaluaci&oacute;n y Alta</h4>
                  <p class="text-slate-600 text-sm">Reevaluaci&oacute;n peri&oacute;dica con instrumentos estandarizados para documentar el progreso y planificar el alta.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Ubicacion -->
        <div class="mt-16 bg-white rounded-lg border border-slate-200 p-8 shadow-sm">
          <div class="flex flex-col md:flex-row items-center gap-8">
            <div class="flex-shrink-0">
              <div class="w-20 h-20 bg-gradient-to-br from-teal-100 to-deep-blue-100 rounded-full flex items-center justify-center">
                <svg class="w-10 h-10 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
            </div>
            <div>
              <h3 class="text-2xl font-bold text-slate-900 mb-2">CENAD &mdash; Centro de Atenci&oacute;n</h3>
              <p class="text-slate-600 mb-1"><strong>Direcci&oacute;n:</strong> O'Higgins 236, Of. 411, Concepci&oacute;n</p>
              <p class="text-slate-600 mb-1"><strong>Profesional:</strong> Carolina Henr&iacute;quez, Fonoaudi&oacute;loga certificada en Fotobiomodulaci&oacute;n</p>
              <p class="text-slate-600"><strong>Horario:</strong> Lunes a Viernes, 09:00 - 18:00 hrs</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
              <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Preguntas Frecuentes</span>
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              Dudas Sobre
              <span class="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Fotobiomodulaci&oacute;n</span>
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed">
              Respuestas a las preguntas m&aacute;s comunes sobre el uso de la fotobiomodulaci&oacute;n en fonoaudiolog&iacute;a.
            </p>
          </div>

          <div class="space-y-4">
            <div v-for="(faq, index) in faqs" :key="index" class="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden">
              <button
                @click="toggleFaq(index)"
                class="w-full flex items-center justify-between p-6 text-left hover:bg-slate-100 transition-colors"
              >
                <h3 class="text-lg font-semibold text-slate-900 pr-4">{{ faq.question }}</h3>
                <svg
                  class="w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-200"
                  :class="{ 'rotate-180': faq.open }"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div v-show="faq.open" class="px-6 pb-6">
                <p class="text-slate-600 leading-relaxed">{{ faq.answer }}</p>
              </div>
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
            Agenda Tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Comienza Tu Tratamiento con
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Fotobiomodulaci&oacute;n</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
            Consulta con Carolina Henr&iacute;quez, fonoaudi&oacute;loga certificada en fotobiomodulaci&oacute;n, para evaluar si este tratamiento es adecuado para tu caso cl&iacute;nico. Atenci&oacute;n presencial en CENAD, Concepci&oacute;n.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/56942614585?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20fotobiomodulaci%C3%B3n%20en%20fonoaudiolog%C3%ADa" target="_blank" rel="noopener noreferrer"
              class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
              <span class="flex items-center gap-2">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path>
                </svg>
                Agendar por WhatsApp
                <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </span>
            </a>

            <NuxtLink to="/contact"
              class="group inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 transition-all duration-200 hover:bg-white/20 hover:shadow-md">
              <span class="flex items-center gap-2">
                Contactar por Formulario
              </span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const faqs = ref([
  {
    question: '¿Qué es la fotobiomodulación y cómo funciona en fonoaudiología?',
    answer: 'La fotobiomodulación (PBM) es una técnica terapéutica que utiliza luz láser de baja potencia para estimular procesos de reparación celular. En fonoaudiología, se aplica sobre los tejidos orofaciales y laríngeos para promover la regeneración tisular, reducir la inflamación y el dolor, y potenciar los resultados de la rehabilitación convencional. La luz láser actúa a nivel mitocondrial, aumentando la producción de ATP y activando cascadas de señalización celular.',
    open: false
  },
  {
    question: '¿Es doloroso el tratamiento con fotobiomodulación?',
    answer: 'No, la fotobiomodulación es un procedimiento completamente indoloro. El paciente puede percibir una leve sensación de calor en la zona de aplicación o no sentir nada en absoluto. No requiere anestesia y no produce efectos secundarios conocidos cuando es aplicada correctamente por un profesional certificado. Las sesiones duran entre 20 y 40 minutos dependiendo del protocolo.',
    open: false
  },
  {
    question: '¿Cuántas sesiones de fotobiomodulación necesito?',
    answer: 'El número de sesiones varía según la patología y la respuesta individual del paciente. En general, los protocolos incluyen entre 8 y 20 sesiones, con una frecuencia de 2 a 3 veces por semana. Para parálisis facial, por ejemplo, el tratamiento puede extenderse entre 8 y 12 semanas. Carolina Henríquez evalúa cada caso de forma individual y diseña un plan de tratamiento personalizado con objetivos medibles.',
    open: false
  },
  {
    question: '¿La fotobiomodulación reemplaza la terapia fonoaudiológica convencional?',
    answer: 'No, la fotobiomodulación no reemplaza la terapia fonoaudiológica convencional. Es un complemento que potencia los resultados del tratamiento. Se utiliza junto con ejercicios miofuncionales, maniobras deglutorias, electroestimulación y otras técnicas de rehabilitación. La combinación de PBM con terapia convencional ha demostrado mejores resultados clínicos que cualquiera de las dos por separado.',
    open: false
  },
  {
    question: '¿Quién puede recibir tratamiento con fotobiomodulación en CENAD?',
    answer: 'El tratamiento está disponible para pacientes adultos con indicación fonoaudiológica que presenten parálisis facial, disfagia, dolor orofacial, trastornos temporomandibulares, necesidad de cicatrización tisular o rehabilitación neurológica. Existen algunas contraindicaciones como embarazo, presencia de tumores activos en la zona de aplicación y fotosensibilidad. Carolina Henríquez realiza una evaluación integral previa para determinar si el tratamiento es adecuado para cada paciente.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Fotobiomodulación en Fonoaudiología en Concepción - Laserterapia | FONOCAROH',
  description: 'Servicio de fotobiomodulación (PBM) aplicada a fonoaudiología en Concepción. Tratamiento láser de baja potencia para parálisis facial, disfagia, dolor orofacial y trastornos ATM. Carolina Henríquez, CENAD.',
  keywords: 'fotobiomodulación fonoaudiología Concepción, laserterapia fonoaudiología, PBM fonoaudiología, láser terapéutico fonoaudiología, parálisis facial tratamiento Concepción, disfagia fotobiomodulación, Carolina Henríquez fotobiomodulación',
  ogTitle: 'Fotobiomodulación en Fonoaudiología - CENAD Concepción | FONOCAROH',
  ogDescription: 'Laserterapia de baja potencia aplicada a rehabilitación orofacial. Parálisis facial, disfagia, dolor orofacial. Carolina Henríquez, CENAD Concepción.',
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/servicios/fotobiomodulacion',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Fotobiomodulación en Fonoaudiología - Concepción | FONOCAROH',
  twitterDescription: 'Servicio de laserterapia aplicada a fonoaudiología. Tratamiento de parálisis facial, disfagia y dolor orofacial en CENAD, Concepción.'
})

// Structured Data - JSON-LD
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Fotobiomodulación en Fonoaudiología en Concepción",
        "description": "Servicio de fotobiomodulación (PBM) aplicada a fonoaudiología. Tratamiento láser de baja potencia para parálisis facial, disfagia, dolor orofacial y trastornos ATM.",
        "url": "https://fonocaroh.com/servicios/fotobiomodulacion",
        "specialty": "Speech-Language Pathology",
        "about": {
          "@type": "MedicalTherapy",
          "name": "Fotobiomodulación",
          "alternateName": ["Photobiomodulation", "LLLT", "Low-Level Laser Therapy", "Laserterapia de baja potencia"],
          "medicalSpecialty": "Speech-Language Pathology"
        },
        "mainEntity": {
          "@type": "MedicalBusiness",
          "name": "FONOCAROH - Carolina Henríquez Fonoaudióloga",
          "telephone": "+56942614585",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Libertador Gral. Bernardo O'Higgins 236, Oficina 411",
            "addressLocality": "Concepción",
            "addressRegion": "Bío Bío",
            "postalCode": "4030000",
            "addressCountry": "CL"
          }
        }
      })
    },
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
            "name": "Servicios",
            "item": "https://fonocaroh.com/servicios"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Fotobiomodulación en Fonoaudiología",
            "item": "https://fonocaroh.com/servicios/fotobiomodulacion"
          }
        ]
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
            "name": "¿Qué es la fotobiomodulación y cómo funciona en fonoaudiología?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La fotobiomodulación (PBM) es una técnica terapéutica que utiliza luz láser de baja potencia para estimular procesos de reparación celular. En fonoaudiología, se aplica sobre los tejidos orofaciales y laríngeos para promover la regeneración tisular, reducir la inflamación y el dolor, y potenciar los resultados de la rehabilitación convencional."
            }
          },
          {
            "@type": "Question",
            "name": "¿Es doloroso el tratamiento con fotobiomodulación?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, la fotobiomodulación es un procedimiento completamente indoloro. El paciente puede percibir una leve sensación de calor en la zona de aplicación o no sentir nada en absoluto. No requiere anestesia y no produce efectos secundarios conocidos."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cuántas sesiones de fotobiomodulación necesito?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El número de sesiones varía según la patología y la respuesta individual. En general, los protocolos incluyen entre 8 y 20 sesiones, con una frecuencia de 2 a 3 veces por semana. Para parálisis facial, el tratamiento puede extenderse entre 8 y 12 semanas."
            }
          },
          {
            "@type": "Question",
            "name": "¿La fotobiomodulación reemplaza la terapia fonoaudiológica convencional?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, la fotobiomodulación no reemplaza la terapia fonoaudiológica convencional. Es un complemento que potencia los resultados del tratamiento. Se utiliza junto con ejercicios miofuncionales, maniobras deglutorias, electroestimulación y otras técnicas de rehabilitación."
            }
          },
          {
            "@type": "Question",
            "name": "¿Quién puede recibir tratamiento con fotobiomodulación en CENAD?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El tratamiento está disponible para pacientes adultos con indicación fonoaudiológica que presenten parálisis facial, disfagia, dolor orofacial, trastornos temporomandibulares o necesidad de cicatrización tisular. Existen contraindicaciones como embarazo, tumores activos y fotosensibilidad."
            }
          }
        ]
      })
    }
  ]
})
</script>


