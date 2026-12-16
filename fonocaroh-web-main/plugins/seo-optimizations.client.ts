export default defineNuxtPlugin(() => {
  // Lazy load images for better performance
  const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]')
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement
          img.src = img.dataset.src!
          img.classList.remove('lazy')
          observer.unobserve(img)
        }
      })
    })

    images.forEach(img => imageObserver.observe(img))
  }

  // Add structured data for breadcrumbs
  const addBreadcrumbsStructuredData = () => {
    const breadcrumbs = document.querySelectorAll('nav ol li')
    if (breadcrumbs.length > 1) {
      const breadcrumbList = Array.from(breadcrumbs).map((item, index) => {
        const link = item.querySelector('a')
        return {
          "@type": "ListItem",
          "position": index + 1,
          "name": item.textContent?.trim(),
          "item": link ? link.href : window.location.href
        }
      })

      const structuredData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbList
      }

      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(structuredData)
      document.head.appendChild(script)
    }
  }

  // Optimize external links for SEO
  const optimizeExternalLinks = () => {
    const externalLinks = document.querySelectorAll('a[href^="http"]:not([href*="fonocaroh.com"])')
    externalLinks.forEach(link => {
      link.setAttribute('rel', 'noopener noreferrer')
      link.setAttribute('target', '_blank')
    })
  }

  // Add loading="lazy" to images not above the fold
  const optimizeImageLoading = () => {
    const images = document.querySelectorAll('img:not([loading])')
    images.forEach((img, index) => {
      // First 2-3 images should load immediately (above fold)
      if (index > 2) {
        img.setAttribute('loading', 'lazy')
      }
    })
  }

  // Run optimizations after DOM is ready
  onMounted(() => {
    nextTick(() => {
      lazyLoadImages()
      addBreadcrumbsStructuredData()
      optimizeExternalLinks()
      optimizeImageLoading()
    })
  })

  // Performance monitoring
  if (process.client) {
    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        // Log Core Web Vitals for monitoring
        if (['LCP', 'FID', 'CLS'].includes(entry.name)) {
          console.log(`${entry.name}:`, entry.value)
        }
      }
    })

    try {
      observer.observe({ entryTypes: ['measure', 'navigation'] })
    } catch (e) {
      // Fallback for browsers that don't support this
    }
  }
})