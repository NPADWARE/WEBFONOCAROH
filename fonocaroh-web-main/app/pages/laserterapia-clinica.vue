<template>
  <div class="lc bg-[#F6F8FB] text-[#0E1726] pb-24 lg:pb-0">
    <a href="#oferta" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:rounded-sm focus-ring">Saltar al contenido</a>

    <!-- ============ PORTADA: vende y aclara en el mismo vistazo ============ -->
    <header class="relative overflow-hidden border-b border-[#DDE3EC]">
      <div class="grid-bg" aria-hidden="true"></div>
      <div class="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:py-20">
        <div>
          <p class="kicker">Curso intensivo teórico-práctico</p>
          <h1 class="serif mt-5 text-3xl font-bold leading-tight tracking-[-.025em] text-[#0E1726] sm:text-5xl">
            Formación en <span class="grad block text-[2.6rem] leading-[1.05] sm:text-6xl">Laserterapia Clínica</span> para Odontología y Fonoaudiología
          </h1>
          <p class="mt-6 max-w-xl text-2xl font-medium leading-snug text-[#1c2a44]">
            Antes de elegir los parámetros, aprende a explicar tu decisión.
          </p>
          <p v-if="date || offer.price" class="mono mt-5 text-sm font-medium text-[#0E1726]">
            <span v-if="date">{{ date }}</span><span v-if="date && offer.price"> · </span><span v-if="offer.price">{{ offer.price }}</span>
          </p>
          <div class="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a v-if="cta" :href="cta.url" target="_blank" rel="noopener" class="btn" @click="track('laser_cta_click', 'hero')">{{ cta.label }}</a>
            <a href="#programa" class="link" @click="track('laser_ver_programa')">Ver programa →</a>
          </div>
          <p class="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-[#33425E]">
            ¿Qué necesitas evaluar antes de elegir un equipo láser y sus parámetros? Trabaja ese razonamiento con el Dr. Gabriel Pallas y la fga. Carolina Henríquez.
          </p>
        </div>

        <!-- Docentes: fotografía protagonista, marcas de encuadre -->
        <div class="relative grid grid-cols-2 gap-3 sm:gap-4" aria-label="Docentes">
          <figure class="frame">
            <img src="/img/laser-con-criterio/gabriel-pallas.jpg" width="738" height="1387" alt="Retrato del Dr. Gabriel Pallas" class="aspect-[3/4.4] w-full object-cover object-top" fetchpriority="high" />
            <figcaption><strong>Dr. Gabriel Pallas</strong>Odontólogo</figcaption>
          </figure>
          <figure class="frame">
            <img src="/img/docentes/carolina/carolina-henriquez-hero.jpeg" width="1024" height="1280" alt="Retrato de la fga. Carolina Henríquez con equipos láser" class="aspect-[3/4.4] w-full object-cover object-top" fetchpriority="high" />
            <figcaption><strong>Fga. Carolina Henríquez</strong>Fonoaudióloga</figcaption>
          </figure>
        </div>
      </div>
    </header>

    <!-- ============ VIDEO DE INVITACIÓN (subtítulos incrustados) ============ -->
    <section aria-labelledby="video-titulo" class="border-b border-[#DDE3EC]">
      <div class="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
        <p class="kicker">Invitación</p>
        <h2 id="video-titulo" class="serif mt-4 text-3xl font-semibold leading-tight text-[#0E1726] sm:text-4xl">Carolina te cuenta de qué se trata.</h2>
        <video class="mt-8 aspect-video w-full rounded-[3px] bg-[#0E1726]" controls playsinline preload="none" poster="/video/laser-con-criterio/invitacion-carolina.jpg" @play.once="track('laser_video_play')">
          <source src="/video/laser-con-criterio/invitacion-carolina.mp4" type="video/mp4" />
        </video>
      </div>
    </section>

    <!-- ============ QUÉ INCLUYE ============ -->
    <section id="oferta" class="scroll-mt-20 border-b border-[#DDE3EC]">
      <div class="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:py-24">
        <div>
          <p class="kicker">Qué incluye</p>
          <h2 class="serif mt-4 text-3xl font-semibold leading-tight text-[#0E1726] sm:text-4xl">Qué incluye, y qué ocurre dónde.</h2>
          <p class="mt-4 text-[#33425E]">Una sola formación para Odontología, Fonoaudiología y más.</p>
        </div>
        <dl class="border-t border-[#0E1726]">
          <div v-for="r in offerRows" :key="r.q" class="grid gap-1 border-b border-[#DDE3EC] py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt class="text-sm font-semibold uppercase tracking-wider text-[#78118B]">{{ r.q }}</dt>
            <dd>
              <template v-if="r.cta">
                <a v-if="cta" :href="cta.url" target="_blank" rel="noopener" class="link" @click="track('laser_cta_click', 'oferta')">{{ cta.label }} →</a>
                <span v-else>La inscripción se habilitará próximamente.</span>
              </template>
              <template v-else>{{ r.a }}</template>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- ============ EL DIFERENCIAL: TRES PREGUNTAS ============ -->
    <section class="bg-[#0E1726] text-white">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker kicker-dark">Cómo se vive la formación</p>
        <h2 class="serif mt-4 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
          Del equipo y el protocolo, a la decisión que puedes justificar.
        </h2>
        <p class="mt-5 max-w-2xl text-lg text-[#C5D0E3]">
          El curso conecta la nivelación online con la oportunidad de observar cómo los docentes razonan una decisión y de discutir por qué la toman durante la práctica supervisada.
        </p>
        <ol class="mt-12 border-t border-white/25">
          <li v-for="(s, i) in steps" :key="s.question" class="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[4rem_1fr_16rem] sm:items-baseline sm:gap-6">
            <span class="serif text-4xl font-bold text-[#FF4D9A]">{{ i + 1 }}</span>
            <p class="serif text-2xl font-semibold leading-snug text-white sm:text-3xl">{{ s.question }}</p>
            <p class="text-sm text-[#9FB0CC]"><strong class="block text-white">{{ s.title }}</strong>{{ s.text }}</p>
          </li>
        </ol>

        <h3 class="serif mt-16 text-2xl font-semibold text-white">Qué te llevas</h3>
        <div class="mt-6 grid gap-8 border-t border-white/25 pt-6 md:grid-cols-3">
          <div v-for="b in benefits" :key="b.title">
            <h4 class="serif text-xl font-semibold leading-snug text-white">{{ b.title }}</h4>
            <p class="mt-2 text-[#C5D0E3]">{{ b.text }}</p>
          </div>
        </div>

        <figure class="mx-auto mt-14 max-w-4xl">
          <img src="/img/laser-con-criterio/formacion-grupal.jpg" width="1280" height="960" alt="Grupo de participantes y docentes de una formación anterior de FONOCAROH" class="aspect-[4/3] w-full rounded-[2px] object-cover object-center" loading="lazy" />
          <figcaption class="mono mt-3 text-xs uppercase tracking-wider text-[#9FB0CC]">Formación anterior de FONOCAROH</figcaption>
        </figure>

        <div v-if="offer.decisionMapEnabled" class="mt-10 border border-dashed border-white/40 p-6">
          <h3 class="font-bold">Mapa de decisión clínica</h3><p>Contenido pendiente de aprobación docente.</p>
        </div>
      </div>
    </section>

    <!-- ============ ¿ES PARA MÍ? ============ -->
    <section class="border-b border-[#DDE3EC]">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">¿Es para mí?</p>
        <h2 class="serif mt-4 max-w-3xl text-3xl font-semibold leading-tight text-[#0E1726] sm:text-4xl">Odontología, Fonoaudiología y más: una sola formación y una sola inscripción.</h2>
        <div class="mt-10 grid border-t border-[#0E1726] md:grid-cols-2">
          <article v-for="(a, i) in audiences" :key="a.title" class="py-8 md:px-8" :class="i === 0 ? 'md:border-r md:border-[#DDE3EC] md:pl-0' : 'border-t border-[#DDE3EC] md:border-t-0 md:pr-0'">
            <h3 class="serif text-3xl font-semibold text-[#0E1726]">{{ a.title }}</h3>
            <p class="mt-4 text-sm font-semibold uppercase tracking-wider text-[#78118B]">Del programa</p>
            <p class="mt-1 text-lg">{{ a.examples.join(' · ') }}</p>
            <a :href="'#' + a.moduleId" class="link mt-5 inline-block" @click.prevent="goToModule(a.moduleId)">{{ a.linkText }} →</a>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ DOCENTES ============ -->
    <section class="border-b border-[#DDE3EC] bg-[#EAEFF6]">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Docentes</p>
        <h2 class="serif mt-4 text-3xl font-semibold text-[#0E1726] sm:text-4xl">Quiénes conducen la formación</h2>

        <div class="mt-10 grid gap-10 border-t border-[#0E1726] pt-8 md:grid-cols-2 md:gap-14">
          <article v-for="t in teachers" :key="t.name">
            <h3 class="serif text-3xl font-semibold text-[#0E1726]">{{ t.name }}</h3>
            <p class="mt-1 text-[#5B6B85]">{{ t.role }}</p>
            <ul class="mt-5 space-y-3">
              <li v-for="c in t.points" :key="c" class="border-l-2 border-[#F51E7C] pl-3 text-[.95rem]">{{ c }}</li>
            </ul>
          </article>
        </div>

        <dl class="mt-12 grid gap-8 border-t border-[#DDE3EC] pt-8 md:grid-cols-2">
          <div><dt class="text-sm font-semibold uppercase tracking-wider text-[#78118B]">Organizan</dt>
            <dd class="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
              <img src="/img/laser-con-criterio/laser-movement-group-logo.jpg" width="770" height="366" alt="Laser Movement Group" class="h-16 w-auto mix-blend-multiply" loading="lazy" />
              <img src="/img/laser-con-criterio/fonocaroh-logo.jpg" width="320" height="320" alt="FONOCAROH Neurorehabilitación" class="h-16 w-16 rounded-[3px]" loading="lazy" />
              <img src="/img/laser-con-criterio/cenad-logo.jpg" width="640" height="292" alt="CENAD, Centro de Neurorehabilitación Aplicado a la Deglución" class="h-16 w-auto rounded-[3px]" loading="lazy" />
            </dd></div>
          <div><dt class="text-sm font-semibold uppercase tracking-wider text-[#78118B]">Auspician</dt><dd class="mt-2 inline-flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[3px] bg-[#0E1726] px-6 py-4">
              <img src="/img/laser-con-criterio/laser-smile.png" width="900" height="406" alt="LaserSmile" class="h-11 w-auto" loading="lazy" />
              <img src="/img/laser-con-criterio/mmoptics.png" width="200" height="39" alt="MMOptics" class="h-7 w-auto" loading="lazy" />
              <img src="/img/laser-con-criterio/dmc-blanco.svg" width="100" height="33" alt="DMC" class="h-8 w-auto" loading="lazy" />
            </dd></div>
        </dl>
      </div>
    </section>

    <!-- ============ CRONOGRAMA ============ -->
    <section id="cronograma" aria-labelledby="cronograma-titulo" class="scroll-mt-20 border-b border-[#DDE3EC] bg-white">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Cronograma</p>
        <h2 id="cronograma-titulo" class="serif mt-4 text-3xl font-semibold leading-tight text-[#0E1726] sm:text-4xl">Las dos jornadas, hora por hora</h2>
        <div class="mt-10 grid gap-10 md:grid-cols-2">
          <div v-for="d in agenda" :key="d.day">
            <h3 class="serif border-b border-[#0E1726] pb-3 text-2xl font-semibold text-[#0E1726]">{{ d.day }}</h3>
            <dl>
              <div v-for="[hour, text] in d.blocks" :key="hour" class="grid gap-1 border-b border-[#DDE3EC] py-3 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                <dt class="mono text-sm font-medium text-[#78118B]">{{ hour }}</dt>
                <dd class="text-[.95rem] text-[#33425E]">{{ text }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ PROGRAMA ============ -->
    <section id="programa" class="scroll-mt-20 border-b border-[#DDE3EC]">
      <div class="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Programa completo</p>
        <div class="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 class="serif text-3xl font-semibold text-[#0E1726] sm:text-4xl">Seis módulos</h2>
          <button type="button" class="link" @click="toggleAll">{{ allOpen ? 'Contraer todo' : 'Expandir todo' }}</button>
        </div>

        <div class="mt-8 border-t border-[#0E1726]">
          <div v-for="(m, i) in modules" :id="m.id" :key="m.id" class="scroll-mt-24 border-b border-[#DDE3EC]">
            <h3>
              <button type="button" class="flex w-full items-baseline gap-5 py-5 text-left focus-ring" :aria-expanded="isOpen(m.id)" :aria-controls="m.id + '-panel'" @click="toggle(m.id)">
                <span class="serif w-10 shrink-0 text-2xl text-[#C70058]">{{ roman[i] }}</span>
                <span class="serif flex-1 text-xl font-semibold leading-snug text-[#0E1726] sm:text-2xl">{{ titleOf(m.title) }}</span>
                <span class="hidden text-sm text-[#5B6B85] sm:inline">{{ m.items.length }} temas</span>
                <span class="w-5 text-right text-2xl leading-none text-[#78118B]" aria-hidden="true">{{ isOpen(m.id) ? '−' : '+' }}</span>
              </button>
            </h3>
            <div v-show="isOpen(m.id)" :id="m.id + '-panel'" role="region" :aria-labelledby="m.id" class="pb-7 sm:pl-[3.75rem]">
              <p v-if="m.intro" class="mb-3 font-semibold">{{ m.intro }}</p>
              <ul class="grid gap-x-10 gap-y-2 sm:grid-cols-2">
                <li v-for="it in m.items" :key="it" class="border-l border-[#C3CCDA] pl-3">{{ it }}</li>
              </ul>
              <p v-if="m.outro" class="mt-4 text-[#33425E]">{{ m.outro }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CERTIFICACIONES ============ -->
    <section id="certificaciones" aria-labelledby="certificaciones-titulo" class="scroll-mt-20 border-b border-[#0E1726] bg-[#0E1726] text-white">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="mono text-xs font-semibold uppercase tracking-widest text-[#FFA3D0]">Ruta de certificación</p>
        <h2 id="certificaciones-titulo" class="serif mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">Obtienes 4 certificados</h2>
        <p class="mt-4 max-w-2xl text-lg text-[#D5DEEF]">Uno por cada etapa y uno final por la formación completa.</p>

        <!-- Cada tarjeta se ve como un diploma (ilustrativo: sin firmas ni emisor) -->
        <ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(c, i) in certificates" :key="c.title" class="min-w-0 rounded-[4px] bg-[#FFFDF8] p-2 text-center text-[#0E1726] shadow-xl" :class="i === 3 ? 'sm:col-span-2 lg:col-span-3' : i === 2 ? 'sm:col-span-2 lg:col-span-1' : ''">
            <div class="flex h-full flex-col items-center border-2 px-4 py-6 outline outline-1 outline-offset-[-7px]" :class="i === 3 ? 'border-[#B8860B] outline-[#B8860B]/50' : 'border-[#78118B] outline-[#78118B]/40'">
              <p class="mono text-xs font-semibold uppercase tracking-[.3em]" :class="i === 3 ? 'text-[#8A6508]' : 'text-[#78118B]'">Certificado {{ i + 1 }} de 4</p>
              <h3 class="serif mt-3 text-xl font-semibold leading-tight sm:text-2xl">{{ c.title }}</h3>
              <p class="mt-2 text-sm text-[#5B6B85]">{{ c.how }}</p>
              <!-- Sello con cintas -->
              <svg class="mt-auto pt-4" :class="i === 3 ? 'h-28 w-24 text-[#B8860B]' : 'h-24 w-20 text-[#C70058]'" viewBox="0 0 64 80" aria-hidden="true">
                <path fill="currentColor" opacity=".7" d="M18 44 8 74l10-4 6 9 8-27zM46 44l10 30-10-4-6 9-8-27z" />
                <circle cx="32" cy="30" r="27" fill="currentColor" />
                <circle cx="32" cy="30" r="21" fill="none" stroke="#FFFDF8" stroke-width="1.5" stroke-dasharray="2 2.5" />
                <text x="32" y="38" text-anchor="middle" font-size="23" font-weight="700" fill="#FFFDF8">{{ i === 3 ? '★' : i + 1 }}</text>
              </svg>
            </div>
          </li>
        </ol>

        <p class="mt-6 text-sm text-[#D5DEEF]">Ruta propuesta. Las entidades emisoras y los requisitos definitivos se confirmarán antes de la inscripción.</p>
      </div>
    </section>

    <!-- ============ INSCRIPCIÓN ============ -->
    <section id="inscripcion" class="scroll-mt-20">
      <div class="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Inscripción</p>
        <h2 class="serif mt-4 text-3xl font-semibold leading-tight text-[#0E1726] sm:text-5xl">Da el paso para inscribirte.</h2>

        <!-- Tarjeta única: resumen de compra + botón -->
        <div class="mt-10 rounded-md border-[3px] border-[#78118B] bg-white p-6 shadow-[8px_8px_0_#F51E7C] sm:p-10">
          <p class="kicker">Resumen</p>
          <p class="serif mt-3 text-2xl font-semibold leading-snug text-[#0E1726]">{{ offer.name }}</p>
          <ul class="mt-5 space-y-2 border-t border-[#DDE3EC] pt-5">
            <li v-for="l in summaryList" :key="l" class="border-l-2 border-[#F51E7C] pl-3">{{ l }}</li>
          </ul>
          <p v-if="offer.price" class="serif mt-6 text-3xl font-semibold text-[#0E1726]">{{ offer.price }}</p>
          <p v-if="offer.priceLater" class="mt-1 text-[#33425E]">{{ offer.priceLater }}</p>
          <p v-if="offer.seats" class="mt-1 text-sm text-[#33425E]">{{ offer.seats }}</p>
          <div class="mt-6">
            <a v-if="cta" :href="cta.url" target="_blank" rel="noopener" class="btn w-full sm:w-auto" @click="track('laser_cta_click', 'inscripcion')">{{ cta.label }}</a>
            <p v-else class="text-[#33425E]">La inscripción se habilitará próximamente.</p>
          </div>
          <!-- Solo cuando el botón realmente lleva a inscribirse en Sinaptya -->
          <p v-if="goesToSinaptya" class="mt-5 text-sm text-[#33425E]">
            La inscripción se completa en <span class="sinaptya-word">SINAPTYA</span>, plataforma donde también se publican las jornadas. Se abrirá en una pestaña nueva.
          </p>
        </div>

        <h3 class="serif mt-16 text-2xl font-semibold text-[#0E1726]">Preguntas frecuentes</h3>
        <div class="mt-4 border-t border-[#0E1726]">
          <details v-for="f in faqs" :key="f.q" class="group border-b border-[#DDE3EC]">
            <summary class="flex cursor-pointer list-none items-baseline justify-between gap-4 py-4 font-semibold text-[#0E1726] focus-ring">
              {{ f.q }}<span class="text-xl text-[#78118B] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="pb-5 text-[#33425E]">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- CTA fijo en móvil (se oculta al llegar al pie de página del sitio) -->
    <div v-if="cta && barVisible" class="fixed inset-x-0 bottom-0 z-40 border-t border-[#DDE3EC] bg-[#F6F8FB]/95 p-3 backdrop-blur lg:hidden">
      <a :href="cta.url" target="_blank" rel="noopener" class="btn w-full" @click="track('laser_cta_click', 'barra_movil')">{{ cta.label }}</a>
    </div>

    <!-- Solo staging/desarrollo -->
    <div v-if="isDev && pending.length" class="fixed bottom-20 left-3 z-50 lg:bottom-4">
      <button type="button" class="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-amber-950 shadow-lg focus-ring" :aria-expanded="showPending" @click="showPending = !showPending">Pendientes ({{ pending.length }})</button>
      <div v-if="showPending" class="mt-2 w-80 max-w-[85vw] rounded-md bg-amber-50 p-4 text-sm text-amber-950 shadow-xl ring-1 ring-amber-300">
        <strong>Datos pendientes — solo visible en staging</strong>
        <ul class="mt-2 list-disc space-y-1 pl-5"><li v-for="p in pending" :key="p">{{ p }}</li></ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { offer, agenda, modules, resolveCta, dateLabel, pendingFields } from '~/data/laser-con-criterio'

const isDev = import.meta.dev
useLaserTracking('actual')
const config = useRuntimeConfig()
const showPending = ref(false)
const barVisible = ref(true)
onMounted(() => {
  const footer = document.querySelector('footer')
  if (!footer || !('IntersectionObserver' in window)) return
  const io = new IntersectionObserver(([e]) => { barVisible.value = !e.isIntersecting })
  io.observe(footer)
  onBeforeUnmount(() => io.disconnect())
})

const cta = computed(() => resolveCta())
const date = computed(() => dateLabel())
const pending = computed(() => pendingFields())
// El aviso «se completa en Sinaptya» solo sale si el botón es de inscripción y apunta a Sinaptya.
const goesToSinaptya = computed(() => cta.value?.state === 'enroll' && /(^|\/\/|\.)sinaptya\.com(\/|$)/.test(cta.value.url))

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']
const titleOf = (t: string) => t.replace(/^Módulo [IVX]+\.\s*/, '')

const steps = [
  { question: '¿Qué necesito evaluar?', title: 'Nivelación online', text: 'Llegas a las jornadas con un lenguaje común.' },
  { question: '¿Qué criterio guía la elección?', title: 'Análisis con los docentes', text: 'Objetivo terapéutico, tejido, equipo y parámetros, relacionados.' },
  { question: '¿Cómo lo razona el docente en la práctica?', title: 'Práctica con pacientes en Santiago', text: 'Dos jornadas teórico-prácticas con el Dr. Pallas y la fga. Henríquez.' },
]

const offerRows = computed(() => {
  const r: Array<{ q: string; a?: string; cta?: boolean }> = [
    { q: 'Para quién', a: 'Profesionales y estudiantes avanzados de Odontología, Fonoaudiología y carreras afines de la salud.' },
    { q: 'Online', a: 'La nivelación, a la que se accede mediante la plataforma Sinaptya.' },
    { q: 'En Santiago', a: 'Curso intensivo teórico-práctico de dos jornadas, con práctica clínica con pacientes' + (date.value ? ` (${date.value}).` : '.') },
    { q: 'Streaming y grabación', a: 'Las jornadas presenciales se transmiten por streaming y quedan publicadas en Sinaptya, con acceso por 1 año.' },
    { q: 'Tu rol en la práctica', a: offer.practiceConditions || 'Práctica clínica con pacientes junto al Dr. Gabriel Pallas y la fga. Carolina Henríquez.' },
  ]
  r.push({ q: 'Áreas', a: 'Infantil y adulto.' })
  if (offer.venue || offer.schedule) r.push({ q: 'Sede y horarios', a: [offer.venue, offer.schedule].filter(Boolean).join(' · ') })
  r.push({ q: 'Inscripción', cta: true })
  return r
})

const summaryList = computed(() => {
  const l = [offer.summaryLine]
  if (date.value) l.push(date.value)
  if (offer.venue) l.push(offer.venue)
  if (offer.schedule) l.push(offer.schedule)
  return l
})

const audiences = [
  { title: 'Odontología', examples: ['Aplicaciones en tejidos orales', 'Periodoncia', 'Endodoncia'], moduleId: 'm4', linkText: 'Ver el Módulo IV' },
  { title: 'Fonoaudiología', examples: ['Deglución y disfagia', 'Parálisis facial', 'Láser en rehabilitación'], moduleId: 'm5', linkText: 'Ver el Módulo V' },
]

const benefits = [
  { title: 'Criterios para analizar el caso', text: 'Un marco para decidir qué evaluar antes de elegir equipo y parámetros.' },
  { title: 'Parámetros y objetivo, relacionados', text: 'Comprendes cómo se vinculan los parámetros con el objetivo terapéutico y el tejido.' },
  { title: 'Observar y discutir decisiones', text: 'Durante la práctica puedes ver cómo deciden los docentes y conversar el porqué.' },
]

// Perfiles equilibrados (tres puntos cada uno). Pallas: ficha profesional. Carolina: página «Sobre nosotros» del sitio.
// Pendiente: confirmar versión aprobada y añadir qué enseña cada docente.
const teachers = [
  {
    name: 'Dr. Gabriel Pallas',
    role: 'Odontólogo · Creador y director de Laser Movement Group',
    points: [
      'Universidad de la República (Udelar), Uruguay.',
      'Habilitado en láser en APCD-FAOA (São Paulo, Brasil), con capacitación en neurofotobiomodulación (ALLASER) y en láser oncológico.',
      'Disertante en congresos internacionales como WFLD, Fórum Clínico ALLASER y SOLALO.',
    ],
  },
  {
    name: 'Fga. Carolina Henríquez',
    role: 'Fonoaudióloga · Fundadora de FONOCAROH',
    points: [
      'Especialista en neurorehabilitación, deglución y fotobiomodulación.',
      'Certificación internacional en neurorehabilitación, intervención en disfagia y fotobiomodulación.',
      'Fundadora de FONOCAROH, espacio de formación para profesionales de la fonoaudiología.',
    ],
  },
]
const certificates = [
  { title: 'Fundamentos y bioseguridad', how: 'Por la etapa 1: comprender.' },
  { title: 'Planificación clínica y dosimetría', how: 'Por la etapa 2: planificar.' },
  { title: 'Entrenamiento práctico supervisado', how: 'Con mención en Odontología o en Fonoaudiología y Rehabilitación.' },
  { title: 'Formación completa en Laserterapia Clínica', how: 'Al aprobar las tres etapas y completar los seis módulos.' },
]
const organizers = ['Laser Movement Group', 'Fonocaroh', 'CENAD']
const sponsors = ['LaserSmile', 'MMOptics', 'DMC']

// FAQ: solo respuestas con dato confirmado. No se inventa nada.
const faqs = computed(() => {
  const list = [
    { q: '¿La formación es 100% online?', a: 'No. Comienza con una nivelación online y continúa con dos jornadas presenciales teórico-prácticas en Santiago, con práctica clínica con pacientes. Las jornadas presenciales se transmiten por streaming y quedan publicadas en Sinaptya, con acceso por 1 año.' },
    { q: '¿Para quién es?', a: 'Para profesionales y estudiantes avanzados de Odontología, Fonoaudiología y carreras afines de la salud.' },
  ]
  const optional: Array<[string, string | null]> = [
    ['¿Observaré demostraciones o participaré en la práctica?', offer.practiceConditions],
    ['¿Cuándo y dónde se realiza?', [date.value, offer.venue, offer.schedule].filter(Boolean).join(' · ') || null],
    ['¿Cuál es el valor?', [offer.price, offer.priceLater].filter(Boolean).join(' · ') || null],
    ['¿Cuántos cupos hay?', offer.seats],
    ['¿Hay requisitos?', offer.requirements],
    ['¿Qué certificaciones incluye la formación?', 'La ruta contempla tres certificaciones por etapa y un certificado por la formación completa. Las entidades emisoras y los requisitos definitivos se confirmarán antes de la inscripción.'],
    ['¿Cómo accedo a los materiales?', offer.materialsAccess],
    ['¿Cuál es la política de cancelación?', offer.cancellationPolicy],
  ]
  optional.forEach(([q, a]) => { if (a) list.push({ q, a }) })
  return list
})

const openSet = ref<Set<string>>(new Set(['m1']))
const isOpen = (id: string) => openSet.value.has(id)
const toggle = (id: string) => {
  const s = new Set(openSet.value)
  s.has(id) ? s.delete(id) : s.add(id)
  openSet.value = s
}
const allOpen = computed(() => openSet.value.size === modules.length)
const toggleAll = () => { openSet.value = allOpen.value ? new Set() : new Set(modules.map(m => m.id)) }
const goToModule = (id: string) => {
  openSet.value = new Set(openSet.value).add(id)
  nextTick(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}

const track = (name: string, where?: string) => {
  if (import.meta.client) (window as any).clarity?.('event', where ? `${name}_${where}` : name)
}

useHead({
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap' },
  ],
})

// noindex solo en vista previa: se levanta con LASER_LANDING_PUBLISHED=true
useSeoMeta({
  title: 'Formación en Laserterapia Clínica para Odontología y Fonoaudiología | FONOCAROH',
  description: 'Formación en laserterapia clínica para odontología y fonoaudiología: nivelación online y dos jornadas presenciales de práctica supervisada en Santiago.',
  robots: config.public.laserLandingPublished ? 'index, follow' : 'noindex, nofollow',
  ogTitle: 'Formación en Laserterapia Clínica | FONOCAROH',
  ogDescription: 'Nivelación online + dos jornadas presenciales en Santiago + práctica supervisada.',
})
</script>

<style scoped>
.serif { font-family: 'Space Grotesk', system-ui, sans-serif; letter-spacing: -.02em; }
.mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
.lc { font-family: 'Space Grotesk', system-ui, sans-serif; }
.kicker { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: .75rem; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: #78118B; }
.kicker::before { content: '// '; color: #F51E7C; }
.kicker-dark { color: #FF9FCB; }
.link { white-space: nowrap; font-weight: 600; color: #0E1726; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: #F51E7C; text-decoration-thickness: 2px; }
.link:hover { color: #78118B; }
.btn { position: relative; display: inline-flex; align-items: center; justify-content: center; background: #0E1726; color: #fff; font-weight: 700; padding: 1rem 1.9rem; border-radius: 2px; transition: background .15s; }
.btn::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 3px; background: linear-gradient(90deg, #78118B, #F51E7C); }
.btn:hover { background: #1c2a44; }
.btn:focus-visible, .link:focus-visible, .focus-ring:focus-visible { outline: 3px solid #78118B; outline-offset: 5px; }
.focus-ring { outline: none; }
.grad { background: linear-gradient(90deg, #78118B, #F51E7C); -webkit-background-clip: text; background-clip: text; color: transparent; }
.grid-bg { position: absolute; inset: 0; background-image: linear-gradient(#DDE3EC 1px, transparent 1px), linear-gradient(90deg, #DDE3EC 1px, transparent 1px); background-size: 48px 48px; opacity: .3; -webkit-mask-image: linear-gradient(180deg, #000 45%, transparent); mask-image: linear-gradient(180deg, #000 45%, transparent); }
.chip { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: .8rem; font-weight: 500; border: 1px solid #0E1726; background: #fff; padding: .5rem .75rem; border-radius: 2px; }
.chip i { font-style: normal; color: #F51E7C; margin-right: .5rem; }
.frame { position: relative; margin: 0; background: #0E1726; border: 1px solid #0E1726; }
.frame img { display: block; }
.frame::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 60%, rgba(14,23,38,.8)); pointer-events: none; }
.frame figcaption { position: absolute; z-index: 2; left: 14px; right: 14px; bottom: 14px; color: #fff; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: .7rem; letter-spacing: .06em; text-transform: uppercase; }
.frame figcaption strong { display: block; font-size: .8rem; font-weight: 500; }

/* Sinaptya: solo una franja discreta (colores de sinaptya.com). Sustituir la palabra por el logo oficial aprobado. */
.sinaptya { background: #0a2f2f; font-family: Inter, system-ui, -apple-system, sans-serif; border-radius: 3px; }
.sinaptya-word { font-weight: 800; letter-spacing: .06em; background: linear-gradient(90deg, #4fb33a, #0b8f77); -webkit-background-clip: text; background-clip: text; color: transparent; }
</style>
