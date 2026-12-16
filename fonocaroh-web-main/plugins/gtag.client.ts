export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const gtagId = config.public.gtag.id

  if (gtagId && gtagId !== 'G-XXXXXXXXXX') {
    // Load Google Analytics 4
    useHead({
      script: [
        {
          src: `https://www.googletagmanager.com/gtag/js?id=${gtagId}`,
          async: true
        },
        {
          innerHTML: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gtagId}', {
              page_title: document.title,
              page_location: window.location.href
            });
          `
        }
      ]
    })

    // Track route changes
    const router = useRouter()
    router.afterEach((to) => {
      if (window.gtag) {
        window.gtag('config', gtagId, {
          page_path: to.fullPath,
          page_title: document.title
        })
      }
    })
  }
})

declare global {
  interface Window {
    gtag: (...args: any[]) => void
    dataLayer: any[]
  }
}