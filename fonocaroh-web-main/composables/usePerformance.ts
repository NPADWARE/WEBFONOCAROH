export const usePerformance = () => {
  // Lazy load images
  const observeImages = () => {
    if (process.client) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement
            if (img.dataset.src) {
              img.src = img.dataset.src
              img.removeAttribute('data-src')
              imageObserver.unobserve(img)
            }
          }
        })
      })

      document.querySelectorAll('img[data-src]').forEach((img) => {
        imageObserver.observe(img)
      })
    }
  }

  // Preload critical resources
  const preloadCriticalResources = () => {
    if (process.client) {
      // Preload hero background images
      const criticalImages = [
        '/img/hero-bg.webp',
        '/img/carolina-profile.webp'
      ]

      criticalImages.forEach((src) => {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'image'
        link.href = src
        document.head.appendChild(link)
      })
    }
  }

  // Optimize third-party scripts
  const loadThirdPartyScripts = () => {
    if (process.client) {
      // Defer non-critical scripts
      const scripts = document.querySelectorAll('script[data-defer]')
      scripts.forEach((script) => {
        const newScript = document.createElement('script')
        newScript.src = script.getAttribute('data-defer') || ''
        newScript.async = true
        document.body.appendChild(newScript)
      })
    }
  }

  return {
    observeImages,
    preloadCriticalResources,
    loadThirdPartyScripts
  }
}