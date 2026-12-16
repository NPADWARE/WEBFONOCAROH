<template>
  <div class="catalogue font-sans text-slate-800">
    <header class="catalogue-intro">
      <div class="catalogue-shell">
        <p class="eyebrow">FORMACIÓN FONOCAROH</p>
        <div class="intro-layout">
          <div>
            <h1>Tu próximo paso<br><span>en la práctica clínica.</span></h1>
            <p class="intro-copy">Explora cursos, programas y recursos para seguir aprendiendo. Encuentra la formación que conecta con tu área de interés.</p>
          </div>
          <a class="catalogue-jump" href="#catalogo">Explorar {{ courses.length }} formaciones <span aria-hidden="true">↘</span></a>
        </div>
        <nav class="area-shortcuts" aria-label="Explorar por área">
          <a v-for="area in availableCategories" :key="area" href="#catalogo" @click="selectCategory(area)">{{ getCategoryTitle(area) }} <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>

    <main class="catalogue-shell">
      <section v-if="spotlightCourses.length" class="spotlight" aria-labelledby="spotlight-title">
        <div class="section-heading">
          <div><p class="eyebrow">PARA DESCUBRIR</p><h2 id="spotlight-title">En el foco de tu formación</h2></div>
          <a href="#catalogo" class="text-link">Ver todo el catálogo <span aria-hidden="true">↓</span></a>
        </div>
        <div class="spotlight-grid">
          <NuxtLink v-for="course in spotlightCourses" :key="course.slug" :to="getCourseLink(course)" class="spotlight-card">
            <img :src="getCourseImage(course)" :alt="fixTildes(course.title)" width="600" height="450" :style="{ objectPosition: getImagePosition(course), objectFit: getImageFit(course) }" />
            <div class="spotlight-content">
              <span class="spotlight-badge">{{ course.badge || 'DESTACADO' }}</span>
              <h3>{{ fixTildes(course.title) }}</h3>
              <p v-if="course.duration" class="spotlight-duration">{{ course.duration }}</p>
              <span class="spotlight-cta">{{ course.category === 'recursos' ? 'Conocer el recurso' : 'Conocer el programa' }} <span aria-hidden="true">↗</span></span>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section id="catalogo" class="catalogue-results" aria-labelledby="catalogue-title">
        <div class="section-heading">
          <div><p class="eyebrow">ELIGE TU ÁREA, ENCUENTRA TU FORMACIÓN</p><h2 id="catalogue-title">Todos los cursos y recursos</h2></div>
        </div>
        <div class="catalogue-controls">
          <div class="control-row">
            <div class="search-field">
              <label for="course-search">Buscar una formación</label>
              <div class="search-input"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input id="course-search" v-model="searchTerm" type="search" placeholder="Prueba con deglución, ELA o láser" /></div>
            </div>
            <div class="sort-field"><label for="course-sort">Ordenar por</label><select id="course-sort" v-model="sortOrder"><option value="recommended">Destacados primero</option><option value="title">Nombre: A–Z</option></select></div>
          </div>
          <div class="category-filters" role="group" aria-label="Filtrar por área">
            <button type="button" :aria-pressed="selectedCategory === 'all'" @click="selectCategory('all')">Todas <span>{{ courses.length }}</span></button>
            <button v-for="area in availableCategories" :key="area" type="button" :aria-pressed="selectedCategory === area" @click="selectCategory(area)">{{ getCategoryTitle(area) }} <span>{{ courses.filter(c => (c.category || 'otros') === area).length }}</span></button>
          </div>
        </div>
        <div class="results-summary" role="status" aria-live="polite" aria-atomic="true">
          <p>{{ filteredCourses.length }} {{ filteredCourses.length === 1 ? 'formación disponible' : 'formaciones disponibles' }}<span v-if="selectedCategory !== 'all'"> en {{ getCategoryTitle(selectedCategory) }}</span></p>
          <button v-if="searchTerm || selectedCategory !== 'all'" type="button" @click="clearFilters">Limpiar filtros</button>
        </div>
        <p v-if="catalogueError" class="catalogue-notice" role="alert">No pudimos cargar el catálogo completo. <button type="button" @click="refreshCatalogue()">Volver a intentar</button></p>
        <div v-if="filteredCourses.length" class="course-grid">
          <NuxtLink v-for="(course, index) in filteredCourses" :key="course.slug" :to="getCourseLink(course)" class="course-card">
            <div class="course-image">
              <img v-if="getCourseImage(course)" :src="getCourseImage(course)" :alt="fixTildes(course.title)" :style="{ objectPosition: getImagePosition(course), objectFit: getImageFit(course) }" width="800" height="600" :loading="index < 3 ? 'eager' : 'lazy'" />
              <div v-else class="image-placeholder" aria-hidden="true">F</div>
              <span v-if="course.badge" class="course-badge">{{ course.badge }}</span>
            </div>
            <div class="course-content">
              <p class="course-area">{{ getCategoryTitle(course.category || 'otros') }}</p>
              <h3>{{ fixTildes(course.title) }}</h3>
              <p class="course-description">{{ fixTildes(course.description) }}</p>
              <div class="course-meta"><span v-if="course.duration">{{ course.duration }}</span><span v-if="course.level" class="capitalize">{{ course.level }}</span><span v-if="course.format">{{ course.format }}</span></div>
              <div class="course-footer"><span>{{ course.category === 'recursos' ? 'Ver recurso' : 'Ver programa' }}</span><span aria-hidden="true">↗</span></div>
            </div>
          </NuxtLink>
        </div>
        <div v-else class="empty-results"><h3>No encontramos esa formación</h3><p>Prueba otra palabra o explora todas las áreas.</p><button type="button" @click="clearFilters">Ver todas las formaciones</button></div>
      </section>
      <aside class="guidance" aria-labelledby="guidance-title"><div><p class="eyebrow">TE ACOMPAÑAMOS A ELEGIR</p><h2 id="guidance-title">¿Qué formación se adapta a ti?</h2><p>Cuéntanos tu experiencia y tus intereses. Te ayudamos a encontrar tu próximo paso.</p></div><NuxtLink to="/contact">Quiero orientación <span aria-hidden="true">↗</span></NuxtLink></aside>
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
const { courses } = useCourses()
const staticCourses = [
  {
    id: 'static-neurofbm',
    slug: 'neurofotobiomodulacion',
    title: 'Inmersión en Neurofotobiomodulación Clínica',
    description: 'Tres días de formación intensiva basada en evidencia científica. Protocolos actualizados, aplicación transcraneal y certificación interdisciplinaria.',
    price: 500000,
    originalPrice: 600000,
    currency: 'CLP',
    category: 'fotobiomodulacion',
    duration: '3 días (19-21 Nov 2026)',
    level: 'avanzado',
    featured: true,
    published: true,
    enrollmentOpen: true,
    badge: 'NUEVO',
    badgeColor: 'pink',
    imageUrl: '/img/neurofotobiomodulacion/portada-neurofbm.png',
  },
  {
    id: 'static-libro-fbm',
    slug: 'libro-fotobiomodulacion',
    title: 'Fotobiomodulación en Fonoaudiología',
    description: 'Evidencia científica, protocolos clínicos y aplicaciones prácticas para integrar la terapia de luz en tu ejercicio profesional. Preventa disponible.',
    price: 35000,
    originalPrice: 55000,
    currency: 'CLP',
    category: 'recursos',
    duration: '8 capítulos',
    featured: false,
    published: true,
    enrollmentOpen: true,
    badge: 'PREVENTA',
    badgeColor: 'orange',
    imageUrl: '/img/cursos/fotobiomodulacion/libro-portada.jpg',
  }
]


const { data: fetchedCourses, error: catalogueError, refresh: refreshCatalogue } = await useAsyncData('courses-list', () =>
  $fetch('/api/courses', { params: { published: true } })
)
// Keep the existing data source and supplement only the two established landing pages.
watchEffect(() => {
  const bySlug = new Map((fetchedCourses.value || []).map(course => [course.slug, course]))
  for (const course of staticCourses) if (!bySlug.has(course.slug)) bySlug.set(course.slug, course)
  courses.value = [...bySlug.values()]
})
const tildeMap = {
  'Fotobiomodulacion': 'Fotobiomodulación',
  'fotobiomodulacion': 'fotobiomodulación',
  'Especializacion': 'Especialización',
  'especializacion': 'especialización',
  'Rehabilitacion': 'Rehabilitación',
  'rehabilitacion': 'rehabilitación',
  'Deglucion': 'Deglución',
  'deglucion': 'deglución',
  'Evaluacion': 'Evaluación',
  'evaluacion': 'evaluación',
  'Neurorehabilitacion': 'Neurorehabilitación',
  'neurorehabilitacion': 'neurorehabilitación',
  'Nutricion': 'Nutrición',
  'nutricion': 'nutrición',
  'Formacion': 'Formación',
  'formacion': 'formación',
  'Certificacion': 'Certificación',
  'certificacion': 'certificación',
  'Introduccion': 'Introducción',
  'introduccion': 'introducción',
  'Aplicacion': 'Aplicación',
  'aplicacion': 'aplicación',
  'Fonoaudiologia': 'Fonoaudiología',
  'fonoaudiologia': 'fonoaudiología',
  'Paralisis': 'Parálisis',
  'paralisis': 'parálisis',
  'Transcraneal': 'Transcraneal',
  'clinica': 'clínica',
  'Clinica': 'Clínica',
  'practica': 'práctica',
  'Practica': 'Práctica',
  'basico': 'básico',
  'Basico': 'Básico',
  'laser': 'láser',
  'Laser': 'Láser',
}
const tildeRegex = new RegExp('\\b(?:' + Object.keys(tildeMap).join('|') + ')\\b', 'g')
const fixTildes = (text) => {
  if (!text) return text
  return text.replace(tildeRegex, (match) => tildeMap[match] || match)
}


const searchTerm = ref('')
const selectedCategory = ref('all')
const sortOrder = ref('recommended')
const categoryOrder = ['deglucion', 'fotobiomodulacion', 'neurorehabilitacion', 'laser', 'ia', 'recursos']
const availableCategories = computed(() => [...new Set(courses.value.map(c => c.category || 'otros'))].sort((a, b) => {
  const rank = key => categoryOrder.includes(key) ? categoryOrder.indexOf(key) : categoryOrder.length
  return rank(a) - rank(b)
}))
const getCategoryTitle = category => ({
  deglucion: 'Disfagia y deglución', fotobiomodulacion: 'Fotobiomodulación',
  neurorehabilitacion: 'Neurodegenerativas', ia: 'Productividad e innovación',
  laser: 'Laserterapia', recursos: 'Libros y recursos', otros: 'Otras formaciones'
}[category] || category)
const spotlightSlugs = ['neurofotobiomodulacion', 'libro-fotobiomodulacion']
const spotlightCourses = computed(() => spotlightSlugs.map(slug => courses.value.find(c => c.slug === slug)).filter(Boolean))
const normalize = text => String(text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const filteredCourses = computed(() => {
  const words = normalize(searchTerm.value).trim().split(/\s+/).filter(Boolean)
  const result = courses.value.filter(course => {
    if (selectedCategory.value !== 'all' && (course.category || 'otros') !== selectedCategory.value) return false
    const haystack = normalize([course.title, course.description, course.level, course.format, getCategoryTitle(course.category)].join(' '))
    return words.every(word => haystack.includes(word))
  })
  return result.sort((a, b) => {
    if (sortOrder.value === 'title') return fixTildes(a.title).localeCompare(fixTildes(b.title), 'es')
    const rank = course => {
      const spotlightIndex = spotlightSlugs.indexOf(course.slug)
      if (spotlightIndex >= 0) return spotlightIndex
      if (course.slug === 'rehabilitacion-deglucion-iii') return 2
      return course.featured ? 3 : 4
    }
    return rank(a) - rank(b) || (a.displayOrder ?? 999) - (b.displayOrder ?? 999) || a.title.localeCompare(b.title, 'es')
  })
})
const selectCategory = category => { selectedCategory.value = category }
const clearFilters = () => { searchTerm.value = ''; selectedCategory.value = 'all' }
const customLandingPages = { 'neurofotobiomodulacion': '/neurofotobiomodulacion', 'libro-fotobiomodulacion': '/libro-fotobiomodulacion' }
const getCourseLink = course => customLandingPages[course.slug] || '/courses/' + course.slug
// Catalogue-specific editorial covers. Individual course pages retain their own assets.
const editorialImages = {
  'rehabilitacion-deglucion-iii': '/img/cursos/catalogo/terapia-deglucion.webp',
  'curso-en-evaluacion-de-la-deglucion': '/img/cursos/catalogo/evaluacion-clinica.webp',
  'especializacion-en-fotobiomodulacion': '/img/cursos/catalogo/fotobiomodulacion-clinica.webp',
  'rehabilitacion-disfagia': '/img/cursos/catalogo/rehabilitacion-alimentacion.webp',
  'curso-avanzado-ela': '/img/cursos/catalogo/cuidado-hospitalario.webp',
}
const fallbackImages = {
  'neurofotobiomodulacion': '/img/neurofotobiomodulacion/portada-neurofbm.png',
  'fotobiomodulacion-principiantes': '/img/cursos/fotobiomodulacion/fotobiomodulacion-principiantes.png',
  'curso-fotobiomodulacion-transcraneal': '/img/cursos/fotobiomodulacion/curso-fbm-transcraneana.png',
  'disfagia-nutricion-alternativa': '/img/cursos/disfagia/disfagia-nutricion.png',
  'ebook-deglucion-disfagia': '/img/cursos/ebook/e-book.png',
  'pasantia-fonoaudiologia-adulto': '/img/cursos/pasantia/portada-pasantia.png',
  'libera-tu-tiempo-con-ia': '/img/cursos/ia/POST SINAPTYA.png',
}
const getCourseImage = course => editorialImages[course.slug] || course.imageUrl || fallbackImages[course.slug] || null
const getImagePosition = course => course.slug === 'rehabilitacion-deglucion-iii' ? 'center 45%' : course.slug === 'neurofotobiomodulacion' ? 'center 35%' : 'center'
const getImageFit = course => course.category === 'recursos' || ['fotobiomodulacion-principiantes', 'pasantia-fonoaudiologia-adulto', 'disfagia-nutricion-alternativa'].includes(course.slug) ? 'contain' : 'cover'
// SEO Meta
useSeoMeta({
  title: 'Cursos de Fonoaudiología Online | Neurorehabilitación | Disfagia | ELA | FONOCAROH',
  description: 'Cursos de fonoaudiología online especializados en neurorehabilitación: ELA, disfagia, evaluación de deglución, fotobiomodulación. Certificados profesionales.',
  keywords: 'cursos fonoaudiología online, curso disfagia, curso ELA, fotobiomodulación curso, evaluación deglución, neurorehabilitación cursos',
  ogTitle: 'Cursos de Fonoaudiología y Neurorehabilitación Online | FONOCAROH',
  ogDescription: '8+ programas especializados: ELA, disfagia, fotobiomodulación, evaluación deglución, pasantía clínica intensiva.',
  ogImage: '/img/og-courses.jpg',
  ogUrl: 'https://fonocaroh.com/courses',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})


useHead(() => ({
  link: [{ rel: 'canonical', href: 'https://fonocaroh.com/courses' }],
  script: [{ type: 'application/ld+json', children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Formación FONOCAROH',
    numberOfItems: courses.value.length,
    itemListElement: courses.value.map((course, index) => ({ '@type': 'ListItem', position: index + 1, name: fixTildes(course.title), url: 'https://fonocaroh.com' + getCourseLink(course) }))
  }) }, { type: 'application/ld+json', children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://fonocaroh.com' }, { '@type': 'ListItem', position: 2, name: 'Cursos', item: 'https://fonocaroh.com/courses' }]
  }) }]
}))
</script>

<style scoped>
.catalogue { background: #fcfbf9; }
.catalogue-shell { max-width: 1200px; margin: 0 auto; padding: 0 28px; }
.catalogue-intro { padding: 138px 0 30px; background: linear-gradient(115deg, #f7f1f8, #f7f6f1 65%, #eef7f5); border-bottom: 1px solid #e9e4e8; }
.eyebrow { font-size: 12px; letter-spacing: .08em; font-weight: 600; color: #8d3b77; margin-bottom: 12px; }
.intro-layout { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; }
h1 { font-size: clamp(32px, 4.5vw, 50px); font-weight: 700; letter-spacing: -.02em; line-height: 1.12; color: #203548; }
h1 span { color: #985580; }
.intro-copy { margin: 18px 0 0; font-size: 16px; line-height: 1.7; max-width: 610px; color: #5d6671; }
.catalogue-jump { padding: 14px 20px; background: #203e4a; color: white; border-radius: 10px; font-size: 14px; font-weight: 700; white-space: nowrap; display: flex; gap: 24px; align-items: center; }
.catalogue-jump:hover { background: #305765; }
.area-shortcuts { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 26px; }
.area-shortcuts a { padding: 8px 13px; font-size: 12px; font-weight: 600; color: #445564; background: #ffffffb5; border: 1px solid #dfe4e3; border-radius: 7px; }
.area-shortcuts span { margin-left: 8px; color: #9e6089; }
.area-shortcuts a:hover { border-color: #9e6089; }
.spotlight { padding: 32px 0 0; }
.section-heading { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 20px; }
.section-heading .eyebrow { margin-bottom: 6px; }
h2 { color: #203548; font-size: clamp(23px, 3vw, 30px); line-height: 1.25; font-weight: 700; letter-spacing: normal; }
.text-link { color: #7e3c6e; font-size: 13px; font-weight: 700; white-space: nowrap; }
.spotlight-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.spotlight-card { display: grid; grid-template-columns: 36% minmax(0, 1fr); border-radius: 14px; overflow: hidden; background: #233c4b; color: white; min-height: 210px; transition: box-shadow .2s; }
.spotlight-card:nth-child(2) { background: #f0e7f0; color: #392e48; }
.spotlight-card img { width: 100%; height: 100%; object-fit: cover; min-height: 210px; }
.spotlight-content { padding: 22px; display: flex; flex-direction: column; align-items: flex-start; min-width: 0; }
.spotlight-badge { font-size: 9px; font-weight: 800; letter-spacing: .1em; border: 1px solid currentColor; padding: 3px 7px; border-radius: 4px; margin-bottom: 10px; }
.spotlight-content h3 { font-size: 20px; font-weight: 700; line-height: 1.25; overflow-wrap: anywhere; }
.spotlight-duration { font-size: 12px; margin-top: 9px; opacity: .85; }
.spotlight-cta { display: flex; align-items: center; gap: 16px; margin-top: auto; padding-top: 16px; font-size: 12px; font-weight: 700; }
.spotlight-card:hover { box-shadow: 0 8px 20px #20354822; }
.catalogue-results { padding-top: 44px; scroll-margin-top: 110px; }
.catalogue-controls { background: white; border: 1px solid #e3e6e5; border-radius: 13px; padding: 20px; }
.control-row { display: flex; gap: 20px; }
.search-field { flex: 1; min-width: 0; }
.catalogue-controls label { display: block; margin-bottom: 7px; color: #485762; font-size: 12px; font-weight: 700; }
.search-input { display: flex; align-items: center; border: 1px solid #cbd5d7; border-radius: 8px; padding-left: 13px; color: #697a83; }
.search-input:focus-within { outline: 2px solid #9d578e; outline-offset: 2px; }
.search-input input { border: 0; background: transparent; box-shadow: none; padding: 12px; width: 100%; min-width: 0; font-size: 14px; color: #203548; border-radius: 8px; }
.search-input input:focus { outline: 0; box-shadow: none; }
.sort-field select { min-height: 46px; border: 1px solid #cbd5d7; border-radius: 8px; font-size: 13px; color: #334858; padding: 10px 36px 10px 12px; }
.category-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 17px; }
.category-filters button { padding: 8px 11px; border-radius: 7px; background: #f5f6f5; border: 1px solid #e4e8e6; font-size: 13px; color: #4b5c66; min-height: 40px; }
.category-filters span { margin-left: 6px; opacity: .75; font-size: 10px; }
.category-filters button[aria-pressed="true"] { background: #294b56; color: white; border-color: #294b56; }
.results-summary { display: flex; justify-content: space-between; gap: 20px; font-size: 12px; color: #66747c; margin: 20px 0 16px; }
.results-summary button, .catalogue-notice button { color: #813a71; text-decoration: underline; font-weight: 600; }
.catalogue-notice { background: #fff2df; padding: 14px; border-radius: 8px; margin-bottom: 20px; font-size: 14px; }
.course-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.course-card { min-width: 0; background: white; border: 1px solid #e1e6e5; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; transition: border-color .2s, box-shadow .2s; }
.course-card:hover { border-color: #b087a7; box-shadow: 0 8px 22px #25374612; }
.course-image { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #edf2f1; }
.course-image img { width: 100%; height: 100%; object-fit: cover; }
.image-placeholder { height: 100%; display: grid; place-items: center; font-size: 60px; color: #718c8b; }
.course-badge { position: absolute; top: 13px; left: 13px; padding: 5px 9px; border-radius: 5px; background: #fffc; color: #473449; backdrop-filter: blur(8px); font-size: 10px; letter-spacing: .04em; font-weight: 800; }
.course-content { padding: 22px; display: flex; flex-direction: column; flex: 1; }
.course-area { color: #8a4d79; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 8px; }
.course-content h3 { font-size: 19px; line-height: 1.4; font-weight: 700; color: #233b4b; overflow-wrap: anywhere; }
.course-description { font-size: 14px; line-height: 1.7; color: #62717c; margin: 12px 0 16px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.course-meta { display: flex; flex-wrap: wrap; gap: 6px 12px; margin-top: auto; margin-bottom: 18px; font-size: 12px; color: #526670; }
.course-meta span + span { border-left: 1px solid #d7dfdf; padding-left: 12px; }
.course-footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #e9edec; padding-top: 15px; font-size: 13px; color: #284e59; font-weight: 600; }
.course-footer > span:last-child { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #edf4f1; font-size: 18px; }
.course-card:hover .course-footer > span:last-child { background: #294b56; color: white; }
.empty-results { text-align: center; padding: 54px 20px; background: white; border: 1px dashed #cdd6d2; border-radius: 12px; }
.empty-results h3 { font-weight: 700; font-size: 22px; }
.empty-results p { margin: 12px 0 22px; color: #62717c; }
.empty-results button { padding: 12px 18px; background: #294b56; color: white; border-radius: 8px; }
.guidance { margin: 48px 0 60px; padding: 32px; border-radius: 16px; background: #eef3ef; display: flex; align-items: center; justify-content: space-between; gap: 25px; }
.guidance .eyebrow { color: #58756b; }
.guidance h2 { font-size: 25px; }
.guidance p:last-child { font-size: 14px; color: #60716b; margin-top: 10px; max-width: 550px; }
.guidance > a { padding: 14px 20px; border-radius: 8px; background: #294b56; color: white; white-space: nowrap; font-size: 13px; font-weight: 700; }
.guidance > a span { margin-left: 16px; }
a:focus-visible, button:focus-visible, select:focus-visible { outline: 3px solid #a14b8c; outline-offset: 4px; }
@media (max-width: 1023px) {
  .course-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .intro-layout { display: block; }
  .catalogue-jump { display: inline-flex; margin-top: 20px; }
  .spotlight-content { padding: 17px; }
  .spotlight-content h3 { font-size: 17px; }
  .spotlight-card { grid-template-columns: 30% minmax(0, 1fr); }
}
@media (max-width: 639px) {
  .catalogue-shell { padding: 0 20px; }
  .catalogue-intro { padding: 112px 0 24px; }
  .intro-copy { font-size: 14px; margin-top: 14px; }
  .area-shortcuts { margin-top: 20px; gap: 7px; }
  .area-shortcuts a { font-size: 11px; padding: 7px 10px; }
  .spotlight { padding-top: 26px; }
  .section-heading { display: block; }
  .section-heading .text-link { display: inline-block; margin-top: 12px; }
  .spotlight-grid { grid-template-columns: 1fr; gap: 12px; }
  .spotlight-card { grid-template-columns: 30% minmax(0, 1fr); min-height: 166px; }
  .spotlight-card img { min-height: 166px; }
  .spotlight-content { padding: 16px; }
  .spotlight-content h3 { font-size: 17px; }
  .spotlight-badge { margin-bottom: 7px; }
  .spotlight-cta { padding-top: 10px; font-size: 11px; }
  .catalogue-results { padding-top: 32px; }
  .catalogue-controls { padding: 16px; }
  .control-row { flex-direction: column; gap: 14px; }
  .sort-field select { width: 100%; }
  .category-filters { gap: 7px; }
  .category-filters button { font-size: 12px; padding: 7px 9px; }
  .course-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .course-image { aspect-ratio: 4 / 3; }
  .course-content { padding: 20px; }
  .guidance { padding: 24px; display: block; margin: 32px 0 40px; }
  .guidance > a { display: inline-flex; margin-top: 20px; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; scroll-behavior: auto !important; } }
</style>
