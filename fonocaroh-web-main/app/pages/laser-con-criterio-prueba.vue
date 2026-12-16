<template>
  <div class="lc bg-[#F6F8FB] text-[#0E1726] pb-24 lg:pb-0">
    <a href="#oferta" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:rounded-sm focus-ring">Saltar al contenido</a>

    <!-- ============ PORTADA: vende y aclara en el mismo vistazo ============ -->
    <header class="relative overflow-hidden border-b border-[#DDE3EC]">
      <div class="grid-bg" aria-hidden="true"></div>
      <div class="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:py-20">
        <div>
          <p class="kicker">Laserterapia clínica · Odontología + Fonoaudiología</p>
          <h1 class="serif mt-5 text-[3.4rem] font-bold leading-[.95] tracking-[-.035em] text-[#0E1726] sm:text-7xl lg:text-[5.6rem]">
            Láser con <span class="grad">criterio</span>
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

    <!-- Título formal + ficha de datos clave: lo esencial de un vistazo -->
    <div class="border-b border-[#DDE3EC] bg-white">
      <div class="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <p class="kicker">Formación</p>
        <p class="serif mt-2 text-xl font-semibold leading-snug text-[#0E1726] sm:text-2xl">{{ offer.formalName }}</p>
        <ul class="mt-4 flex flex-wrap gap-2" aria-label="Formato">
          <li v-for="(c, i) in chips" :key="c" class="chip"><i>0{{ i + 1 }}</i>{{ c }}</li>
        </ul>
        <dl class="facts mt-6">
          <div v-for="f in keyFacts" :key="f.k" class="fact">
            <dt class="kicker">{{ f.k }}</dt>
            <dd class="mt-2 text-[.95rem] font-semibold leading-snug text-[#0E1726]">{{ f.v }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- ============ RECORRIDO: cómo funciona, en tres pasos ============ -->
    <section id="oferta" class="scroll-mt-20 border-b border-[#DDE3EC]">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Cómo funciona</p>
        <h2 class="serif mt-4 max-w-3xl text-3xl font-semibold leading-tight text-[#0E1726] sm:text-4xl">Tres pasos, de la nivelación a la práctica.</h2>
        <ol class="timeline mt-12">
          <li v-for="(st, i) in journey" :key="st.title" class="tl-step">
            <span class="tl-dot mono" aria-hidden="true">{{ i + 1 }}</span>
            <div>
              <p class="kicker">{{ st.tag }}</p>
              <h3 class="serif mt-2 text-2xl font-semibold leading-snug text-[#0E1726]">{{ st.title }}</h3>
              <p class="mt-2 text-[#33425E]">{{ st.text }}</p>
            </div>
          </li>
        </ol>
        <div class="mt-10 grid gap-6 border-t border-[#0E1726] pt-6 md:grid-cols-[1fr_auto] md:items-center">
          <p class="max-w-3xl text-[#33425E]"><strong class="text-[#0E1726]">Tu rol en la práctica.</strong> {{ practiceText }}</p>
          <a v-if="cta" :href="cta.url" target="_blank" rel="noopener" class="link" @click="track('laser_cta_click', 'recorrido')">{{ cta.label }} →</a>
        </div>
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

        <figure class="mt-14">
          <img src="/img/laser-con-criterio/formacion-anterior.jpg" width="1600" height="900" alt="Asistentes y docente al cierre de una formación anterior de FONOCAROH en Perú" class="aspect-[16/9] w-full rounded-[2px] object-cover object-center" loading="lazy" />
          <figcaption class="mono mt-3 text-xs uppercase tracking-wider text-[#9FB0CC]">Formación anterior de FONOCAROH · Perú</figcaption>
        </figure>

        <div v-if="offer.decisionMapEnabled" class="mt-10 border border-dashed border-white/40 p-6">
          <h3 class="font-bold">Mapa de decisión clínica</h3><p>Contenido pendiente de aprobación docente.</p>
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

    <!-- ============ PROGRAMA ============ -->
    <section id="programa" class="scroll-mt-20 border-b border-[#DDE3EC]">
      <div class="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Programa completo</p>
        <div class="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 class="serif text-3xl font-semibold text-[#0E1726] sm:text-4xl">Seis módulos</h2>
          <button type="button" class="link" @click="toggleAll">{{ allOpen ? 'Contraer todo' : 'Expandir todo' }}</button>
        </div>

        <!-- Selector: resalta los módulos de cada profesión -->
        <div class="mt-8" role="group" aria-label="Ver el programa según tu profesión">
          <p class="kicker">Ver el programa según tu profesión</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button v-for="o in professions" :key="o.id" type="button" class="pill" :class="{ on: profession === o.id }" :aria-pressed="profession === o.id" @click="pickProfession(o.id)">{{ o.label }}</button>
          </div>
          <p v-if="profession !== 'all'" class="mt-4 border-l-2 border-[#F51E7C] pl-3 text-[.95rem] text-[#33425E]">
            <strong class="text-[#0E1726]">Del programa de {{ currentProf.who }}:</strong> {{ currentProf.examples.join(' · ') }}.
            Los módulos I, II, III y VI son comunes a ambas profesiones.
          </p>
        </div>

        <div class="mt-8 border-t border-[#0E1726]">
          <div v-for="(m, i) in modules" :id="m.id" :key="m.id" class="scroll-mt-24 border-b border-[#DDE3EC] transition-opacity" :class="{ 'opacity-45': dimmed(m.id) }">
            <h3>
              <button type="button" class="flex w-full items-baseline gap-5 py-5 text-left focus-ring" :aria-expanded="isOpen(m.id)" :aria-controls="m.id + '-panel'" @click="toggle(m.id)">
                <span class="serif w-10 shrink-0 text-2xl text-[#C70058]">{{ roman[i] }}</span>
                <span class="serif flex-1 text-xl font-semibold leading-snug text-[#0E1726] sm:text-2xl">{{ titleOf(m.title) }}</span>
                <span v-if="badgeOf(m.id)" class="badge">{{ badgeOf(m.id) }}</span>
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

    <!-- ============ INSCRIPCIÓN ============ -->
    <section id="inscripcion" class="scroll-mt-20">
      <div class="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <p class="kicker">Inscripción</p>
        <h2 class="serif mt-4 text-3xl font-semibold leading-tight text-[#0E1726] sm:text-5xl">Da el paso para inscribirte.</h2>

        <!-- Tarjeta única: resumen de compra + botón -->
        <div class="mt-10 border border-[#0E1726] bg-white p-6 sm:p-10">
          <p class="kicker">Resumen</p>
          <p class="serif mt-3 text-2xl font-semibold leading-snug text-[#0E1726]">{{ offer.name }}</p>
          <p class="mt-1 text-[#33425E]">{{ offer.formalName }}.</p>
          <ul class="mt-5 space-y-2 border-t border-[#DDE3EC] pt-5">
            <li v-for="l in summaryList" :key="l" class="border-l-2 border-[#F51E7C] pl-3">{{ l }}</li>
          </ul>
          <p v-if="offer.price" class="serif mt-6 text-3xl font-semibold text-[#0E1726]">{{ offer.price }}</p>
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
import { offer, modules, resolveCta, dateLabel, pendingFields } from '~/data/laser-con-criterio'

const isDev = import.meta.dev
useLaserTracking('prueba')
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

const chips = ['Nivelación online', '2 jornadas en Santiago', 'Práctica supervisada']
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']
const titleOf = (t: string) => t.replace(/^Módulo [IVX]+\.\s*/, '')

const steps = [
  { question: '¿Qué necesito evaluar?', title: 'Nivelación online', text: 'Llegas a las jornadas con un lenguaje común.' },
  { question: '¿Qué criterio guía la elección?', title: 'Análisis con los docentes', text: 'Objetivo terapéutico, tejido, equipo y parámetros, relacionados.' },
  { question: '¿Cómo lo razona el docente en la práctica?', title: 'Práctica supervisada en Santiago', text: 'Observas y discutes las decisiones en dos jornadas.' },
]

const practiceText = computed(() => offer.practiceConditions || 'La práctica es supervisada por los docentes. Si observas demostraciones o participas en la atención de pacientes se confirmará antes de la inscripción.')

// Ficha de datos clave: solo datos confirmados
const keyFacts = computed(() => {
  const f: Array<{ k: string; v: string }> = []
  if (date.value) f.push({ k: 'Cuándo', v: date.value })
  if (offer.schedule) f.push({ k: 'Horario', v: offer.schedule })
  f.push({ k: 'Formato', v: 'Online + 2 jornadas presenciales' })
  if (offer.venue) f.push({ k: 'Sede', v: offer.venue })
  f.push({ k: 'Grabaciones', v: 'Streaming y acceso por 1 año' })
  if (offer.certification) f.push({ k: 'Certificación', v: offer.certification.replace(/\.$/, '') })
  if (offer.price) f.push({ k: 'Valor', v: offer.price })
  if (offer.seats) f.push({ k: 'Cupos', v: offer.seats })
  return f
})

// Recorrido: tres pasos
const journey = computed(() => [
  { tag: 'Online', title: 'Nivelación', text: 'Llegas a las jornadas con un lenguaje común. Se accede mediante la plataforma Sinaptya.' },
  { tag: 'Santiago', title: 'Dos jornadas presenciales', text: 'Demostración y práctica supervisada' + (date.value ? ` · ${date.value}` : '') + (offer.schedule ? ` · ${offer.schedule}` : '') + '.' },
  { tag: 'Sinaptya', title: 'Streaming y grabaciones', text: 'Las jornadas se transmiten por streaming y quedan publicadas en Sinaptya, con acceso por 1 año.' },
])

const summaryList = computed(() => {
  const l = [offer.summaryLine]
  if (date.value) l.push(date.value)
  if (offer.venue) l.push(offer.venue)
  if (offer.schedule) l.push(offer.schedule)
  return l
})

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
const organizers = ['Laser Movement Group', 'Fonocaroh', 'CENAD']
const sponsors = ['LaserSmile', 'MMOptics', 'DMC']

// FAQ: solo respuestas con dato confirmado. No se inventa nada.
const faqs = computed(() => {
  const list = [
    { q: '¿La formación es 100% online?', a: 'No. Comienza con una nivelación online y continúa con dos jornadas presenciales de demostración y práctica supervisada en Santiago. Las jornadas presenciales se transmiten por streaming y quedan publicadas en Sinaptya, con acceso por 1 año.' },
    { q: '¿Para quién es?', a: 'Para profesionales de Odontología y Fonoaudiología. Es una sola formación para ambas profesiones.' },
  ]
  const optional: Array<[string, string | null]> = [
    ['¿Observaré demostraciones o participaré en la práctica?', offer.practiceConditions],
    ['¿Cuándo y dónde se realiza?', [date.value, offer.venue, offer.schedule].filter(Boolean).join(' · ') || null],
    ['¿Cuál es el valor?', offer.price],
    ['¿Cuántos cupos hay?', offer.seats],
    ['¿Hay requisitos?', offer.requirements],
    ['¿Entrega certificación?', offer.certification],
    ['¿Cómo accedo a los materiales?', offer.materialsAccess],
    ['¿Cuál es la política de cancelación?', offer.cancellationPolicy],
  ]
  optional.forEach(([q, a]) => { if (a) list.push({ q, a }) })
  return list
})

const professions = [
  { id: 'all', label: 'Todos', who: '', examples: [] as string[], moduleId: '' },
  { id: 'odonto', label: 'Soy odontólogo/a', who: 'Odontología', examples: ['Aplicaciones en tejidos orales', 'Periodoncia', 'Endodoncia'], moduleId: 'm4' },
  { id: 'fono', label: 'Soy fonoaudiólogo/a', who: 'Fonoaudiología', examples: ['Deglución y disfagia', 'Parálisis facial', 'Láser en rehabilitación'], moduleId: 'm5' },
]
const profession = ref('all')
const currentProf = computed(() => professions.find(p => p.id === profession.value)!)
const pickProfession = (id: string) => {
  profession.value = id
  track('laser_selector_profesion', id)
  const mod = professions.find(p => p.id === id)?.moduleId
  openSet.value = new Set(['m1', ...(mod ? [mod] : [])])
}
const badgeOf = (id: string) => (id === 'm4' ? 'Odontología' : id === 'm5' ? 'Fonoaudiología' : '')
const dimmed = (id: string) => (profession.value === 'odonto' && id === 'm5') || (profession.value === 'fono' && id === 'm4')
const openSet = ref<Set<string>>(new Set(['m1']))
const isOpen = (id: string) => openSet.value.has(id)
const toggle = (id: string) => {
  const s = new Set(openSet.value)
  s.has(id) ? s.delete(id) : s.add(id)
  openSet.value = s
}
const allOpen = computed(() => openSet.value.size === modules.length)
const toggleAll = () => { openSet.value = allOpen.value ? new Set() : new Set(modules.map(m => m.id)) }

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
  title: '[PRUEBA] Láser con criterio · versión con recorrido',
  description: 'Formación en laserterapia clínica para odontología y fonoaudiología: nivelación online y dos jornadas presenciales de práctica supervisada en Santiago.',
  robots: 'noindex, nofollow', // página de prueba: nunca se indexa
  ogTitle: 'Láser con criterio | Formación en laserterapia clínica',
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
.facts { display: flex; flex-wrap: wrap; gap: 1px; border: 1px solid #DDE3EC; background: #DDE3EC; }
.fact { flex: 1 1 9.5rem; background: #F6F8FB; padding: 1rem; }
.timeline { display: grid; gap: 0; counter-reset: s; }
.tl-step { position: relative; display: grid; grid-template-columns: 3rem 1fr; gap: 1rem; padding-bottom: 2rem; }
.tl-step:last-child { padding-bottom: 0; }
.tl-step::before { content: ''; position: absolute; left: 1.5rem; top: 3rem; bottom: 0; width: 2px; background: linear-gradient(#78118B, #F51E7C); }
.tl-step:last-child::before { display: none; }
.tl-dot { display: grid; place-items: center; width: 3rem; height: 3rem; border: 2px solid #0E1726; background: #fff; border-radius: 2px; font-weight: 500; font-size: 1.1rem; color: #0E1726; }
@media (min-width: 900px) {
  .timeline { grid-template-columns: repeat(3, 1fr); gap: 2rem; }
  .tl-step { grid-template-columns: 1fr; gap: 1.25rem; padding-bottom: 0; }
  .tl-step::before { left: 3rem; right: -2rem; top: 1.5rem; bottom: auto; width: auto; height: 2px; background: linear-gradient(90deg, #78118B, #F51E7C); }
}
.pill { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: .85rem; font-weight: 500; border: 1px solid #0E1726; background: #fff; color: #0E1726; padding: .6rem 1rem; border-radius: 2px; }
.pill.on { background: #0E1726; color: #fff; }
.pill:focus-visible { outline: 3px solid #78118B; outline-offset: 3px; }
.badge { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: .7rem; letter-spacing: .06em; text-transform: uppercase; color: #78118B; border: 1px solid #78118B; padding: .2rem .5rem; border-radius: 2px; white-space: nowrap; }
</style>
