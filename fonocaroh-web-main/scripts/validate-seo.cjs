/**
 * Script de validación SEO para FONOCAROH
 * Verifica que todas las páginas tengan meta tags y schema markup correctos
 */

const fs = require('fs')
const path = require('path')

// Colores para consola
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
}

// Configuración
const PAGES_DIR = path.join(__dirname, '../app/pages')
const REQUIRED_TAGS = ['useSeoMeta', 'title', 'description']
const SITEMAP_URLS = [
  '/',
  '/about',
  '/contact',
  '/courses',
  '/fotobiomodulacion',
  '/deglucion',
  '/curso-fonoaudiologia-neurorehabilitacion-chile',
  '/especializacion-disfagia-online',
  '/formacion',
  '/courses/especializacion-en-fotobiomodulacion',
  '/courses/fotobiomodulacion-principiantes',
  '/courses/curso-fotobiomodulacion-transcraneal',
  '/courses/rehabilitacion-disfagia',
  '/courses/curso-en-evaluacion-de-la-deglucion',
  '/courses/disfagia-nutricion-alternativa',
  '/courses/curso-avanzado-ela',
  '/courses/ebook-deglucion-disfagia',
  '/courses/pasantia-fonoaudiologia-adulto',
  '/courses/certificacion-via-aerea',
  '/courses/cyberday-allpack',
  '/arma-tu-cajita',
  '/linktree',
  '/terminos-legales',
  '/checkout'
]

// Función para obtener todos los archivos .vue recursivamente
function getAllVueFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir)

  files.forEach(file => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)

    if (stat.isDirectory()) {
      // Excluir carpetas admin y pago
      if (!file.includes('admin') && !file.includes('pago')) {
        getAllVueFiles(filePath, fileList)
      }
    } else if (file.endsWith('.vue')) {
      fileList.push(filePath)
    }
  })

  return fileList
}

// Función para extraer ruta de archivo Vue
function getRouteFromFile(filePath) {
  const relativePath = path.relative(PAGES_DIR, filePath)
  let route = '/' + relativePath
    .replace(/\\/g, '/')
    .replace(/\/index\.vue$/, '')
    .replace(/\.vue$/, '')

  if (route === '/index') route = '/'

  return route
}

// Función para verificar SEO en archivo
function checkSeoInFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8')
  const route = getRouteFromFile(filePath)

  const checks = {
    route,
    file: path.basename(filePath),
    hasUseSeoMeta: content.includes('useSeoMeta'),
    hasTitle: content.includes("title:") || content.includes("'title'"),
    hasDescription: content.includes("description:") || content.includes("'description'"),
    hasKeywords: content.includes("keywords:") || content.includes("'keywords'"),
    hasOgImage: content.includes("ogImage") || content.includes("og:image"),
    hasSchema: content.includes("application/ld+json") || content.includes("@type"),
    hasCanonical: content.includes("canonical"),
    inSitemap: SITEMAP_URLS.includes(route)
  }

  checks.score = Object.values(checks).filter(v => v === true).length - 2 // -2 por route y file
  checks.maxScore = 8

  return checks
}

// Función principal
function validateSeo() {
  console.log(`\n${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.cyan}  🔍 VALIDACIÓN SEO FONOCAROH - ${new Date().toLocaleDateString()}${colors.reset}`)
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}\n`)

  const vueFiles = getAllVueFiles(PAGES_DIR)
  const results = vueFiles.map(checkSeoInFile)

  // Resultados por categoría
  const perfect = results.filter(r => r.score >= 7)
  const good = results.filter(r => r.score >= 5 && r.score < 7)
  const needsWork = results.filter(r => r.score < 5)

  // Mostrar resumen
  console.log(`${colors.blue}📊 RESUMEN GENERAL${colors.reset}`)
  console.log(`${colors.green}✅ Páginas con SEO excelente (7-8/8): ${perfect.length}${colors.reset}`)
  console.log(`${colors.yellow}⚠️  Páginas con SEO bueno (5-6/8): ${good.length}${colors.reset}`)
  console.log(`${colors.red}❌ Páginas que necesitan trabajo (<5/8): ${needsWork.length}${colors.reset}`)
  console.log(`\n📄 Total páginas analizadas: ${results.length}\n`)

  // Páginas que necesitan trabajo
  if (needsWork.length > 0) {
    console.log(`${colors.red}═══════════════════════════════════════════════════════${colors.reset}`)
    console.log(`${colors.red}❌ PÁGINAS QUE NECESITAN MEJORAS${colors.reset}`)
    console.log(`${colors.red}═══════════════════════════════════════════════════════${colors.reset}\n`)

    needsWork.forEach(page => {
      console.log(`${colors.yellow}📄 ${page.route}${colors.reset} (${page.score}/8)`)
      console.log(`   Archivo: ${page.file}`)

      const missing = []
      if (!page.hasUseSeoMeta) missing.push('useSeoMeta()')
      if (!page.hasTitle) missing.push('title')
      if (!page.hasDescription) missing.push('description')
      if (!page.hasKeywords) missing.push('keywords')
      if (!page.hasOgImage) missing.push('ogImage')
      if (!page.hasSchema) missing.push('schema markup')
      if (!page.hasCanonical) missing.push('canonical URL')
      if (!page.inSitemap) missing.push('⚠️ NO EN SITEMAP')

      console.log(`   ${colors.red}Falta: ${missing.join(', ')}${colors.reset}\n`)
    })
  }

  // Páginas excelentes
  if (perfect.length > 0) {
    console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}`)
    console.log(`${colors.green}✅ PÁGINAS CON SEO EXCELENTE${colors.reset}`)
    console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}\n`)

    perfect.forEach(page => {
      console.log(`${colors.green}✅ ${page.route}${colors.reset} (${page.score}/8)`)
    })
    console.log()
  }

  // Verificar sitemap
  console.log(`${colors.blue}═══════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.blue}🗺️  VERIFICACIÓN SITEMAP${colors.reset}`)
  console.log(`${colors.blue}═══════════════════════════════════════════════════════${colors.reset}\n`)

  const notInSitemap = results.filter(r => !r.inSitemap && !r.route.includes('admin') && !r.route.includes('pago'))

  if (notInSitemap.length > 0) {
    console.log(`${colors.yellow}⚠️  Páginas NO incluidas en sitemap:${colors.reset}`)
    notInSitemap.forEach(page => {
      console.log(`   - ${page.route}`)
    })
  } else {
    console.log(`${colors.green}✅ Todas las páginas públicas están en el sitemap${colors.reset}`)
  }

  // Estadísticas finales
  console.log(`\n${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.cyan}📈 ESTADÍSTICAS${colors.reset}`)
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}\n`)

  const avgScore = (results.reduce((sum, r) => sum + r.score, 0) / results.length).toFixed(1)
  const percentComplete = ((perfect.length / results.length) * 100).toFixed(1)

  console.log(`Puntuación promedio: ${avgScore}/8`)
  console.log(`Porcentaje SEO excelente: ${percentComplete}%`)
  console.log(`URLs en sitemap: ${SITEMAP_URLS.length}`)
  console.log()

  // Recomendaciones
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.cyan}💡 RECOMENDACIONES${colors.reset}`)
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}\n`)

  if (needsWork.length > 0) {
    console.log(`1. ${colors.yellow}Agregar meta tags a ${needsWork.length} páginas${colors.reset}`)
  }
  if (notInSitemap.length > 0) {
    console.log(`2. ${colors.yellow}Considerar agregar ${notInSitemap.length} páginas al sitemap${colors.reset}`)
  }
  if (avgScore < 6) {
    console.log(`3. ${colors.red}Mejorar SEO general (promedio: ${avgScore}/8)${colors.reset}`)
  } else {
    console.log(`${colors.green}✅ El SEO del sitio está bien optimizado (promedio: ${avgScore}/8)${colors.reset}`)
  }

  console.log(`\n${colors.cyan}═══════════════════════════════════════════════════════${colors.reset}\n`)

  // Retornar código de salida
  return needsWork.length > 0 ? 1 : 0
}

// Ejecutar validación
try {
  const exitCode = validateSeo()
  process.exit(exitCode)
} catch (error) {
  console.error(`${colors.red}Error al validar SEO:${colors.reset}`, error)
  process.exit(1)
}
