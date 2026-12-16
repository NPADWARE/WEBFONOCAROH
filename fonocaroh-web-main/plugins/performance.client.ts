export default defineNuxtPlugin(() => {
  if (process.client) {
    const { observeImages, preloadCriticalResources } = usePerformance()

    // Initialize performance optimizations after mount
    nextTick(() => {
      // Preload critical resources immediately
      preloadCriticalResources()
      
      // Set up lazy loading for images
      observeImages()

      // Add resource hints for external domains
      const resourceHints = [
        { rel: 'dns-prefetch', href: '//fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: '//www.googletagmanager.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }
      ]

      resourceHints.forEach(hint => {
        const link = document.createElement('link')
        Object.entries(hint).forEach(([key, value]) => {
          link.setAttribute(key, value)
        })
        document.head.appendChild(link)
      })
    })
  }
})