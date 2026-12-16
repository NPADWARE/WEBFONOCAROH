import { createRequire } from 'node:module'

// firebase-admin y mercadopago se cargan via createRequire() dinamico en
// server/utils/ (para evitar problemas de interop ESM/CJS), lo que impide
// que Nitro los detecte por analisis estatico e incluya en el bundle final.
// Resolvemos las rutas absolutas reales aqui mismo (en un contexto Node
// normal, en la misma maquina que hace el build) en vez de confiar en que
// el paso de trace de Nitro resuelva el nombre del paquete correctamente
// en cualquier entorno de build.
function resolveTraceInclude(): string[] {
  try {
    const req = createRequire(import.meta.url)
    return [
      req.resolve('firebase-admin/app'),
      req.resolve('firebase-admin/firestore'),
      req.resolve('firebase-admin/storage'),
      req.resolve('mercadopago')
    ]
  } catch (err) {
    console.warn('No se pudieron resolver las rutas de firebase-admin/mercadopago para el trace de Nitro:', err)
    return []
  }
}

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ['assets/css/main.css'],

  // Tailwind CSS Module
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/sitemap',
    '@nuxt/image'
  ],
  
  // SEO Configuration
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'FONOCAROH - Formación de Excelencia en Neurorehabilitación',
      meta: [
        { name: 'description', content: 'FONOCAROH ofrece formación de excelencia en neurorehabilitación y fonoaudiología. Cursos especializados en fotobiomodulación, disfagia, ELA y más. 11+ años de experiencia.' },
        { name: 'keywords', content: 'fonoaudiología, neurorehabilitación, fotobiomodulación, disfagia, ELA, cursos online, formación profesional, Carolina Henríquez' },
        { name: 'author', content: 'FONOCAROH - Carolina Henríquez' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'FONOCAROH' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@fonocaroh' },
        { name: 'theme-color', content: '#ec4899' },
        { name: 'google-site-verification', content: 'YOUR_VERIFICATION_CODE_HERE' }
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/img/logos/fonocaroh.jpg' },
        { rel: 'apple-touch-icon', href: '/img/logos/fonocaroh.jpg' },
        { rel: 'canonical', href: 'https://fonocaroh.com' }
      ]
    }
  },

  // Site Configuration
  site: {
    url: 'https://fonocaroh.com'
  },

  // Sitemap Configuration - OPTIMIZADO PARA INDEXACIÓN (@nuxtjs/sitemap v7+)
  sitemap: {
    exclude: process.env.LASER_LANDING_PUBLISHED === 'true' ? ['/laser-con-criterio-prueba'] : ['/laserterapia-clinica', '/laser-con-criterio-prueba'],
    urls: [
      // Páginas principales
      { loc: '/', changefreq: 'weekly', priority: 1.0, lastmod: '2026-06-04' },
      { loc: '/about', changefreq: 'monthly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/contact', changefreq: 'monthly', priority: 0.7, lastmod: '2026-05-01' },
      { loc: '/courses', changefreq: 'weekly', priority: 0.9, lastmod: '2026-06-04' },
      { loc: '/blog', changefreq: 'daily', priority: 0.9, lastmod: '2026-06-04' },

      // Servicios clínicos (SEO Local)
      { loc: '/servicios', changefreq: 'weekly', priority: 0.9, lastmod: '2026-05-15' },
      { loc: '/servicios/neurorehabilitacion', changefreq: 'monthly', priority: 0.9, lastmod: '2026-05-15' },
      { loc: '/servicios/disfagia', changefreq: 'monthly', priority: 0.9, lastmod: '2026-05-15' },
      { loc: '/servicios/fotobiomodulacion', changefreq: 'monthly', priority: 0.9, lastmod: '2026-05-15' },
      { loc: '/servicios/evaluacion-neurologica', changefreq: 'monthly', priority: 0.9, lastmod: '2026-05-15' },
      { loc: '/servicios/especialidades', changefreq: 'monthly', priority: 0.9, lastmod: '2026-05-15' },

      // SEO Local - Concepcion
      { loc: '/concepcion', changefreq: 'weekly', priority: 0.9, lastmod: '2026-06-10' },
      { loc: '/concepcion/neurorehabilitacion', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/disfagia', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/fotobiomodulacion', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/evaluacion-deglucion', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/parkinson', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/paralisis-facial', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/fonoaudiologia-oncologica', changefreq: 'monthly', priority: 0.9 },
      { loc: '/concepcion/tinnitus', changefreq: 'monthly', priority: 0.9 },

      // Landing pages SEO
      { loc: '/fotobiomodulacion', changefreq: 'weekly', priority: 0.9, lastmod: '2026-05-01' },
      { loc: '/deglucion', changefreq: 'weekly', priority: 0.9, lastmod: '2026-05-01' },
      { loc: '/ruta-rehabilitacion-deglucion', changefreq: 'weekly', priority: 0.9, lastmod: '2026-06-01' },
      { loc: '/curso-fonoaudiologia-neurorehabilitacion-chile', changefreq: 'weekly', priority: 0.9, lastmod: '2026-05-01' },
      { loc: '/especializacion-disfagia-online', changefreq: 'weekly', priority: 0.9, lastmod: '2026-05-01' },
      { loc: '/formacion', changefreq: 'weekly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/aplicacion-fotobiomodulacion-fonoaudiologia', changefreq: 'monthly', priority: 0.8, lastmod: '2026-06-01' },

      // Páginas nuevas
      { loc: '/internacional', changefreq: 'monthly', priority: 0.8, lastmod: '2026-06-01' },
      { loc: '/apps', changefreq: 'monthly', priority: 0.7, lastmod: '2026-06-01' },
      { loc: '/newsletter', changefreq: 'monthly', priority: 0.6, lastmod: '2026-06-01' },

      // Cursos individuales
      { loc: '/courses/rehabilitacion-deglucion-iii', changefreq: 'weekly', priority: 0.9, lastmod: '2026-06-04' },
      { loc: '/courses/especializacion-en-fotobiomodulacion', changefreq: 'monthly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/courses/fotobiomodulacion-principiantes', changefreq: 'monthly', priority: 0.7, lastmod: '2026-05-01' },
      { loc: '/courses/curso-fotobiomodulacion-transcraneal', changefreq: 'monthly', priority: 0.7, lastmod: '2026-05-01' },
      { loc: '/courses/rehabilitacion-disfagia', changefreq: 'monthly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/courses/curso-en-evaluacion-de-la-deglucion', changefreq: 'monthly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/courses/disfagia-nutricion-alternativa', changefreq: 'monthly', priority: 0.7, lastmod: '2026-05-01' },
      { loc: '/courses/curso-avanzado-ela', changefreq: 'monthly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/courses/ebook-deglucion-disfagia', changefreq: 'monthly', priority: 0.6, lastmod: '2026-05-01' },
      { loc: '/courses/pasantia-fonoaudiologia-adulto', changefreq: 'monthly', priority: 0.7, lastmod: '2026-05-01' },
      { loc: '/courses/certificacion-via-aerea', changefreq: 'monthly', priority: 0.8, lastmod: '2026-05-01' },
      { loc: '/courses/laser-terapia-fonoaudiologia', changefreq: 'monthly', priority: 0.8, lastmod: '2026-06-01' },
      { loc: '/courses/libera-tu-tiempo-con-ia', changefreq: 'monthly', priority: 0.8, lastmod: '2026-06-01' },
      { loc: '/courses/rehabilitacion-paralisis-facial', changefreq: 'monthly', priority: 0.8, lastmod: '2026-06-01' },
      { loc: '/courses/cyberday-allpack', changefreq: 'weekly', priority: 0.9, lastmod: '2026-05-01' },

      // Páginas de utilidad
      { loc: '/productos', changefreq: 'weekly', priority: 0.8, lastmod: '2026-06-24' },
      { loc: '/linktree', changefreq: 'monthly', priority: 0.5, lastmod: '2026-06-04' },
      { loc: '/terminos-legales', changefreq: 'yearly', priority: 0.3, lastmod: '2026-01-01' },

      // Páginas de proceso
      { loc: '/checkout', changefreq: 'monthly', priority: 0.4, lastmod: '2026-04-01' },
    ]
  },


  runtimeConfig: {
    // Variables privadas (solo servidor)
    mpAccessToken: process.env.NUXT_MP_ACCESS_TOKEN,
    mpWebhookSecret: process.env.NUXT_MP_WEBHOOK_SECRET || '',
    webpayCommerceCode: process.env.NUXT_WEBPAY_COMMERCE_CODE,
    webpayApiKey: process.env.NUXT_WEBPAY_API_KEY,
    webpayEnvironment: process.env.NUXT_WEBPAY_ENVIRONMENT,
    // Firebase Admin (server-side only)
    firebaseServiceAccount: process.env.NUXT_FIREBASE_SERVICE_ACCOUNT || '',
    // Resend (email)
    resendApiKey: process.env.NUXT_RESEND_API_KEY || '',
    resendAudienceId: process.env.NUXT_RESEND_AUDIENCE_ID || '',
    
    public: {
      // Variables públicas (cliente + servidor)
      // Landing «Láser con criterio»: queda noindex hasta definir LASER_LANDING_PUBLISHED=true
      laserLandingPublished: process.env.LASER_LANDING_PUBLISHED === 'true',
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL || 'http://localhost:3000',
      gtag: {
        id: process.env.NUXT_PUBLIC_GTAG_ID || 'G-XXXXXXXXXX'
      },
      // Clave pública para Mercado Pago
      mpPublicKey: process.env.NUXT_PUBLIC_MP_PUBLIC_KEY,
      // Habilitar Webpay (set to 'true' when Transbank production credentials are ready)
      webpayEnabled: process.env.NUXT_PUBLIC_WEBPAY_ENABLED || '',
      // Firebase Configuration
      firebase: {
        apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
        authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
        projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
        storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
        messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
        appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || ''
      }
    }
  },

  // Performance optimizations
  experimental: {
    payloadExtraction: false
  },

  // Externalize heavy dependencies from Vite SSR to avoid slow transforms and Windows path issues
  vite: {
    ssr: {
      external: [
        'firebase/app', 'firebase/firestore', 'firebase/storage', 'firebase/auth',
        'firebase-admin',
        'googleapis',
        'mercadopago',
        'transbank-sdk',
        'mysql2',
        'bcrypt',
        'resend',
        'jsonwebtoken'
      ]
    },
    build: {
      // Reduce RAM usage during build by limiting parallel processing
      rollupOptions: {
        maxParallelFileOps: 5
      },
      // Disable source maps in production to save memory
      sourcemap: false,
      // Chunk size warning limit
      chunkSizeWarningLimit: 1000
    }
  },

  // Image optimization (@nuxt/image)
  image: {
    format: ['webp', 'png', 'jpg'],
    quality: 80,
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280
    }
  },

   nitro: {
    preset: 'node-server',
    minify: false,
    sourceMap: false,
    // Externalize heavy dependencies to reduce bundle size and avoid OOM
    externals: {
      inline: [],
      external: ['mercadopago', 'transbank-sdk', 'firebase-admin', 'googleapis', 'resend', 'jsonwebtoken', 'mysql2', 'bcrypt'],
      traceInclude: resolveTraceInclude()
    },
    prerender: {
      failOnError: false,
      crawlLinks: false,
      concurrency: 2,
      ignore: ['/pago/', '/checkout', '/admin/', '/productos/', '/api/', '/auth/', '/cuenta/'],
    },
    publicAssets: [
      {
        baseURL: '/',
        dir: 'public',
        maxAge: 60 * 60 * 24 * 365 // 1 year
      }
    ]
  },
  routeRules: {
    // Landing en staging: fuera de indexación hasta aprobación
    ...(process.env.LASER_LANDING_PUBLISHED === 'true' ? {} : { '/laserterapia-clinica': { headers: { 'x-robots-tag': 'noindex, nofollow' } } }),
    '/laser-con-criterio-prueba': { headers: { 'x-robots-tag': 'noindex, nofollow' } },
    // Dirección anterior de la landing (se compartió para revisión)
    '/laser-con-criterio': { redirect: '/laserterapia-clinica' },
    '/formacion': { redirect: '/courses' },
    '/arma-tu-cajita': { redirect: '/productos' },
    // Excluir del prerender páginas que dependen de runtime
    '/productos/**': { prerender: false },
    '/pago/**': { prerender: false },
    '/checkout': { prerender: false },
    '/admin/**': { prerender: false },
    '/auth/**': { prerender: false },
    '/cuenta/**': { prerender: false },
    // Prerender important pages for performance
    '/': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/courses': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/about': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/contact': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    // Servicios clínicos - SEO local
    '/servicios': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/servicios/**': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    // SEO Local - Concepcion
    '/concepcion': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/concepcion/**': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/blog': { ssr: false, headers: { 'cache-control': 'public, max-age=1800, s-maxage=1800' } },
    // SEO landing pages with high priority
    '/fotobiomodulacion': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    '/deglucion': { prerender: true, headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400' } },
    // Course pages with longer cache
    '/courses/**': { headers: { 'cache-control': 'public, max-age=3600, s-maxage=3600' } },
    // Blog pages with cache
    '/blog/**': { ssr: false, headers: { 'cache-control': 'public, max-age=1800, s-maxage=1800' } },
    // Static assets (images can have long cache)
    '/img/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    // JavaScript chunks - shorter cache to prevent 404 errors on deployments
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=86400, s-maxage=86400, immutable' } }
  }
});