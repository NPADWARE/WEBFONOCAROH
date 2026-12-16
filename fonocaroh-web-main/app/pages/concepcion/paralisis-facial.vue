<template>
  <div class="font-sans text-slate-600 leading-relaxed overflow-hidden bg-slate-50">

    <!-- Hero Section -->
    <section class="relative min-h-[75vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div class="container mx-auto px-6 lg:px-12 pt-32 pb-16">

        <!-- Breadcrumb -->
        <nav class="flex items-center space-x-2 text-slate-500 text-sm mb-8">
          <NuxtLink to="/" class="hover:text-pink-600 transition-colors font-medium">Inicio</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <NuxtLink to="/concepcion" class="hover:text-pink-600 transition-colors font-medium">Concepcion</NuxtLink>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-slate-900 font-semibold">Paralisis Facial</span>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="relative z-10 space-y-8">
            <div>
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Rehabilitacion Orofacial</span>
              </span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter-2">
              Rehabilitacion
              <span class="block bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-black mt-2">Paralisis Facial en Concepcion</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              Tratamiento fonoaudiologico especializado para la recuperacion de la movilidad y funcion facial.
              Enfoque integral basado en evidencia en {{ clinic.center }}, Concepcion.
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
              <a :href="whatsappParalisis" target="_blank" rel="noopener noreferrer"
                class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 hover:from-pink-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Consultar por WhatsApp
                  <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </a>

              <a href="#tratamientos"
                class="group inline-flex items-center justify-center px-8 py-4 bg-white text-deep-blue-800 font-semibold rounded-lg border-2 border-pink-200 transition-all duration-200 hover:border-pink-500 hover:shadow-md">
                <span class="flex items-center gap-2">
                  Ver Tratamientos
                </span>
              </a>
            </div>
          </div>

          <div class="relative hidden lg:block">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-pink-100 via-purple-50 to-pink-100 flex items-center justify-center">
              <div class="text-center p-12">
                <div class="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center">
                  <svg class="w-16 h-16 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 class="text-2xl font-bold text-slate-900 mb-3">Rehabilitacion Facial</h3>
                <p class="text-slate-600">Recupera la movilidad y funcionalidad de tu rostro con tratamiento especializado</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0f4c81 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
    </section>

    <!-- Seccion Educativa -->
    <section class="py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Informacion para el Paciente</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Entendiendo la
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Paralisis Facial</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La paralisis facial es una condicion que afecta la movilidad de los musculos del rostro. Conocer sus causas y la importancia de la rehabilitacion temprana es fundamental para una mejor recuperacion.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center bg-teal-100">
                <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Que es la Paralisis Facial</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              La paralisis facial es la perdida parcial o total de la movilidad de los musculos de un lado del rostro. Puede ser <strong>periferica</strong> (como la paralisis de Bell, que afecta el nervio facial directamente) o <strong>central</strong> (causada por un accidente cerebrovascular u otra lesion neurologica). La paralisis de Bell es la causa mas frecuente y generalmente tiene buen pronostico con tratamiento oportuno.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center bg-purple-100">
                <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Sintomas y Senales</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Los sintomas mas comunes incluyen <strong>asimetria facial</strong> evidente (un lado del rostro se ve caido), <strong>dificultad para comer y beber</strong> (los liquidos pueden escapar por la comisura), problemas para <strong>cerrar el ojo</strong> del lado afectado, dificultad para sonreir o realizar expresiones faciales, y en algunos casos, alteracion del gusto y sensibilidad facial.
            </p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
            <div class="mb-6">
              <div class="w-14 h-14 rounded-lg flex items-center justify-center bg-pink-100">
                <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-slate-900 mb-3 leading-snug">Importancia de la Rehabilitacion</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              La rehabilitacion temprana es clave para maximizar el <strong>potencial de recuperacion</strong>. Los primeros meses son criticos, ya que el nervio facial tiene mayor capacidad de regeneracion en etapas iniciales. Un tratamiento oportuno y especializado puede prevenir complicaciones como sincinesias (movimientos involuntarios asociados), contracturas musculares y secuelas permanentes.
            </p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Enfoques de Tratamiento (Dark Section) -->
    <section id="tratamientos" class="py-32 bg-gradient-to-br from-slate-900 via-deep-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mb-16">
          <span class="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 font-semibold text-sm uppercase tracking-wide rounded-full mb-4 border border-pink-500/30">
            Enfoques Terapeuticos
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Como Tratamos la
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Paralisis Facial</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Utilizamos un enfoque multimodal que combina diferentes tecnicas terapeuticas para lograr la mejor recuperacion posible de la funcion facial.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Ejercicios de Mimica Facial</h3>
            <p class="text-slate-400 text-sm">Ejercicios terapeuticos dirigidos para reactivar y fortalecer la musculatura facial. Trabajo de expresiones faciales controladas, simetria y coordinacion de movimientos del rostro.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Electroestimulacion Neuromuscular</h3>
            <p class="text-slate-400 text-sm">Estimulacion electrica de los musculos faciales para mantener el tono muscular, prevenir atrofia y facilitar la reconexion neuromuscular durante el proceso de recuperacion del nervio.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-pink-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Fotobiomodulacion (Laserterapia)</h3>
            <p class="text-slate-400 text-sm">Terapia laser de baja potencia que promueve la regeneracion del nervio facial, reduce la inflamacion y acelera la recuperacion tisular. Tecnica no invasiva con evidencia cientifica creciente.</p>
          </div>

          <div class="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div class="w-12 h-12 mb-4 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-white mb-2">Rehabilitacion Funcional</h3>
            <p class="text-slate-400 text-sm">Trabajo terapeutico enfocado en la recuperacion de funciones cotidianas como comer, beber, hablar con claridad y realizar expresiones sociales. Entrenamiento de la coordinacion orofacial integral.</p>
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
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Pacientes que Atendemos</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Para Quien es Este
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Tratamiento</span>
          </h2>
          <p class="text-lg text-slate-600 leading-relaxed">
            La rehabilitacion de paralisis facial esta indicada para diferentes condiciones. Si presentas alguna de estas situaciones, podemos ayudarte.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto rounded-lg flex items-center justify-center bg-pink-100 mb-6">
              <svg class="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Paralisis de Bell</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Paralisis facial periferica idiopatica. Es la causa mas frecuente y generalmente aparece de forma subita. Con tratamiento adecuado, la mayoria de los pacientes logra una buena recuperacion.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto rounded-lg flex items-center justify-center bg-purple-100 mb-6">
              <svg class="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Paralisis Facial Post-Quirurgica</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Paralisis facial como consecuencia de cirugias de oido, parotida, base de craneo u otros procedimientos que comprometen el nervio facial.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto rounded-lg flex items-center justify-center bg-deep-blue-100 mb-6">
              <svg class="w-7 h-7 text-deep-blue-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Paralisis Facial por ACV</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Paralisis facial de origen neurologico central, secundaria a accidente cerebrovascular. La rehabilitacion se integra dentro del programa de neurorehabilitacion global del paciente.</p>
          </div>

          <div class="bg-white rounded-lg border border-slate-200 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-center">
            <div class="w-14 h-14 mx-auto rounded-lg flex items-center justify-center bg-teal-100 mb-6">
              <svg class="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-3">Sincinesias y Secuelas Faciales</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Tratamiento de secuelas como sincinesias (movimientos involuntarios asociados), contracturas faciales y espasmos que aparecen en la etapa cronica de la paralisis facial.</p>
          </div>

        </div>
      </div>

      <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0); background-size: 50px 50px;"></div>
      </div>
    </section>

    <!-- Link a Especialidades -->
    <section class="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm">
          <div class="flex flex-col md:flex-row items-center gap-8">
            <div class="flex-1">
              <h3 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Conoce todas nuestras especialidades
              </h3>
              <p class="text-slate-600 leading-relaxed mb-6">
                La paralisis facial es una de nuestras areas de atencion especializada. Tambien ofrecemos tratamiento para disfagia, neurorehabilitacion post-ACV, fotobiomodulacion, rehabilitacion en Parkinson y mas.
              </p>
              <div class="flex flex-wrap gap-3">
                <NuxtLink to="/concepcion/fotobiomodulacion"
                  class="inline-flex items-center px-4 py-2 bg-purple-50 text-purple-700 text-sm font-medium rounded-full border border-purple-200 hover:bg-purple-100 transition-colors">
                  Fotobiomodulacion
                </NuxtLink>
                <NuxtLink to="/concepcion/neurorehabilitacion"
                  class="inline-flex items-center px-4 py-2 bg-teal-50 text-teal-700 text-sm font-medium rounded-full border border-teal-200 hover:bg-teal-100 transition-colors">
                  Neurorehabilitacion
                </NuxtLink>
              </div>
            </div>
            <div class="flex-shrink-0">
              <NuxtLink to="/servicios/especialidades"
                class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
                Ver Especialidades
                <svg class="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-50 to-deep-blue-50 border border-teal-200 font-semibold text-sm uppercase tracking-wide rounded-full mb-4">
            <span class="bg-gradient-to-r from-teal-600 to-deep-blue-700 bg-clip-text text-transparent">Resolvemos tus Dudas</span>
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Preguntas Frecuentes sobre
            <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Paralisis Facial</span>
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
            Agenda tu Consulta
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Rehabilitacion de Paralisis Facial
            <span class="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">en Concepcion</span>
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            No esperes para comenzar tu recuperacion. Agenda tu hora con {{ clinic.professional }} y recibe un tratamiento personalizado en {{ clinic.center }}, {{ clinic.address.street }}, Concepcion.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a :href="whatsappParalisis" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar por WhatsApp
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

const { clinic, getWhatsAppLink } = useClinicInfo()

const whatsappParalisis = getWhatsAppLink('Hola, necesito rehabilitacion de paralisis facial en Concepcion')

const faqs = ref([
  {
    question: 'Cuanto tiempo tarda en recuperarse una paralisis facial?',
    answer: `El tiempo de recuperacion depende del tipo y severidad de la paralisis. En una paralisis de Bell leve, la mayoria de los pacientes experimenta mejoria significativa entre las 3 y 6 semanas, con recuperacion completa en 3 a 6 meses. En casos mas severos o de origen quirurgico o neurologico, la recuperacion puede extenderse entre 6 y 12 meses o mas. La rehabilitacion temprana y constante es clave para optimizar los resultados.`,
    open: false
  },
  {
    question: 'La fotobiomodulacion ayuda en paralisis facial?',
    answer: 'Si. La fotobiomodulacion o laserterapia de baja potencia tiene evidencia cientifica creciente en el tratamiento de paralisis facial. Actua promoviendo la regeneracion del nervio facial, reduciendo la inflamacion local y acelerando la reparacion de los tejidos. Se utiliza como complemento a los ejercicios de mimica facial y otras tecnicas de rehabilitacion, logrando resultados mas rapidos y completos.',
    open: false
  },
  {
    question: 'Es normal que la cara no se recupere completamente?',
    answer: 'En la mayoria de los casos de paralisis de Bell, la recuperacion es buena o completa. Sin embargo, en algunos pacientes pueden quedar secuelas como sincinesias (movimientos involuntarios asociados), leve asimetria o espasmos faciales, especialmente en paralisis severas o que no recibieron rehabilitacion temprana. Incluso en estos casos, la terapia fonoaudiologica puede mejorar significativamente la funcion facial y la calidad de vida.',
    open: false
  },
  {
    question: 'Puedo hacer ejercicios en casa?',
    answer: `Si, los ejercicios en casa son una parte fundamental del tratamiento. Tu fonoaudiologa te ensenara ejercicios especificos para tu caso y nivel de recuperacion. Es importante realizarlos de forma controlada, sin forzar los movimientos, y seguir las indicaciones profesionales. Los ejercicios se ajustan en cada sesion segun tu progreso. No es recomendable hacer ejercicios sin orientacion profesional, ya que ejercicios inadecuados pueden generar sincinesias.`,
    open: false
  },
  {
    question: 'Cuando debo empezar la rehabilitacion de paralisis facial?',
    answer: `Lo ideal es comenzar la rehabilitacion lo antes posible, idealmente dentro de las primeras 2 semanas desde el inicio de la paralisis. La intervencion temprana permite mejores resultados porque el nervio facial tiene mayor capacidad de regeneracion en etapas iniciales. Sin embargo, aunque hayan pasado meses o anos, la rehabilitacion puede ayudar a mejorar la funcion facial y tratar secuelas como sincinesias. Contactanos al ${clinic.phoneFormatted} para evaluar tu caso.`,
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

// SEO Meta Tags
useSeoMeta({
  title: 'Rehabilitacion Paralisis Facial en Concepcion | FONOCAROH',
  description: `Rehabilitacion especializada de paralisis facial en Concepcion. Ejercicios de mimica facial, fotobiomodulacion, electroestimulacion. Carolina Henriquez, ${clinic.center}, ${clinic.address.street}.`,
  keywords: 'paralisis facial Concepcion, rehabilitacion paralisis facial, paralisis de Bell tratamiento, fotobiomodulacion paralisis facial, fonoaudiologa paralisis facial Concepcion, CENAD, Carolina Henriquez',
  ogTitle: 'Rehabilitacion Paralisis Facial en Concepcion - FONOCAROH',
  ogDescription: `Tratamiento especializado de paralisis facial en Concepcion. Ejercicios de mimica, laserterapia, electroestimulacion. ${clinic.center}, Concepcion.`,
  ogImage: '/img/logos/fonocaroh-og-image.jpg',
  ogUrl: 'https://fonocaroh.com/concepcion/paralisis-facial',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rehabilitacion Paralisis Facial en Concepcion - FONOCAROH',
  twitterDescription: 'Tratamiento fonoaudiologico especializado para paralisis facial. CENAD, Concepcion.'
})

// Structured Data
useHead({
  link: [
    { rel: 'canonical', href: 'https://fonocaroh.com/concepcion/paralisis-facial' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Rehabilitacion Paralisis Facial en Concepcion",
        "description": "Rehabilitacion especializada de paralisis facial en Concepcion. Ejercicios de mimica facial, fotobiomodulacion, electroestimulacion neuromuscular y rehabilitacion funcional.",
        "url": "https://fonocaroh.com/concepcion/paralisis-facial",
        "medicalAudience": {
          "@type": "MedicalAudience",
          "audienceType": "Patient"
        },
        "specialty": {
          "@type": "MedicalSpecialty",
          "name": "Speech-Language Pathology"
        },
        "about": {
          "@type": "MedicalCondition",
          "name": "Paralisis Facial",
          "alternateName": ["Paralisis de Bell", "Paralisis facial periferica"],
          "associatedAnatomy": {
            "@type": "AnatomicalStructure",
            "name": "Nervio Facial (VII par craneal)"
          }
        },
        "lastReviewed": "2026-06-10"
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "FONOCAROH - Carolina Henriquez Fonoaudiologa",
        "description": "Rehabilitacion especializada de paralisis facial en Concepcion. Atencion clinica presencial en CENAD.",
        "url": "https://fonocaroh.com/concepcion/paralisis-facial",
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
            "name": "Cuanto tiempo tarda en recuperarse una paralisis facial?",
            "acceptedAnswer": { "@type": "Answer", "text": "El tiempo de recuperacion depende del tipo y severidad. En una paralisis de Bell leve, la mejoria ocurre entre 3 y 6 semanas, con recuperacion completa en 3 a 6 meses. En casos mas severos puede extenderse entre 6 y 12 meses o mas." }
          },
          {
            "@type": "Question",
            "name": "La fotobiomodulacion ayuda en paralisis facial?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si. La fotobiomodulacion o laserterapia de baja potencia promueve la regeneracion del nervio facial, reduce la inflamacion y acelera la reparacion tisular. Se utiliza como complemento a los ejercicios de mimica facial." }
          },
          {
            "@type": "Question",
            "name": "Es normal que la cara no se recupere completamente?",
            "acceptedAnswer": { "@type": "Answer", "text": "En la mayoria de los casos de paralisis de Bell, la recuperacion es buena o completa. En algunos pacientes pueden quedar secuelas como sincinesias, pero la terapia fonoaudiologica puede mejorar significativamente la funcion facial." }
          },
          {
            "@type": "Question",
            "name": "Puedo hacer ejercicios en casa?",
            "acceptedAnswer": { "@type": "Answer", "text": "Si, los ejercicios en casa son fundamentales. Tu fonoaudiologa te ensenara ejercicios especificos y controlados para tu caso. No es recomendable hacer ejercicios sin orientacion profesional." }
          },
          {
            "@type": "Question",
            "name": "Cuando debo empezar la rehabilitacion de paralisis facial?",
            "acceptedAnswer": { "@type": "Answer", "text": "Lo ideal es comenzar dentro de las primeras 2 semanas. La intervencion temprana permite mejores resultados. Sin embargo, aunque hayan pasado meses o anos, la rehabilitacion puede ayudar a mejorar la funcion facial." }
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
          { "@type": "ListItem", "position": 3, "name": "Paralisis Facial", "item": "https://fonocaroh.com/concepcion/paralisis-facial" }
        ]
      })
    }
  ]
})
</script>


