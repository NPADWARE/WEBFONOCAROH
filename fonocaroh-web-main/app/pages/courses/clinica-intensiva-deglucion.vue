<template>
  <div class="min-h-screen">
    <!-- SECCIÓN 1: HÉROE -->
    <section class="relative min-h-screen bg-gradient-to-br from-pink-500 via-purple-600 to-pink-600 overflow-hidden">
      <!-- Animated background elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute w-96 h-96 bg-pink-400 rounded-full blur-3xl opacity-20 -top-48 -left-48 animate-blob"></div>
        <div class="absolute w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20 -bottom-48 -right-48 animate-blob [animation-delay:2s]"></div>
        <div class="absolute w-96 h-96 bg-pink-300 rounded-full blur-3xl opacity-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-blob [animation-delay:4s]"></div>
      </div>

      <!-- Content -->
      <div class="relative z-10 container mx-auto px-6 py-32">
        <div class="max-w-5xl mx-auto text-center">
          <!-- Logo/Brand accent -->
          <div class="mb-8 inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2">
            <p class="text-white font-semibold tracking-wide">FONOCAROH PRESENTA</p>
          </div>

          <!-- H1 Title -->
          <h1 class="text-5xl md:text-7xl font-black text-white mb-8 leading-tight drop-shadow-lg">
            Mentoría Clínica Intensiva: Manejo Avanzado de Deglución y Vía Aérea
          </h1>

          <!-- Subtitle -->
          <h2 class="text-2xl md:text-3xl text-white/95 font-medium leading-relaxed mb-12 max-w-4xl mx-auto drop-shadow-md">
            No serás un número en un auditorio. Serás uno de los únicos 3 profesionales trabajando codo a codo conmigo. Corrección inmediata de tu técnica manual. Feedback en tiempo real.
          </h2>

          <!-- CTA Principal -->
          <div class="flex flex-col items-center gap-6 mb-8">
            <a href="https://wa.link/1e0e4v"
               target="_blank"
               rel="noopener noreferrer"
               class="inline-block bg-white text-purple-600 hover:bg-gray-100 rounded-full px-12 py-5 font-black text-xl shadow-2xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300">
              POSTULAR A UNO DE LOS 3 CUPOS
            </a>

            <!-- Elemento de urgencia -->
            <div class="bg-yellow-400 text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl border-4 border-yellow-300 animate-pulse-slow">
              ⚠️ ATENCIÓN: SÓLO 3 CUPOS DISPONIBLES
            </div>
          </div>

          <!-- Detalles clave -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
              <div class="text-4xl font-black text-white mb-2">6 Horas</div>
              <div class="text-white/90">Práctica Intensiva</div>
            </div>
            <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
              <div class="text-4xl font-black text-white mb-2">+10 Herramientas</div>
              <div class="text-white/90">De Vanguardia</div>
            </div>
            <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
              <div class="text-4xl font-black text-white mb-2">3 Meses</div>
              <div class="text-white/90">Acceso GRATIS a Cursos</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Wave divider -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
                fill="white"/>
        </svg>
      </div>
    </section>

    <!-- SECCIÓN VSL: VIDEO -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-5xl mx-auto">
          <!-- Video Header -->
          <div class="text-center mb-10">
            <h2 class="text-3xl md:text-4xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Descubre Cómo Esta Clínica Transformará Tu Práctica
            </h2>
            <p class="text-lg text-gray-600">
              Ve exactamente lo que aprenderás y cómo lo aplicarás desde el día siguiente
            </p>
          </div>

          <!-- Video Container -->
          <div class="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-transparent" style="background-image: linear-gradient(white, white), linear-gradient(to right, #ec4899, #a855f7); background-origin: border-box; background-clip: padding-box, border-box;">
            <div class="relative" style="padding-bottom: 56.25%; height: 0;">
              <iframe
                class="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/kbZ_Z_TuAm0?rel=0&modestbranding=1"
                title="Clínica Intensiva de Deglución"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
          </div>

          <!-- Video CTA -->
          <div class="text-center mt-10">
            <p class="text-xl text-gray-700 mb-6">
              ¿Listo para dar el siguiente paso en tu carrera?
            </p>
            <a href="https://wa.link/1e0e4v"
               target="_blank"
               rel="noopener noreferrer"
               class="inline-block bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full px-10 py-4 font-bold text-lg shadow-xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300">
              HABLAR CON ADMISIÓN
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 2: EL PROBLEMA -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              ¿Sabes la teoría pero te falta la confianza para APLICARLA?
            </h2>
            <div class="w-24 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full mb-8"></div>
          </div>

          <!-- Content -->
          <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-10 md:p-12 shadow-xl border border-pink-100">
            <p class="text-xl text-gray-700 leading-relaxed mb-8">
              El diplomado te dio el título, pero <strong class="text-purple-600">no la mano clínica</strong>. Lees papers, ves webinars y conoces los nombres: <strong class="text-purple-600">CTAR, EMST, VNM, sEMG</strong>. Sabes que existen protocolos basados en evidencia. Pero en la consulta, frente al paciente con disfagia, te enfrentas a la misma duda recurrente:
            </p>

            <div class="bg-white rounded-2xl p-8 shadow-lg mb-8 border-l-4 border-pink-500">
              <ul class="space-y-4 text-lg text-gray-700">
                <li class="flex items-start">
                  <span class="text-pink-500 mr-3 text-2xl">•</span>
                  <em>¿Lo estoy haciendo bien o sólo parece que funciona?</em>
                </li>
                <li class="flex items-start">
                  <span class="text-purple-500 mr-3 text-2xl">•</span>
                  <em>¿Qué haces cuando el paciente se fatiga y el sEMG no marca lo que esperabas?</em>
                </li>
                <li class="flex items-start">
                  <span class="text-pink-500 mr-3 text-2xl">•</span>
                  <em>¿Cómo justificas tus decisiones clínicas más allá de "me parece que traga mejor"?</em>
                </li>
              </ul>
            </div>

            <!-- El Costo de Esperar -->
            <div class="bg-gradient-to-r from-purple-900 to-pink-900 rounded-2xl p-8 text-white">
              <h3 class="text-2xl font-bold mb-4">El Costo de Esperar</h3>
              <p class="text-lg leading-relaxed text-white/95">
                La rehabilitación de la deglución no permite el manejo empírico. El paciente crítico —<strong>tu paciente</strong>— exige precisión, objetividad y protocolos que funcionen desde la primera sesión. No puedes darte el lujo de "ir probando". Y no deberías tener que hacerlo solo. <strong>En esta mentoría de 6 horas, eliminamos la duda.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 3: LA SOLUCIÓN -->
    <section class="py-24 bg-gradient-to-br from-pink-50 via-purple-50 to-white">
      <div class="container mx-auto px-6">
        <div class="max-w-5xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-6xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Deja de ser un espectador.<br>Conviértete en un experto en 6 horas.
            </h2>
            <div class="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-pink-600 mx-auto rounded-full mb-8"></div>
          </div>

          <!-- Content Grid -->
          <div class="lg:grid lg:grid-cols-2 gap-12 items-center mb-12">
            <!-- Left: Image placeholder -->
            <div class="mb-8 lg:mb-0">
              <div class="relative rounded-3xl overflow-hidden shadow-2xl">
                <div class="aspect-[4/3] bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <div class="text-center text-white p-8">
                    <div class="text-6xl mb-4">🎯</div>
                    <div class="text-2xl font-bold">Práctica Intensiva</div>
                    <div class="text-lg opacity-90">Supervisión 1:3</div>
                  </div>
                </div>
                <!-- Badge overlay -->
                <div class="absolute top-6 right-6 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-bold shadow-lg">
                  EXCLUSIVO
                </div>
              </div>
            </div>

            <!-- Right: Content -->
            <div>
              <p class="text-xl text-gray-700 leading-relaxed mb-6">
                He diseñado esta mentoría intensiva como la <strong class="text-purple-600">pasantía clínica que a todos nos hubiese gustado tener</strong>.
              </p>

              <p class="text-xl text-gray-700 leading-relaxed mb-6">
                Olvídate de los cursos masivos donde eres uno más entre cien. Durante 6 horas, <strong class="text-pink-600">sólo 3 profesionales y yo</strong> trabajaremos codo a codo, aplicando directamente las herramientas más avanzadas sobre casos clínicos reales. <strong class="text-purple-600">Ratio 1:3</strong>. Supervisión total.
              </p>

              <div class="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-purple-500 mb-6">
                <p class="text-lg text-gray-700">
                  Esto <strong class="text-purple-600">NO es un curso teórico</strong>. Es una jornada de práctica deliberada, con supervisión experta 1:3, donde cada minuto está diseñado para que salgas de aquí con la <strong class="text-pink-600">confianza y la competencia</strong> para implementar todo al día siguiente en tu consulta. <strong class="text-purple-600">Corrección inmediata de tu técnica manual. Feedback en tiempo real.</strong>
                </p>
              </div>

              <div class="text-center md:text-left">
                <div class="inline-block bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl px-8 py-4 font-black text-2xl shadow-lg">
                  No más dudas. Sólo dominio.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 4: EL ARSENAL TERAPÉUTICO -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Tu Kit de Herramientas Prácticas:<br>Esto es todo lo que usarás
            </h2>
            <div class="w-24 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full mb-8"></div>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto">
              No solo verás una presentación. Tendrás estas herramientas <strong class="text-purple-600">en tus manos</strong> y aprenderás a diseñar protocolos clínicos precisos con cada una de ellas.
            </p>
          </div>

          <!-- Tools Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Tool Category 1 -->
            <div class="bg-gradient-to-br from-pink-50 to-white rounded-3xl p-8 shadow-xl border border-pink-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span class="text-3xl">🔍</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Evaluación Objetiva</h3>
              </div>
              <ul class="space-y-3">
                <li class="flex items-start text-gray-700">
                  <span class="text-pink-500 mr-3 text-xl">✓</span>
                  <span>Cámara Endoscópica Intraoral</span>
                </li>
                <li class="flex items-start text-gray-700">
                  <span class="text-pink-500 mr-3 text-xl">✓</span>
                  <span>Flujómetro (Peak Flow)</span>
                </li>
              </ul>
            </div>

            <!-- Tool Category 2 -->
            <div class="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span class="text-3xl">💪</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Fortalecimiento Muscular</h3>
              </div>
              <ul class="space-y-3">
                <li class="flex items-start text-gray-700">
                  <span class="text-purple-500 mr-3 text-xl">✓</span>
                  <span>Balón terapéutico (CTAR/JOAR)</span>
                </li>
                <li class="flex items-start text-gray-700">
                  <span class="text-purple-500 mr-3 text-xl">✓</span>
                  <span>Neck line (resistencia progresiva)</span>
                </li>
                <li class="flex items-start text-gray-700">
                  <span class="text-purple-500 mr-3 text-xl">✓</span>
                  <span>Guías de entrenamiento lingual</span>
                </li>
              </ul>
            </div>

            <!-- Tool Category 3 -->
            <div class="bg-gradient-to-br from-pink-50 to-white rounded-3xl p-8 shadow-xl border border-pink-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span class="text-3xl">🫁</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Fortalecimiento Respiratorio</h3>
              </div>
              <ul class="space-y-3">
                <li class="flex items-start text-gray-700">
                  <span class="text-pink-500 mr-3 text-xl">✓</span>
                  <span>Entrenamiento de la Musculatura Espiratoria (EMST)</span>
                </li>
              </ul>
            </div>

            <!-- Tool Category 4 -->
            <div class="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span class="text-3xl">🧠</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Terapia Sensorial</h3>
              </div>
              <ul class="space-y-3">
                <li class="flex items-start text-gray-700">
                  <span class="text-purple-500 mr-3 text-xl">✓</span>
                  <span>Estimuladores de lengua y faringe</span>
                </li>
                <li class="flex items-start text-gray-700">
                  <span class="text-purple-500 mr-3 text-xl">✓</span>
                  <span>Terapia de chips de hielo</span>
                </li>
              </ul>
            </div>

            <!-- Tool Category 5 -->
            <div class="bg-gradient-to-br from-pink-50 to-white rounded-3xl p-8 shadow-xl border border-pink-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span class="text-3xl">🍽️</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Manejo de Texturas</h3>
              </div>
              <ul class="space-y-3">
                <li class="flex items-start text-gray-700">
                  <span class="text-pink-500 mr-3 text-xl">✓</span>
                  <span>Terapia de espuma (higiene oral)</span>
                </li>
                <li class="flex items-start text-gray-700">
                  <span class="text-pink-500 mr-3 text-xl">✓</span>
                  <span>Espesante en base de goma</span>
                </li>
                <li class="flex items-start text-gray-700">
                  <span class="text-pink-500 mr-3 text-xl">✓</span>
                  <span>Productos Gelatein</span>
                </li>
              </ul>
            </div>

            <!-- Tool Category 6 -->
            <div class="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span class="text-3xl">🎯</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Terapia Coadyuvante</h3>
              </div>
              <ul class="space-y-3">
                <li class="flex items-start text-gray-700">
                  <span class="text-purple-500 mr-3 text-xl">✓</span>
                  <span>Vendaje Neuromuscular (VNM)</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Bottom Highlight -->
          <div class="mt-12 text-center">
            <div class="inline-block bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl px-10 py-6 shadow-2xl">
              <p class="text-xl md:text-2xl font-bold">
                Cada herramienta, cada técnica, cada protocolo: <br class="hidden md:block">dominado bajo supervisión experta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 5: EL SIGUIENTE NIVEL - sEMG -->
    <section class="py-24 bg-gradient-to-br from-purple-900 via-pink-900 to-purple-900 text-white relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 overflow-hidden opacity-10">
        <div class="absolute w-96 h-96 bg-white rounded-full blur-3xl top-0 left-0"></div>
        <div class="absolute w-96 h-96 bg-white rounded-full blur-3xl bottom-0 right-0"></div>
      </div>

      <div class="container mx-auto px-6 relative z-10">
        <div class="max-w-5xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-12">
            <div class="inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-6">
              <p class="font-semibold tracking-wide">EL SIGUIENTE NIVEL</p>
            </div>
            <h2 class="text-4xl md:text-5xl font-black mb-8">
              El Paso Hacia la Objetividad Total:<br>Electromiografía (sEMG)
            </h2>
            <div class="w-24 h-1.5 bg-white mx-auto rounded-full mb-8"></div>
          </div>

          <!-- Content Grid -->
          <div class="lg:grid lg:grid-cols-2 gap-12 items-center">
            <!-- Left: Content -->
            <div>
              <p class="text-xl leading-relaxed mb-6 text-white/95">
                Durante el workshop, te enseñaré <strong>el porqué de la objetividad</strong> y cómo la <strong>Electromiografía de Superficie (sEMG)</strong> es la herramienta definitiva para medir la fuerza, la fatiga y el biofeedback en tiempo real.
              </p>

              <p class="text-xl leading-relaxed mb-8 text-white/95">
                Comprenderás los fundamentos de la sEMG y su integración en protocolos de rehabilitación de alto rendimiento.
              </p>

              <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                <div class="flex items-start">
                  <span class="text-3xl mr-4">💡</span>
                  <div>
                    <h3 class="font-bold text-lg mb-2">Nota Importante:</h3>
                    <p class="text-white/90">
                      Veremos los fundamentos de la sEMG y su aplicación clínica. El equipo (EMG One) se compra por separado y es el upgrade natural para quienes buscan la <strong>máxima precisión diagnóstica</strong> y un diferenciador competitivo en su práctica.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Visual representation -->
            <div class="mt-8 lg:mt-0">
              <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div class="text-center mb-6">
                  <div class="text-6xl mb-4">📊</div>
                  <h3 class="text-2xl font-bold mb-2">Medición Objetiva</h3>
                  <p class="text-white/80">El estándar de oro en evaluación</p>
                </div>
                <div class="space-y-4">
                  <div class="flex items-center bg-white/10 rounded-xl p-4">
                    <span class="text-2xl mr-3">✓</span>
                    <span>Medición de fuerza muscular</span>
                  </div>
                  <div class="flex items-center bg-white/10 rounded-xl p-4">
                    <span class="text-2xl mr-3">✓</span>
                    <span>Análisis de fatiga</span>
                  </div>
                  <div class="flex items-center bg-white/10 rounded-xl p-4">
                    <span class="text-2xl mr-3">✓</span>
                    <span>Biofeedback en tiempo real</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 6: EL BONO IRRESISTIBLE -->
    <section class="py-24 bg-gradient-to-br from-pink-50 via-purple-50 to-white">
      <div class="container mx-auto px-6">
        <div class="max-w-5xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-16">
            <div class="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 rounded-full px-6 py-2 mb-6 font-bold shadow-lg">
              🎁 BONO EXCLUSIVO
            </div>
            <h2 class="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Un Regalo para Sellar tu Experiencia:<br>3 Meses de Acceso TOTAL
            </h2>
            <div class="w-24 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full mb-8"></div>
          </div>

          <!-- Bono Card -->
          <div class="relative">
            <!-- Decorative glow -->
            <div class="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-3xl blur-2xl opacity-20"></div>

            <div class="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-transparent" style="background-image: linear-gradient(white, white), linear-gradient(to right, #ec4899, #a855f7); background-origin: border-box; background-clip: padding-box, border-box;">
              <div class="p-10 md:p-12">
                <div class="text-center mb-8">
                  <div class="text-6xl mb-4">🚀</div>
                  <p class="text-2xl md:text-3xl text-gray-700 leading-relaxed mb-6">
                    Quiero que tengas <strong class="text-purple-600">todo</strong>. Que esta experiencia sea el punto de inflexión definitivo en tu carrera.
                  </p>
                  <p class="text-xl text-gray-600">
                    Por eso, al asegurar tu cupo en esta pasantía, recibirás un <strong class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">REGALO EXCLUSIVO</strong>:
                  </p>
                </div>

                <div class="bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl p-8 md:p-10 text-white text-center mb-8 shadow-xl">
                  <h3 class="text-3xl md:text-4xl font-black mb-4">
                    3 meses de acceso ilimitado a<br>TODOS LOS CURSOS de la academia Fonocaroh
                  </h3>
                  <div class="inline-block bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 mt-4">
                    <p class="text-lg font-semibold">Valorado en más de $180.000 CLP — GRATIS con tu cupo</p>
                  </div>
                </div>

                <!-- What's included -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">✓</span>
                    </div>
                    <div>
                      <h4 class="font-bold text-gray-800 mb-1">Evaluación neurológica</h4>
                      <p class="text-gray-600 text-sm">Protocolos completos de valoración</p>
                    </div>
                  </div>
                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">✓</span>
                    </div>
                    <div>
                      <h4 class="font-bold text-gray-800 mb-1">Manejo respiratorio</h4>
                      <p class="text-gray-600 text-sm">Técnicas avanzadas de rehabilitación</p>
                    </div>
                  </div>
                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">✓</span>
                    </div>
                    <div>
                      <h4 class="font-bold text-gray-800 mb-1">Protocolos avanzados</h4>
                      <p class="text-gray-600 text-sm">Deglución y neurorehabilitación</p>
                    </div>
                  </div>
                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">✓</span>
                    </div>
                    <div>
                      <h4 class="font-bold text-gray-800 mb-1">Casos clínicos complejos</h4>
                      <p class="text-gray-600 text-sm">Análisis detallado y resolución</p>
                    </div>
                  </div>
                </div>

                <div class="mt-10 text-center">
                  <p class="text-2xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    No solo dominarás las herramientas.<br>Dominarás el ecosistema completo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 7: LOGÍSTICA Y CTA FINAL -->
    <section id="inscripcion" class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-5xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              La Inversión en tu Futuro Clínico
            </h2>
            <div class="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-pink-600 mx-auto rounded-full"></div>
          </div>

          <!-- Main Card -->
          <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl shadow-2xl overflow-hidden border-2 border-pink-100">
            <!-- Header with price -->
            <div class="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 md:p-12 text-center">
              <!-- Price Anchoring -->
              <div class="mb-6">
                <div class="text-2xl md:text-3xl mb-2 opacity-90">
                  Ecuación de Valor:
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-4 border border-white/20">
                  <div class="flex items-center justify-center gap-3 mb-2">
                    <span class="text-2xl md:text-3xl">Mentoría Clínica:</span>
                    <span class="text-3xl md:text-4xl font-bold">$450.000</span>
                  </div>
                  <div class="flex items-center justify-center gap-3 mb-2">
                    <span class="text-2xl md:text-3xl">Bono (3 meses Full Access):</span>
                    <span class="text-3xl md:text-4xl font-bold">$180.000</span>
                  </div>
                  <div class="border-t-2 border-white/40 my-4"></div>
                  <div class="flex items-center justify-center gap-3">
                    <span class="text-2xl md:text-3xl">Valor Total Real:</span>
                    <span class="text-4xl md:text-5xl font-black line-through opacity-75">$630.000</span>
                  </div>
                </div>
              </div>
              <div class="mb-4">
                <div class="text-3xl md:text-4xl mb-2">Tu Inversión Hoy:</div>
                <span class="text-6xl md:text-8xl font-black">$450.000</span>
                <span class="text-3xl md:text-4xl ml-2">CLP</span>
              </div>
              <div class="bg-yellow-400 text-gray-900 rounded-xl px-6 py-3 inline-block font-bold text-lg md:text-xl">
                ¡AHORRAS $180.000 y obtienes la mentoría práctica!
              </div>
            </div>

            <!-- Details -->
            <div class="p-8 md:p-12">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <!-- Left column -->
                <div class="space-y-6">
                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">📋</span>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800 text-lg mb-1">Formato</h3>
                      <p class="text-gray-600">Workshop Clínico Intensivo<br>(Teórico-Práctico)</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">📅</span>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800 text-lg mb-1">Fecha</h3>
                      <p class="text-gray-600">Sábado, 6 de Diciembre 2025</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">⏰</span>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800 text-lg mb-1">Horario</h3>
                      <p class="text-gray-600">10:00 a 16:00 hrs<br>(6 horas de práctica intensiva)</p>
                    </div>
                  </div>
                </div>

                <!-- Right column -->
                <div class="space-y-6">
                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">📍</span>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800 text-lg mb-1">Modalidad</h3>
                      <p class="text-gray-600">[Presencial en Santiago / Online Sincrónico]</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">👥</span>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800 text-lg mb-1">Cupos</h3>
                      <p class="font-bold text-pink-600">SÓLO 3 PERSONAS</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span class="text-white text-xl">✨</span>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800 text-lg mb-1">Incluye</h3>
                      <p class="text-gray-600">Todos los materiales +<br>3 meses Academia Fonocaroh</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Warning Box -->
              <div class="bg-gradient-to-r from-yellow-50 to-orange-50 border-4 border-yellow-300 rounded-2xl p-8 mb-8">
                <div class="flex items-start">
                  <span class="text-5xl mr-4">⚠️</span>
                  <div>
                    <h3 class="text-2xl font-black text-gray-900 mb-3">ÚLTIMA ADVERTENCIA:</h3>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                      Esta mentoría está diseñada para <strong class="text-orange-600">3 personas</strong> por una razón: necesito poder supervisar personalmente cada movimiento, cada técnica, cada protocolo que ejecutes. <strong class="text-orange-600">Ratio 1:3.</strong> No 1:10, no 1:20. <strong>1:3.</strong>
                    </p>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                      No puedo garantizar esa calidad con más profesionales. Y no voy a comprometer la experiencia ni tu aprendizaje.
                    </p>
                    <p class="text-xl font-bold text-gray-900">
                      Los 3 cupos se llenan rápido. Siempre. No esperes.
                    </p>
                  </div>
                </div>
              </div>

              <!-- CTA Button -->
              <div class="text-center">
                <a href="https://wa.link/1e0e4v"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="inline-block bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full px-16 py-6 font-black text-2xl shadow-2xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300">
                  POSTULAR A UNO DE LOS 3 CUPOS<br><span class="text-lg">(HABLAR CON ADMISIÓN)</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Testimonial -->
          <div class="mt-16">
            <div class="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-gray-100">
              <div class="flex items-start">
                <div class="text-5xl mr-6 text-purple-500">"</div>
                <div>
                  <p class="text-xl text-gray-700 italic leading-relaxed mb-6">
                    Después de años estudiando teoría, este workshop fue lo que necesitaba. En 6 horas aprendí más que en 6 meses de webinars. Volví a mi consulta con total seguridad.
                  </p>
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mr-4"></div>
                    <div>
                      <p class="font-bold text-gray-800">María González</p>
                      <p class="text-gray-600">Fonoaudióloga Clínica</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact info -->
          <div id="contacto" class="mt-16 text-center">
            <p class="text-xl text-gray-600">
              ¿Preguntas? Escríbenos a <a href="mailto:contacto@fonocaroh.com" class="text-purple-600 font-bold hover:text-pink-600 transition-colors">contacto@fonocaroh.com</a>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
// SEO Meta tags
useHead({
  title: 'Mentoría Clínica Intensiva: Manejo Avanzado de Deglución y Vía Aérea - Fonocaroh',
  meta: [
    {
      name: 'description',
      content: 'Mentoría clínica 1:3 de 1 día. Sólo 3 cupos. Supervisión experta personalizada con +10 herramientas de vanguardia (CTAR, EMST, VNM, sEMG). Ratio 1:3. 6 de Diciembre 2025.'
    },
    {
      property: 'og:title',
      content: 'Mentoría Clínica Intensiva: Manejo Avanzado de Deglución y Vía Aérea'
    },
    {
      property: 'og:description',
      content: 'Ratio 1:3. Sólo 3 cupos. Mentoría práctica con supervisión experta personalizada y +10 herramientas de vanguardia. No serás un número en un auditorio.'
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      name: 'keywords',
      content: 'mentoría clínica, rehabilitación deglución, disfagia, fonoaudiología avanzada, CTAR, EMST, VNM, electromiografía, sEMG, pasantía clínica, supervisión 1:3, fonocaroh, manejo vía aérea'
    }
  ]
})
</script>
