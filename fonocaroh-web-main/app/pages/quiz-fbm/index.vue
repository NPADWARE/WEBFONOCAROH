<template>
  <div class="quiz-page min-h-screen font-inter text-gray-800">

    <!-- ============================================ -->
    <!-- S1 — HERO ULTRA CORTO                        -->
    <!-- ============================================ -->
    <section v-if="currentStep === 'hero'" class="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50/60 to-white">
      <!-- Decorative blobs -->
      <div class="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-pink-200/30 rounded-full blur-3xl animate-blob pointer-events-none"></div>
      <div class="absolute bottom-[-15%] left-[-8%] w-[400px] h-[400px] bg-purple-200/25 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none"></div>
      <!-- Dot pattern -->
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(circle at 1px 1px, #ec4899 1px, transparent 0); background-size: 32px 32px;"></div>

      <!-- Header minimal -->
      <header class="relative z-10 w-full py-5 px-6">
        <NuxtLink to="/" class="inline-block">
          <span class="text-2xl font-black tracking-tight">
            <span class="text-gray-800">FONO</span><span class="text-pink-500">CAROH</span>
          </span>
        </NuxtLink>
      </header>

      <div class="relative z-10 flex-1 flex items-center justify-center px-6 pb-16">
        <div class="max-w-2xl mx-auto text-center hero-content">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-pink-600 px-4 py-2 rounded-full text-sm font-semibold mb-8 shadow-sm border border-pink-100/60 animate-fade-in">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"/></svg>
            Fotobiomodulación Fonoaudiológica
          </div>

          <h1 class="hero-title font-black leading-[1.1] mb-6 animate-slide-up">
            ¿En qué nivel de la
            <span class="bg-gradient-to-r from-pink-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">Fotobiomodulación</span>
            estás?
          </h1>

          <p class="text-lg sm:text-xl text-gray-500 mb-3 max-w-lg mx-auto leading-relaxed animate-slide-up animation-delay-100">
            Responde 4 preguntas y te mostraremos exactamente por dónde empezar
            <span class="hidden sm:inline">(o continuar)</span>
            tu formación en FBM fonoaudiológica.
          </p>

          <p class="text-sm text-gray-400 mb-10 animate-slide-up animation-delay-200">
            Descúbrelo en 1 minuto
          </p>

          <button
            @click="startQuiz"
            class="group inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold text-lg px-10 py-5 rounded-2xl shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md animate-slide-up animation-delay-300 cta-shimmer"
          >
            Descubrir mi nivel
            <svg class="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
          </button>

          <!-- Trust signals -->
          <div class="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-400 animate-fade-in animation-delay-500">
            <span class="flex items-center gap-1.5">
              <svg class="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
              Gratis
            </span>
            <span class="flex items-center gap-1.5">
              <svg class="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
              1 minuto
            </span>
            <span class="flex items-center gap-1.5">
              <svg class="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
              Recomendación personalizada
            </span>
          </div>

          <p class="mt-4 text-xs text-gray-400 max-w-md mx-auto animate-fade-in animation-delay-500">
            De la pionera de la FBM en fonoaudiología en Chile
          </p>
        </div>
      </div>

      <!-- Scroll hint -->
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7"/></svg>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- S2 — EL QUIZ                                 -->
    <!-- ============================================ -->
    <section v-if="currentStep === 'quiz'" class="min-h-screen flex flex-col bg-gradient-to-br from-gray-50/80 to-white">
      <!-- Header -->
      <header class="w-full py-4 px-6 flex items-center justify-between border-b border-gray-100">
        <NuxtLink to="/" class="inline-block">
          <span class="text-xl font-black tracking-tight">
            <span class="text-gray-800">FONO</span><span class="text-pink-500">CAROH</span>
          </span>
        </NuxtLink>
        <span class="text-sm text-gray-400 font-medium tabular-nums">{{ currentQuestion + 1 }}<span class="text-gray-300"> / </span>{{ questions.length }}</span>
      </header>

      <!-- Progress bar with glow -->
      <div class="w-full bg-gray-100 h-1 relative">
        <div
          class="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-r-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          :style="{ width: ((currentQuestion + 1) / questions.length * 100) + '%' }"
        ></div>
        <div
          class="absolute top-0 h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-r-full blur-sm opacity-50 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          :style="{ width: ((currentQuestion + 1) / questions.length * 100) + '%' }"
        ></div>
      </div>

      <div class="flex-1 flex items-center justify-center px-6 py-8 sm:py-12">
        <div class="w-full max-w-xl mx-auto">

          <Transition :name="transitionDirection" mode="out-in">
            <div :key="currentQuestion">

              <!-- Cada pregunta -->
              <div>
                <p class="text-sm font-semibold text-pink-500 uppercase tracking-widest mb-3">
                  Pregunta {{ currentQuestion + 1 }} de {{ questions.length }}
                </p>
                <h2 class="text-2xl sm:text-3xl font-bold mb-8 leading-snug">
                  {{ currentQuestionData.title }}
                </h2>
                <div class="space-y-3">
                  <button
                    v-for="(option, idx) in currentQuestionData.options"
                    :key="option.value"
                    @click="selectAnswer(currentQuestionData.key, option.value)"
                    :style="{ animationDelay: (idx * 60) + 'ms' }"
                    :class="[
                      'quiz-option w-full text-left px-5 sm:px-6 py-4 sm:py-5 rounded-2xl border-2 font-medium leading-snug min-h-[52px]',
                      answers[currentQuestionData.key] === option.value
                        ? 'border-pink-500 bg-pink-50 text-pink-700 shadow-md shadow-pink-500/10 scale-[1.01]'
                        : 'border-gray-200 bg-white hover:border-pink-300 hover:bg-pink-50/40 text-gray-700 hover:shadow-sm'
                    ]"
                  >
                    <span class="flex items-center gap-3">
                      <span
                        :class="[
                          'flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-200',
                          answers[currentQuestionData.key] === option.value
                            ? 'border-pink-500 bg-pink-500 text-white'
                            : 'border-gray-300 text-gray-400'
                        ]"
                      >
                        <svg v-if="answers[currentQuestionData.key] === option.value" class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                        <template v-else>{{ String.fromCharCode(65 + idx) }}</template>
                      </span>
                      <span>{{ option.label }}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </Transition>

          <!-- Nav -->
          <div class="mt-10 flex items-center justify-between">
            <button
              v-if="currentQuestion > 0"
              @click="prevQuestion"
              class="flex items-center gap-2 text-gray-400 hover:text-gray-600 font-medium transition-colors py-2 px-1 -ml-1 min-h-[44px]"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
              Anterior
            </button>
            <div v-else></div>

            <Transition name="fade-scale">
              <button
                v-if="currentQuestionAnswered"
                @click="nextQuestion"
                class="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-3 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md transition-all duration-200 min-h-[44px]"
              >
                {{ currentQuestion === questions.length - 1 ? 'Ver mi resultado' : 'Siguiente' }}
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </button>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- S3 — CAPTURA DEL LEAD                        -->
    <!-- ============================================ -->
    <section v-if="currentStep === 'capture'" class="min-h-screen flex flex-col bg-gradient-to-br from-pink-50/50 via-purple-50/30 to-white relative overflow-hidden">
      <!-- Decorative -->
      <div class="absolute top-[-10%] right-[-15%] w-[400px] h-[400px] bg-pink-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <header class="relative z-10 w-full py-4 px-6">
        <NuxtLink to="/" class="inline-block">
          <span class="text-xl font-black tracking-tight">
            <span class="text-gray-800">FONO</span><span class="text-pink-500">CAROH</span>
          </span>
        </NuxtLink>
      </header>

      <!-- Progress bar full -->
      <div class="w-full bg-gray-100 h-1 relative">
        <div class="h-full bg-gradient-to-r from-pink-500 to-purple-500 w-full rounded-r-full"></div>
        <div class="absolute top-0 h-full w-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-r-full blur-sm opacity-50"></div>
      </div>

      <div class="relative z-10 flex-1 flex items-center justify-center px-6 py-8 sm:py-12">
        <div class="w-full max-w-md mx-auto">
          <!-- Success icon con pulse -->
          <div class="text-center mb-8">
            <div class="relative inline-flex items-center justify-center w-16 h-16 mb-5">
              <div class="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full animate-ping opacity-20"></div>
              <div class="relative w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-pink-500/30">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              </div>
            </div>
            <h2 class="text-2xl sm:text-3xl font-bold mb-3 leading-tight">Tu nivel recomendado está calculado</h2>
            <p class="text-gray-500 text-sm sm:text-base">Déjanos tus datos para ver tu resultado y recibir tu ruta personalizada.</p>
          </div>

          <form @submit.prevent="submitLead" class="space-y-4">
            <div>
              <label for="nombre" class="block text-sm font-semibold text-gray-700 mb-1.5">Nombre</label>
              <input
                id="nombre"
                v-model="leadData.nombre"
                type="text"
                required
                autocomplete="given-name"
                placeholder="Tu nombre"
                class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-0 outline-none transition-all duration-200 text-gray-800 placeholder-gray-400 bg-white hover:border-gray-300"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <input
                id="email"
                v-model="leadData.email"
                type="email"
                required
                autocomplete="email"
                placeholder="tu@email.com"
                class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-0 outline-none transition-all duration-200 text-gray-800 placeholder-gray-400 bg-white hover:border-gray-300"
              />
            </div>

            <div>
              <label for="whatsapp" class="block text-sm font-semibold text-gray-700 mb-1.5">WhatsApp</label>
              <div class="flex gap-2">
                <select
                  v-model="leadData.codigoPais"
                  class="w-[110px] px-3 py-3.5 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-0 outline-none transition-all duration-200 text-gray-800 bg-white text-sm hover:border-gray-300"
                >
                  <option value="+56">+56 CL</option>
                  <option value="+54">+54 AR</option>
                  <option value="+57">+57 CO</option>
                  <option value="+52">+52 MX</option>
                  <option value="+51">+51 PE</option>
                  <option value="+593">+593 EC</option>
                  <option value="+58">+58 VE</option>
                  <option value="+55">+55 BR</option>
                  <option value="+598">+598 UY</option>
                  <option value="+595">+595 PY</option>
                  <option value="+591">+591 BO</option>
                  <option value="+506">+506 CR</option>
                  <option value="+507">+507 PA</option>
                  <option value="+503">+503 SV</option>
                  <option value="+502">+502 GT</option>
                  <option value="+504">+504 HN</option>
                  <option value="+505">+505 NI</option>
                  <option value="+34">+34 ES</option>
                  <option value="+1">+1 US</option>
                </select>
                <input
                  id="whatsapp"
                  v-model="leadData.whatsapp"
                  type="tel"
                  required
                  autocomplete="tel"
                  placeholder="9 1234 5678"
                  class="flex-1 px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-0 outline-none transition-all duration-200 text-gray-800 placeholder-gray-400 bg-white hover:border-gray-300"
                />
              </div>
            </div>

            <div>
              <label for="pais" class="block text-sm font-semibold text-gray-700 mb-1.5">País</label>
              <select
                id="pais"
                v-model="leadData.pais"
                required
                class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-0 outline-none transition-all duration-200 text-gray-800 bg-white hover:border-gray-300"
              >
                <option value="" disabled>Selecciona tu país</option>
                <option value="Chile">Chile</option>
                <option value="Argentina">Argentina</option>
                <option value="Colombia">Colombia</option>
                <option value="México">México</option>
                <option value="Perú">Perú</option>
                <option value="Ecuador">Ecuador</option>
                <option value="Venezuela">Venezuela</option>
                <option value="Brasil">Brasil</option>
                <option value="Uruguay">Uruguay</option>
                <option value="Paraguay">Paraguay</option>
                <option value="Bolivia">Bolivia</option>
                <option value="Costa Rica">Costa Rica</option>
                <option value="Panamá">Panamá</option>
                <option value="España">España</option>
                <option value="Estados Unidos">Estados Unidos</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <!-- Consentimiento -->
            <label class="flex items-start gap-3 cursor-pointer pt-1">
              <input
                v-model="leadData.consentimiento"
                type="checkbox"
                required
                class="mt-0.5 w-5 h-5 text-pink-500 border-gray-300 rounded focus:ring-pink-500 cursor-pointer"
              />
              <span class="text-xs text-gray-500 leading-relaxed">
                Acepto recibir información sobre los programas de FONOCAROH por email y WhatsApp. Puedo darme de baja en cualquier momento.
              </span>
            </label>

            <button
              type="submit"
              :disabled="submitting"
              class="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg mt-6"
            >
              <template v-if="submitting">
                <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Calculando...
              </template>
              <template v-else>
                Ver mi nivel recomendado
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
              </template>
            </button>

            <p class="text-center text-xs text-gray-400 mt-3">
              Te enviaremos también tu ruta completa por email
            </p>
          </form>
        </div>
      </div>
    </section>

    <!-- ============================================ -->
    <!-- S4 — RESULTADO PERSONALIZADO                 -->
    <!-- ============================================ -->
    <section v-if="currentStep === 'result'" class="min-h-screen flex flex-col bg-gradient-to-br from-gray-50/50 to-white relative overflow-hidden">
      <!-- Decorative -->
      <div class="absolute top-[10%] left-[-10%] w-[350px] h-[350px] bg-pink-200/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-[5%] right-[-10%] w-[300px] h-[300px] bg-purple-200/15 rounded-full blur-3xl pointer-events-none"></div>

      <header class="relative z-10 w-full py-5 px-6">
        <NuxtLink to="/" class="inline-block">
          <span class="text-xl font-black tracking-tight">
            <span class="text-gray-800">FONO</span><span class="text-pink-500">CAROH</span>
          </span>
        </NuxtLink>
      </header>

      <div class="relative z-10 flex-1 flex items-center justify-center px-6 py-8 sm:py-12">
        <div class="w-full max-w-2xl mx-auto result-animate">

          <!-- Confetti visual sutil -->
          <p class="text-center text-sm text-gray-400 font-medium mb-6 animate-fade-in">Resultado basado en tus respuestas</p>

          <!-- Tarjeta resultado -->
          <div class="bg-white rounded-3xl shadow-xl shadow-gray-200/60 border border-gray-100/80 overflow-hidden">
            <!-- Header gradiente -->
            <div class="relative bg-gradient-to-br from-pink-500 via-purple-500 to-purple-700 px-6 sm:px-8 py-10 text-white text-center overflow-hidden">
              <!-- Noise overlay sutil -->
              <div class="absolute inset-0 opacity-[0.06]" style="background-image: radial-gradient(circle at 1px 1px, white 1px, transparent 0); background-size: 20px 20px;"></div>

              <div class="relative z-10">
                <div class="inline-flex items-center justify-center w-20 h-20 bg-white/15 backdrop-blur-sm rounded-2xl mb-5 border border-white/20 shadow-lg">
                  <span class="text-4xl font-black tracking-tight">{{ nivelResult.badge }}</span>
                </div>
                <p class="text-pink-200 text-xs font-bold uppercase tracking-[0.2em] mb-3">Tu nivel recomendado</p>
                <h2 class="text-2xl sm:text-3xl font-black leading-tight">{{ nivelResult.nombre }}</h2>
              </div>
            </div>

            <!-- Body -->
            <div class="px-6 sm:px-8 py-8">
              <p class="text-gray-600 mb-6 leading-relaxed text-[15px]">{{ nivelResult.descripcion }}</p>

              <!-- Nota especial -->
              <div v-if="nivelResult.nota" class="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200/60 rounded-xl px-5 py-4 mb-6">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>
                  <p class="text-sm text-pink-700 font-medium leading-relaxed">{{ nivelResult.nota }}</p>
                </div>
              </div>

              <!-- Bullets -->
              <div class="space-y-3.5 mb-8">
                <div
                  v-for="(bullet, i) in nivelResult.bullets"
                  :key="i"
                  class="flex items-start gap-3"
                >
                  <div class="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mt-0.5">
                    <svg class="w-3.5 h-3.5 text-pink-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </div>
                  <span class="text-gray-700 font-medium text-[15px]">{{ bullet }}</span>
                </div>
              </div>

              <!-- CTA -->
              <a
                :href="nivelResult.ctaUrl"
                class="group block w-full text-center bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <span class="flex items-center justify-center gap-2">
                  {{ nivelResult.ctaText }}
                  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                </span>
              </a>
            </div>
          </div>

          <!-- Mini-mapa de niveles -->
          <div class="mt-10">
            <p class="text-center text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-5">Los 4 niveles de la Ruta</p>
            <div class="grid grid-cols-4 gap-2 sm:gap-3">
              <div
                v-for="nivel in nivelesMap"
                :key="nivel.id"
                :class="[
                  'rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border-2 transition-all duration-300',
                  computedNivel === nivel.id
                    ? 'border-pink-500 bg-pink-50 shadow-md shadow-pink-500/10 scale-[1.03]'
                    : 'border-gray-200/80 bg-white/80'
                ]"
              >
                <div
                  class="text-base sm:text-lg font-black mb-1"
                  :class="computedNivel === nivel.id ? 'text-pink-600' : 'text-gray-300'"
                >
                  {{ nivel.badge }}
                </div>
                <p
                  class="text-[10px] sm:text-xs font-semibold leading-tight"
                  :class="computedNivel === nivel.id ? 'text-pink-700' : 'text-gray-400'"
                >
                  {{ nivel.shortName }}
                </p>
                <div v-if="computedNivel === nivel.id" class="mt-2">
                  <span class="inline-block text-[9px] sm:text-[10px] font-bold text-pink-600 bg-pink-100 px-2 py-0.5 rounded-full uppercase tracking-wider">Tu nivel</span>
                </div>
              </div>
            </div>

            <!-- Connector line between levels -->
            <div class="hidden sm:flex items-center justify-center mt-4 px-8">
              <div class="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>

            <div class="text-center mt-6">
              <NuxtLink
                to="/ruta-fotobiomodulacion"
                class="inline-flex items-center gap-1.5 text-sm text-pink-500 hover:text-pink-600 font-semibold transition-colors"
              >
                Ver la ruta completa
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer mini -->
      <footer class="relative z-10 py-6 px-6 text-center text-xs text-gray-400">
        FONOCAROH &middot; Formación en Fotobiomodulación Fonoaudiológica
      </footer>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false
})

// SEO
useHead({
  title: '¿En qué nivel de la Fotobiomodulación estás? | FONOCAROH',
  meta: [
    { name: 'description', content: 'Descubre tu nivel en Fotobiomodulación fonoaudiológica en 1 minuto. Quiz gratuito con recomendación personalizada de la pionera en FBM en Chile.' },
    { name: 'theme-color', content: '#ec4899' },
    { property: 'og:title', content: '¿En qué nivel de la Fotobiomodulación estás? | FONOCAROH' },
    { property: 'og:description', content: 'Responde 4 preguntas y descubre exactamente por dónde empezar tu formación en FBM fonoaudiológica.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'FONOCAROH' },
    // { name: 'robots', content: 'noindex, nofollow' } // Descomentar si es solo tráfico pagado
  ]
})

// --- Estado ---

type Step = 'hero' | 'quiz' | 'capture' | 'result'

const currentStep = ref<Step>('hero')
const currentQuestion = ref(0)
const transitionDirection = ref('slide-left')
const submitting = ref(false)

const answers = reactive<Record<string, string>>({
  profesion: '',
  experiencia: '',
  equipo: '',
  objetivo: ''
})

const leadData = reactive({
  nombre: '',
  email: '',
  whatsapp: '',
  codigoPais: '+56',
  pais: '',
  consentimiento: false
})

// --- Opciones del quiz (datos unificados) ---

const fallbackQuestions = [
  {
    key: 'profesion',
    title: '¿Cuál es tu profesión?',
    options: [
      { value: 'fonoaudiologo', label: 'Fonoaudiólogo/a' },
      { value: 'otra_neuro', label: 'Otra profesión de neurorehabilitación (neurología, terapia ocupacional, psicología, kinesiología…)' },
      { value: 'estudiante', label: 'Estudiante de fonoaudiología' }
    ]
  },
  {
    key: 'experiencia',
    title: '¿Cuál describe mejor tu relación con la fotobiomodulación hoy?',
    options: [
      { value: 'cero', label: 'Nunca la he usado, parto de cero' },
      { value: 'fundamentos', label: 'Conozco los fundamentos, pero no la aplico con seguridad clínica' },
      { value: 'aplico', label: 'La aplico regularmente y quiero llegar al siguiente nivel' }
    ]
  },
  {
    key: 'equipo',
    title: '¿Tienes equipo láser?',
    options: [
      { value: 'no_tengo', label: 'Todavía no' },
      { value: 'evaluando', label: 'Estoy evaluando comprar uno' },
      { value: 'tengo', label: 'Sí, ya tengo equipo' }
    ]
  },
  {
    key: 'objetivo',
    title: '¿Qué quieres lograr en los próximos 6 meses?',
    options: [
      { value: 'entender', label: 'Entender la FBM y partir con seguridad' },
      { value: 'protocolos', label: 'Dominar protocolos clínicos por patología (disfagia, voz, parálisis facial…)' },
      { value: 'transcraneal', label: 'Intervenir el sistema nervioso central (FBM transcraneal)' },
      { value: 'practica', label: 'Práctica clínica supervisada con pacientes reales' }
    ]
  }
]

const questions = ref(fallbackQuestions)

// Load questions from Firestore (with fallback)
const { activeQuestions: firestoreQuestions, loadQuestions: loadQuizQuestions } = useQuizFbm()


// --- Mapa de niveles ---

const LANDING_RUTA_URL = '/ruta-fotobiomodulacion'

const nivelesMap = [
  { id: 1, badge: '01', shortName: 'Principiantes' },
  { id: 2, badge: '02', shortName: 'Especialización' },
  { id: 3, badge: '03', shortName: 'Neurofoto.' },
  { id: 4, badge: '04', shortName: 'Pasantía' }
]

interface NivelResult {
  nivel: number
  badge: string
  nombre: string
  descripcion: string
  bullets: string[]
  nota: string | null
  ctaText: string
  ctaUrl: string
}

const nivelesData: Record<number, NivelResult> = {
  1: {
    nivel: 1,
    badge: '01',
    nombre: 'Nivel 1 · FBM para Principiantes',
    descripcion: 'Este es tu punto de partida ideal. Vas a adquirir los fundamentos de la fotobiomodulación aplicada a fonoaudiología, desde la física del láser hasta tus primeros protocolos clínicos.',
    bullets: [
      'Fundamentos de fotobiomodulación y seguridad láser',
      'Dosimetría básica aplicada a fonoaudiología',
      'Tus primeros protocolos clínicos con confianza'
    ],
    nota: 'Lo que pagues en el Nivel 1 se abona a tu Especialización.',
    ctaText: 'Ver el Nivel 1 en detalle',
    ctaUrl: `${LANDING_RUTA_URL}#nivel-1`
  },
  2: {
    nivel: 2,
    badge: '02',
    nombre: 'Nivel 2 · Especialización en FBM',
    descripcion: 'Ya tienes la base. Ahora vas a dominar protocolos clínicos específicos por patología y llevar tu práctica al siguiente nivel de precisión.',
    bullets: [
      'Protocolos avanzados: disfagia, voz, parálisis facial',
      'Dosimetría clínica avanzada por caso',
      'Acceso a la App de protocolos clínicos como bonus'
    ],
    nota: null,
    ctaText: 'Ver la Especialización en detalle',
    ctaUrl: `${LANDING_RUTA_URL}#nivel-2`
  },
  3: {
    nivel: 3,
    badge: '03',
    nombre: 'Nivel 3 · Inmersión en Neurofotobiomodulación',
    descripcion: 'Estás lista/o para la frontera de la fotobiomodulación: intervención del sistema nervioso central. El programa más avanzado de FBM en fonoaudiología de Latinoamérica.',
    bullets: [
      'FBM transcraneal: mecanismos y protocolos',
      'Neuroplasticidad inducida por fotobiomodulación',
      'Abordaje multidisciplinario del SNC'
    ],
    nota: null,
    ctaText: 'Ver la Inmersión en detalle',
    ctaUrl: `${LANDING_RUTA_URL}#nivel-3`
  },
  4: {
    nivel: 4,
    badge: '04',
    nombre: 'Nivel 4 · Pasantía Clínica',
    descripcion: 'El paso final: práctica clínica supervisada con pacientes reales. Aplicas todo lo aprendido con mentoría directa.',
    bullets: [
      'Atención de pacientes reales supervisada',
      'Retroalimentación clínica personalizada',
      'Certificación de competencia práctica'
    ],
    nota: null,
    ctaText: 'Conocer requisitos y postular',
    ctaUrl: `${LANDING_RUTA_URL}#nivel-4`
  }
}

// --- Computed ---

const currentQuestionData = computed(() => questions.value[currentQuestion.value])

const currentQuestionAnswered = computed(() => {
  return !!answers[currentQuestionData.value.key]
})

const computedNivel = computed(() => calcularNivel())

const nivelResult = computed(() => {
  const nivel = computedNivel.value
  const data = { ...nivelesData[nivel] }

  if (answers.profesion === 'estudiante' && nivel === 1) {
    data.nota = 'Como estudiante, este es tu mejor punto de partida. Puedes avanzar a la Especialización incluso durante tu carrera.'
  }

  if (answers.profesion === 'otra_neuro' && nivel === 1) {
    data.nota = 'Los contenidos clínicos de este nivel están orientados a fonoaudiología, pero los fundamentos de FBM aplican a tu disciplina.'
  }

  return data
})

// --- UTM ---

const utmParams = ref<Record<string, string>>({})

onMounted(async () => {
  // UTM params
  const params = new URLSearchParams(window.location.search)
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
  utmKeys.forEach(key => {
    const val = params.get(key)
    if (val) utmParams.value[key.replace('utm_', '')] = val
  })

  // Load questions from Firestore (with hardcoded fallback)
  try {
    await loadQuizQuestions()
    if (firestoreQuestions.value.length > 0) {
      questions.value = firestoreQuestions.value.map(q => ({
        key: q.key,
        title: q.title,
        options: q.options
      }))
    }
  } catch (err) {
    console.error('Error loading quiz questions from Firestore, using fallback:', err)
  }
})

// --- Lógica de cualificación ---

function calcularNivel(): number {
  const { profesion, experiencia, equipo, objetivo } = answers

  // Prioridad 1: práctica supervisada → Nivel 4
  if (objetivo === 'practica') return 4

  // Prioridad 2: transcraneal o aplica regularmente → Nivel 3
  if (objetivo === 'transcraneal' || experiencia === 'aplico') return 3

  // Prioridad 3: otra profesión de neurorehabilitación → Nivel 3
  // Excepción: si parte de cero Y quiere entender FBM → Nivel 1 con nota
  if (profesion === 'otra_neuro') {
    if (experiencia === 'cero' && objetivo === 'entender') return 1
    return 3
  }

  // Prioridad 4: parto de cero O (no tiene equipo Y quiere entender) → Nivel 1
  if (experiencia === 'cero') return 1
  if (equipo === 'no_tengo' && objetivo === 'entender') return 1

  // Prioridad 5: estudiante → Nivel 1
  if (profesion === 'estudiante') return 1

  // Resto → Nivel 2 (conoce fundamentos y/o busca protocolos)
  return 2
}

// --- Navegación ---

function startQuiz() {
  currentStep.value = 'quiz'
  currentQuestion.value = 0
}

function selectAnswer(key: string, value: string) {
  answers[key] = value
  // Auto-avance con delay para que se vea la selección
  setTimeout(() => nextQuestion(), 350)
}

function nextQuestion() {
  if (!currentQuestionAnswered.value) return

  if (currentQuestion.value < questions.value.length - 1) {
    transitionDirection.value = 'slide-left'
    currentQuestion.value++
  } else {
    currentStep.value = 'capture'
  }
}

function prevQuestion() {
  if (currentQuestion.value > 0) {
    transitionDirection.value = 'slide-right'
    currentQuestion.value--
  }
}

// --- Envío del lead ---

async function submitLead() {
  if (submitting.value) return
  submitting.value = true

  const nivel = calcularNivel()
  const payload = {
    nombre: leadData.nombre.trim(),
    email: leadData.email.trim().toLowerCase(),
    whatsapp: `${leadData.codigoPais}${leadData.whatsapp.trim()}`,
    pais: leadData.pais,
    respuestas: {
      profesion: answers.profesion,
      experiencia: answers.experiencia,
      equipo: answers.equipo,
      objetivo: answers.objetivo
    },
    nivel_recomendado: nivel,
    utm: Object.keys(utmParams.value).length > 0 ? utmParams.value : null
  }

  // --- Hooks para Meta Pixel (descomentar cuando esté configurado) ---
  // if (typeof fbq !== 'undefined') {
  //   fbq('track', 'Lead', { content_name: 'Quiz FBM', content_category: `Nivel ${nivel}` })
  //   fbq('trackCustom', `QuizNivel${nivel}`)
  // }

  // --- Hooks para GA4 (descomentar cuando esté configurado) ---
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', 'generate_lead', { event_category: 'Quiz FBM', event_label: `Nivel ${nivel}` })
  //   gtag('event', `quiz_nivel_${nivel}`, { event_category: 'Quiz FBM' })
  // }

  try {
    await $fetch('/api/quiz-lead', {
      method: 'POST',
      body: payload
    })
  } catch (error) {
    // No bloquear al usuario si el POST falla
    console.error('Error al enviar lead (no bloqueante):', error)
  }

  // --- Fallback: envío a webhook externo (descomentar y configurar URL) ---
  // try {
  //   const webhookUrl = '{{WEBHOOK_URL}}'
  //   await $fetch(webhookUrl, { method: 'POST', body: { ...payload, utm: utmParams.value } })
  // } catch {}

  submitting.value = false
  currentStep.value = 'result'
}
</script>

<style scoped>
/* ===== Design tokens ===== */
.quiz-page {
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
}

/* ===== Hero fluid typography ===== */
.hero-title {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3.25rem);
}

/* ===== Shimmer effect on CTA ===== */
.cta-shimmer {
  position: relative;
  overflow: hidden;
}
.cta-shimmer::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { left: -100%; }
  50% { left: 150%; }
}

/* ===== Quiz option stagger ===== */
.quiz-option {
  animation: option-appear 0.35s var(--ease-spring) backwards;
  transition: all var(--duration-normal) var(--ease-smooth);
  will-change: transform, border-color, background-color;
}

@keyframes option-appear {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ===== Slide transitions ===== */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.35s var(--ease-smooth);
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(40px);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-40px);
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-40px);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translateX(40px);
}

/* ===== Fade scale for next button ===== */
.fade-scale-enter-active {
  transition: all 0.3s var(--ease-spring);
}
.fade-scale-leave-active {
  transition: all 0.2s var(--ease-smooth);
}
.fade-scale-enter-from {
  opacity: 0;
  transform: scale(0.9);
}
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

/* ===== Result section entrance ===== */
.result-animate {
  animation: result-reveal 0.6s var(--ease-spring) both;
}

@keyframes result-reveal {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* ===== Animation delays ===== */
.animation-delay-100 { animation-delay: 100ms; }
.animation-delay-200 { animation-delay: 200ms; }
.animation-delay-300 { animation-delay: 300ms; }
.animation-delay-500 { animation-delay: 500ms; }
.animation-delay-2000 { animation-delay: 2s; }

/* ===== Blob animation ===== */
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -30px) scale(1.05); }
  66% { transform: translate(-15px, 15px) scale(0.95); }
}
.animate-blob { animation: blob 8s ease-in-out infinite; }

/* ===== Generic fade in ===== */
.animate-fade-in {
  animation: fadeIn 0.6s ease both;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ===== Slide up ===== */
.animate-slide-up {
  animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ===== Focus visible (accessibility) ===== */
:focus-visible {
  outline: 3px solid #ec4899;
  outline-offset: 2px;
  border-radius: 8px;
}
:focus:not(:focus-visible) {
  outline: none;
}

/* ===== Reduced motion ===== */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .cta-shimmer::after {
    animation: none;
  }
}
</style>
