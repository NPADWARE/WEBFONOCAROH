<template>
  <div>

    <!-- Hero Section -->
    <section class="relative bg-gradient-to-r from-pink-600 to-purple-700 text-white pt-24 pb-20 lg:pt-32 lg:pb-24">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Especialización en <span class="text-pink-300">Deglución y Disfagia</span>
          </h1>
          <p class="text-lg sm:text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed px-4">
            Domina la evaluación y tratamiento de trastornos de la deglución con técnicas avanzadas y evidencia científica actualizada
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto px-4">
            <NuxtLink to="/courses/rehabilitacion-disfagia" 
              class="bg-pink-500 hover:bg-pink-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Ver Curso de Disfagia
            </NuxtLink>
            <NuxtLink to="/courses/curso-en-evaluacion-de-la-deglucion"
              class="bg-transparent border-2 border-white hover:bg-white hover:text-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105">
              Evaluación de la Deglución
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">13+</div>
            <div class="text-sm sm:text-base text-gray-600">Años de Experiencia Clínica</div>
          </div>
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-bold text-purple-600 mb-2">2000+</div>
            <div class="text-sm sm:text-base text-gray-600">Profesionales Capacitados</div>
          </div>
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">Alta</div>
            <div class="text-sm sm:text-base text-gray-600">Satisfacción en Cursos</div>
          </div>
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-bold text-purple-600 mb-2">24/7</div>
            <div class="text-sm sm:text-base text-gray-600">Acceso a Contenidos</div>
          </div>
        </div>
      </div>
    </section>

    <!-- What is Dysphagia Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              ¿Qué es la Disfagia y Por Qué es Crítica su Evaluación?
            </h2>
            <p class="text-lg text-gray-600 mb-6">
              La disfagia es la dificultad para tragar que puede comprometer la seguridad del paciente y su calidad de vida. 
              Afecta hasta el 15% de adultos mayores y 90% de pacientes post-ACV.
            </p>
            <div class="space-y-4">
              <div class="flex items-start">
                <div class="flex-shrink-0 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="font-semibold text-gray-900">Evaluación Clínica Integral</h3>
                  <p class="text-gray-600">Protocolos estandarizados para detectar riesgo de aspiración</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="flex-shrink-0 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="font-semibold text-gray-900">Estudios Instrumentales</h3>
                  <p class="text-gray-600">Interpretación de VFSS y FEES para diagnóstico preciso</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="flex-shrink-0 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="font-semibold text-gray-900">Rehabilitación Basada en Evidencia</h3>
                  <p class="text-gray-600">Técnicas terapéuticas validadas científicamente</p>
                </div>
              </div>
            </div>
          </div>
          <div class="relative bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg p-8 sm:p-12 h-96 flex items-center justify-center">
            <!-- Placeholder for image -->
            <div class="text-center">
              <div class="w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span class="text-2xl sm:text-4xl">🫁</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Anatomía de la Deglución</h3>
              <p class="text-sm sm:text-base text-gray-600">Comprende las estructuras y fases involucradas en el proceso deglutorio</p>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-pink-600/10 to-transparent rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Clinical Applications -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Aplicaciones Clínicas en Disfagia
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Abordaje integral de trastornos de deglución en diferentes poblaciones y contextos clínicos
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span class="text-2xl">🧠</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4 text-center">Disfagia Neurológica</h3>
            <p class="text-gray-600 text-center mb-4">
              Evaluación y tratamiento post-ACV, ELA, Parkinson, traumatismo encéfalo-craneano
            </p>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Disfagia post-ACV aguda y crónica</li>
              <li>• Enfermedades neurodegenerativas</li>
              <li>• Trastornos del movimiento</li>
              <li>• Demencias y deterioro cognitivo</li>
            </ul>
          </div>

          <div class="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span class="text-2xl">👴</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4 text-center">Disfagia Geriátrica</h3>
            <p class="text-gray-600 text-center mb-4">
              Manejo de disfagia asociada al envejecimiento y múltiples comorbilidades
            </p>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Presbifagia y cambios fisiológicos</li>
              <li>• Sarcopenia oro-facial</li>
              <li>• Polifarmacia y efectos adversos</li>
              <li>• Nutrición y hidratación segura</li>
            </ul>
          </div>

          <div class="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span class="text-2xl">🏥</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4 text-center">Disfagia Estructural</h3>
            <p class="text-gray-600 text-center mb-4">
              Alteraciones anatómicas por tumores, cirugías y malformaciones
            </p>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Tumores de cabeza y cuello</li>
              <li>• Post-cirugía reconstructiva</li>
              <li>• Radioterapia y secuelas</li>
              <li>• Traqueostomía y ventilación</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Assessment Methods -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Métodos de Evaluación de la Deglución
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Protocolos validados para evaluación clínica e instrumental de trastornos de deglución
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div class="space-y-8">
            <div class="border-l-4 border-pink-500 pl-6">
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Evaluación Clínica</h3>
              <p class="text-gray-600 mb-4">
                Protocolos estandarizados para screening y evaluación inicial de disfagia
              </p>
              <ul class="space-y-2 text-gray-600">
                <li>• Escala FOIS (Functional Oral Intake Scale)</li>
                <li>• Test de Volumen-Viscosidad (V-VST)</li>
                <li>• Protocolo GUSS (Gugging Swallowing Screen)</li>
                <li>• Evaluación MASA-C (Mann Assessment)</li>
              </ul>
            </div>

            <div class="border-l-4 border-purple-500 pl-6">
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Estudios Instrumentales</h3>
              <p class="text-gray-600 mb-4">
                Técnicas avanzadas para diagnóstico preciso y planificación terapéutica
              </p>
              <ul class="space-y-2 text-gray-600">
                <li>• Videofluoroscopía de deglución (VFSS)</li>
                <li>• Endoscopía flexible de deglución (FEES)</li>
                <li>• Manometría esofágica</li>
                <li>• Ultrasonografía de deglución</li>
              </ul>
            </div>
          </div>

          <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Algoritmo de Evaluación</h3>
            <div class="space-y-4">
              <div class="flex items-center">
                <div class="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                <div class="ml-4">
                  <p class="font-semibold">Screening inicial</p>
                  <p class="text-sm text-gray-600">Identificación de riesgo de disfagia</p>
                </div>
              </div>
              <div class="flex items-center">
                <div class="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                <div class="ml-4">
                  <p class="font-semibold">Evaluación clínica completa</p>
                  <p class="text-sm text-gray-600">Anamnesis, examen físico y pruebas funcionales</p>
                </div>
              </div>
              <div class="flex items-center">
                <div class="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
                <div class="ml-4">
                  <p class="font-semibold">Estudio instrumental</p>
                  <p class="text-sm text-gray-600">VFSS o FEES según indicación clínica</p>
                </div>
              </div>
              <div class="flex items-center">
                <div class="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">4</div>
                <div class="ml-4">
                  <p class="font-semibold">Plan de rehabilitación</p>
                  <p class="text-sm text-gray-600">Estrategias terapéuticas individualizadas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Treatment Approaches -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Enfoques de Tratamiento en Disfagia
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Estrategias terapéuticas basadas en evidencia para rehabilitación de la deglución
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white rounded-lg shadow-lg p-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">Estrategias Compensatorias</h3>
            <div class="space-y-4">
              <div class="border-l-4 border-pink-500 pl-4">
                <h4 class="font-semibold text-gray-900">Maniobras Posturales</h4>
                <ul class="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• Flexión cervical (chin-down)</li>
                  <li>• Rotación de cabeza</li>
                  <li>• Inclinación lateral</li>
                  <li>• Posición supina modificada</li>
                </ul>
              </div>
              <div class="border-l-4 border-purple-500 pl-4">
                <h4 class="font-semibold text-gray-900">Modificaciones Alimentarias</h4>
                <ul class="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• Texturas modificadas IDDSI</li>
                  <li>• Espesamiento de líquidos</li>
                  <li>• Control de volumen y velocidad</li>
                  <li>• Temperatura y sabor</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-lg p-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">Estrategias Rehabilitadoras</h3>
            <div class="space-y-4">
              <div class="border-l-4 border-pink-500 pl-4">
                <h4 class="font-semibold text-gray-900">Ejercicios Oro-Faciales</h4>
                <ul class="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• Fortalecimiento lingual</li>
                  <li>• Movilidad laríngea</li>
                  <li>• Coordinación respiratoria</li>
                  <li>• Estimulación sensorial</li>
                </ul>
              </div>
              <div class="border-l-4 border-purple-500 pl-4">
                <h4 class="font-semibold text-gray-900">Maniobras Deglutorias</h4>
                <ul class="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• Deglución supraglótica</li>
                  <li>• Deglución super-supraglótica</li>
                  <li>• Maniobra de Mendelsohn</li>
                  <li>• Esfuerzo deglutorio</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Courses CTA -->
    <section class="py-20 bg-gradient-to-r from-pink-600 to-purple-700 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Especialízate en Disfagia con FONOCAROH
        </h2>
        <p class="text-xl mb-8 max-w-3xl mx-auto">
          Accede a cursos completos, casos clínicos reales y las técnicas más actualizadas en evaluación y rehabilitación de disfagia
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white/10 backdrop-blur rounded-lg p-6">
            <h3 class="font-bold text-lg mb-2">Rehabilitación de Disfagia</h3>
            <p class="text-pink-200 mb-4">Técnicas avanzadas de tratamiento</p>
            <NuxtLink to="/courses/rehabilitacion-disfagia" 
              class="inline-block bg-white text-pink-600 px-6 py-2 rounded-full font-semibold hover:bg-pink-50 transition-colors">
              Ver Curso
            </NuxtLink>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-lg p-6">
            <h3 class="font-bold text-lg mb-2">Evaluación de Deglución</h3>
            <p class="text-pink-200 mb-4">Protocolos y estudios instrumentales</p>
            <NuxtLink to="/courses/curso-en-evaluacion-de-la-deglucion"
              class="inline-block bg-white text-pink-600 px-6 py-2 rounded-full font-semibold hover:bg-pink-50 transition-colors">
              Ver Curso
            </NuxtLink>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-lg p-6">
            <h3 class="font-bold text-lg mb-2">Nutrición Alternativa</h3>
            <p class="text-pink-200 mb-4">Manejo nutricional en disfagia</p>
            <NuxtLink to="/courses/disfagia-nutricion-alternativa"
              class="inline-block bg-white text-pink-600 px-6 py-2 rounded-full font-semibold hover:bg-pink-50 transition-colors">
              Ver Curso
            </NuxtLink>
          </div>
        </div>
        <NuxtLink to="/courses" 
          class="inline-block bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors">
          Ver Todos los Cursos
        </NuxtLink>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Preguntas Frecuentes sobre Disfagia
          </h2>
          <p class="text-xl text-gray-600">
            Resolvemos las dudas más comunes sobre evaluación y tratamiento de disfagia
          </p>
        </div>

        <div class="space-y-6">
          <details class="group bg-white rounded-lg shadow-lg">
            <summary class="flex justify-between items-center cursor-pointer p-6 text-lg font-semibold text-gray-900">
              ¿Qué es la disfagia y cómo se evalúa?
              <span class="ml-2 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </summary>
            <div class="p-6 pt-0 text-gray-600">
              <p>La disfagia es la dificultad para tragar alimentos sólidos, líquidos o saliva de forma segura y eficiente. Se evalúa mediante evaluación clínica de la deglución utilizando protocolos estandarizados, y estudios instrumentales como videofluoroscopía (VFSS) y endoscopía de la deglución (FEES) para determinar la localización anatómica y gravedad del trastorno.</p>
            </div>
          </details>

          <details class="group bg-white rounded-lg shadow-lg">
            <summary class="flex justify-between items-center cursor-pointer p-6 text-lg font-semibold text-gray-900">
              ¿Cuáles son las principales causas de disfagia en adultos?
              <span class="ml-2 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </summary>
            <div class="p-6 pt-0 text-gray-600">
              <p>Las principales causas incluyen accidente cerebrovascular (ACV), enfermedades neurodegenerativas como ELA, Parkinson y demencias, traumatismo encéfalo-craneano, tumores de cabeza y cuello, deterioro asociado al envejecimiento, y secuelas de cirugía o radioterapia. Cada causa requiere un enfoque terapéutico específico.</p>
            </div>
          </details>

          <details class="group bg-white rounded-lg shadow-lg">
            <summary class="flex justify-between items-center cursor-pointer p-6 text-lg font-semibold text-gray-900">
              ¿Qué técnicas de rehabilitación de disfagia son más efectivas?
              <span class="ml-2 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </summary>
            <div class="p-6 pt-0 text-gray-600">
              <p>Las técnicas más efectivas incluyen maniobras posturales (chin-down, rotación de cabeza), estrategias de protección de vía aérea, ejercicios de fortalecimiento oro-facial, modificaciones de consistencia alimentaria según IDDSI, técnicas de estimulación sensorial, y maniobras deglutorias como la deglución supraglótica y maniobra de Mendelsohn. La efectividad depende del diagnóstico específico y características del paciente.</p>
            </div>
          </details>

          <details class="group bg-white rounded-lg shadow-lg">
            <summary class="flex justify-between items-center cursor-pointer p-6 text-lg font-semibold text-gray-900">
              ¿Cuándo se indica un estudio instrumental en disfagia?
              <span class="ml-2 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </summary>
            <div class="p-6 pt-0 text-gray-600">
              <p>Los estudios instrumentales se indican cuando la evaluación clínica sugiere riesgo de aspiración, cuando hay sospecha de disfagia silente, para determinar la efectividad de maniobras terapéuticas, en casos de disfagia persistente sin etiología clara, y para monitorizar la progresión del trastorno. La videofluoroscopía es ideal para evaluar todas las fases de deglución, mientras que FEES permite evaluación directa de estructuras laríngeas.</p>
            </div>
          </details>

          <details class="group bg-white rounded-lg shadow-lg">
            <summary class="flex justify-between items-center cursor-pointer p-6 text-lg font-semibold text-gray-900">
              ¿Cómo se manejan las modificaciones alimentarias en disfagia?
              <span class="ml-2 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </summary>
            <div class="p-6 pt-0 text-gray-600">
              <p>Las modificaciones alimentarias siguen la clasificación IDDSI (International Dysphagia Diet Standardisation Initiative) que estandariza texturas de alimentos (niveles 3-7) y líquidos (niveles 0-4). Se incluye espesamiento de líquidos, modificación de texturas sólidas, control de volumen y velocidad de ingesta, y consideraciones sobre temperatura y sabor. Es fundamental el trabajo interdisciplinario con nutricionistas para mantener el estado nutricional.</p>
            </div>
          </details>

          <details class="group bg-white rounded-lg shadow-lg">
            <summary class="flex justify-between items-center cursor-pointer p-6 text-lg font-semibold text-gray-900">
              ¿Qué formación necesito para especializarme en disfagia?
              <span class="ml-2 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </summary>
            <div class="p-6 pt-0 text-gray-600">
              <p>La especialización en disfagia requiere formación en anatomía y fisiología de la deglución, protocolos de evaluación clínica, interpretación de estudios instrumentales, técnicas de rehabilitación basadas en evidencia, y manejo nutricional. FONOCAROH ofrece cursos completos que cubren desde conceptos básicos hasta técnicas avanzadas, con casos clínicos reales y certificación profesional.</p>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- Expert Section -->
    <section class="py-20 bg-gradient-to-r from-pink-50 to-purple-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-8 flex items-center justify-center order-2 lg:order-1">
            <div class="text-center">
              <img 
                src="/img/instructors/carolina-henriquez.jpg" 
                alt="Carolina Henríquez - Fonoaudióloga especialista en disfagia y deglución con más de 13 años de experiencia clínica" 
                width="420" 
                height="500" 
                class="w-70 h-96 sm:w-80 sm:h-[500px] rounded-2xl object-cover object-center shadow-lg mx-auto mb-6"
                @error="handleImageError"
              >
              <h4 class="text-lg sm:text-xl font-bold text-gray-800 mb-2">Carolina Henríquez</h4>
              <p class="text-sm sm:text-base text-gray-600">Especialista en Disfagia y Deglución</p>
            </div>
          </div>
          <div class="order-1 lg:order-2">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Tu Guía en Disfagia y Deglución
            </h2>
            <p class="text-lg text-gray-600 mb-6">
              <strong>Carolina Henríquez</strong> es fonoaudióloga especialista con más de 13 años de experiencia clínica en evaluación y tratamiento de trastornos de la deglución. Formada en técnicas avanzadas de rehabilitación y estudios instrumentales.
            </p>
            <div class="space-y-4">
              <div class="flex items-center">
                <div class="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                <span class="text-gray-600">Especialista en Disfagia Neurológica y Geriátrica</span>
              </div>
              <div class="flex items-center">
                <div class="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                <span class="text-gray-600">Certificada en VFSS y FEES</span>
              </div>
              <div class="flex items-center">
                <div class="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                <span class="text-gray-600">Más de 2000 profesionales capacitados</span>
              </div>
              <div class="flex items-center">
                <div class="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                <span class="text-gray-600">Investigación en neurorehabilitación</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="py-16 bg-gray-900 text-white text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold mb-4">¿Tienes Dudas sobre Disfagia?</h2>
        <p class="text-xl text-gray-300 mb-8">
          Consulta con nuestros especialistas sobre evaluación, tratamiento y cursos de especialización
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" 
            class="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
            Contactar Especialista
          </NuxtLink>
          <NuxtLink to="/courses" 
            class="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-full font-semibold transition-colors">
            Ver Cursos Disponibles
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Email Capture Popup -->
    <EmailCapturePopup :trigger-after-seconds="5" />

  </div>
</template>

<script setup>
// SEO Meta
useSeoMeta({
  title: 'Deglución y Disfagia en Fonoaudiología Chile | Cursos Especializados | FONOCAROH',
  description: 'Cursos de disfagia y deglución. Evaluación VFSS/FEES, técnicas avanzadas, certificación profesional. 13+ años experiencia. ¡Especialízate ya!',
  keywords: 'disfagia fonoaudiología Chile, deglución trastornos, evaluación disfagia, rehabilitación deglución, curso disfagia, VFSS FEES, disfagia neurológica, Carolina Henríquez, IDDSI texturas, videofluoroscopia',
  ogTitle: 'Deglución y Disfagia - Cursos Especializados | FONOCAROH Chile',
  ogDescription: 'Domina la evaluación y tratamiento de disfagia con técnicas avanzadas. Cursos certificados, casos clínicos reales y las mejores prácticas en deglución.',
  ogImage: '/img/deglucion-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/deglucion',
  twitterTitle: 'Especialización en Disfagia y Deglución | FONOCAROH',
  twitterDescription: 'Cursos especializados en evaluación y tratamiento de disfagia. Técnicas avanzadas, casos clínicos y certificación profesional.',
  twitterImage: '/img/deglucion-twitter-card.jpg',
  twitterCard: 'summary_large_image'
})

// Structured Data
useHead({
  link: [
    {
      rel: 'canonical',
      href: 'https://fonocaroh.com/deglucion'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Deglución y Disfagia en Fonoaudiología Chile - Cursos Especializados",
        "description": "Especialízate en evaluación y tratamiento de deglución y disfagia con FONOCAROH Chile. Cursos certificados, técnicas avanzadas para adultos y neurorehabilitación. 13+ años experiencia clínica.",
        "url": "https://fonocaroh.com/deglucion",
        "mainEntityOfPage": "https://fonocaroh.com/deglucion",
        "datePublished": "2024-01-15",
        "dateModified": "2024-08-24",
        "author": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista",
          "worksFor": {
            "@type": "Organization",
            "name": "FONOCAROH"
          }
        },
        "publisher": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://fonocaroh.com/img/logo.png"
          }
        },
        "medicalAudience": [
          {
            "@type": "MedicalAudience",
            "audienceType": "Fonoaudiólogos"
          },
          {
            "@type": "MedicalAudience", 
            "audienceType": "Terapeutas del Habla"
          }
        ],
        "about": {
          "@type": "MedicalCondition",
          "name": "Disfagia",
          "alternateName": "Trastornos de la Deglución"
        }
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Especialización en Evaluación y Rehabilitación de Disfagia",
        "description": "Curso integral de disfagia para fonoaudiólogos. Evaluación clínica, instrumental y tratamiento de trastornos de deglución en adultos y neurorehabilitación.",
        "provider": {
          "@type": "Organization",
          "name": "FONOCAROH",
          "url": "https://fonocaroh.com"
        },
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "online",
            "inLanguage": "es-CL",
            "offers": {
              "@type": "Offer",
              "price": "89900",
              "priceCurrency": "CLP",
              "availability": "https://schema.org/InStock"
            }
          }
        ]
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Qué es la disfagia y cómo se evalúa?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La disfagia es la dificultad para tragar alimentos sólidos, líquidos o saliva. Se evalúa mediante evaluación clínica de la deglución, estudios instrumentales como videofluoroscopía (VFSS) y endoscopía de la deglución (FEES)."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cuáles son las principales causas de disfagia en adultos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Las principales causas incluyen ACV, enfermedades neurodegenerativas (ELA, Parkinson, demencias), traumatismo encéfalo-craneano, tumores de cabeza y cuello, y deterioro asociado al envejecimiento."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué técnicas de rehabilitación de disfagia son más efectivas?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Las técnicas incluyen maniobras posturales, estrategias de protección de vía aérea, ejercicios de fortalecimiento oro-facial, modificaciones de consistencia alimentaria y técnicas de estimulación sensorial."
            }
          }
        ]
      })
    }
  ]
})
</script>


