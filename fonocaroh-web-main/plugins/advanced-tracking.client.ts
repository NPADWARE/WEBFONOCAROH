export default defineNuxtPlugin(() => {
  if (process.client) {
    // Tracking de comportamiento de usuario
    const trackUserBehavior = () => {
      // Scroll depth tracking
      let maxScroll = 0
      const trackScrollDepth = () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100)
        if (scrollPercent > maxScroll && scrollPercent % 25 === 0) {
          maxScroll = scrollPercent
          gtag('event', 'scroll', {
            event_category: 'engagement',
            event_label: 'scroll_depth',
            value: scrollPercent
          })
        }
      }

      // Time on page tracking
      let timeOnPage = 0
      const trackTimeOnPage = () => {
        timeOnPage += 15
        if (timeOnPage % 60 === 0) { // Cada minuto
          gtag('event', 'time_on_page', {
            event_category: 'engagement',
            event_label: 'minutes',
            value: timeOnPage / 60
          })
        }
      }

      // Click tracking en elementos importantes
      const trackImportantClicks = () => {
        // CTAs principales
        document.querySelectorAll('[data-track="cta"]').forEach(el => {
          el.addEventListener('click', (e) => {
            const ctaName = e.target.textContent || 'Unknown CTA'
            gtag('event', 'cta_click', {
              event_category: 'conversion',
              event_label: ctaName,
              page_location: window.location.href
            })
          })
        })

        // Enlaces a cursos
        document.querySelectorAll('a[href*="/courses/"]').forEach(el => {
          el.addEventListener('click', (e) => {
            const courseName = e.target.textContent || 'Unknown Course'
            gtag('event', 'course_interest', {
              event_category: 'engagement',
              event_label: courseName,
              page_location: window.location.href
            })
          })
        })

        // Enlaces externos
        document.querySelectorAll('a[href^="http"]:not([href*="fonocaroh.com"])').forEach(el => {
          el.addEventListener('click', (e) => {
            gtag('event', 'external_link', {
              event_category: 'engagement',
              event_label: e.target.href
            })
          })
        })
      }

      // Formularios
      const trackFormInteractions = () => {
        document.querySelectorAll('form').forEach(form => {
          // Form start
          form.addEventListener('focusin', (e) => {
            gtag('event', 'form_start', {
              event_category: 'lead_generation',
              event_label: form.id || 'unknown_form'
            })
          }, { once: true })

          // Form submission
          form.addEventListener('submit', (e) => {
            gtag('event', 'form_submit', {
              event_category: 'conversion',
              event_label: form.id || 'unknown_form'
            })
          })
        })
      }

      // Inicializar tracking
      window.addEventListener('scroll', trackScrollDepth)
      setInterval(trackTimeOnPage, 15000) // Cada 15 segundos
      trackImportantClicks()
      trackFormInteractions()
    }

    // Heatmap y session recording (Hotjar-style)
    const trackMouseMovement = () => {
      let mouseData = []
      let isRecording = Math.random() < 0.1 // 10% de sesiones

      if (isRecording) {
        document.addEventListener('mousemove', (e) => {
          if (mouseData.length < 1000) { // Limitar datos
            mouseData.push({
              x: e.clientX,
              y: e.clientY,
              t: Date.now()
            })
          }
        })

        // Enviar datos cada 30 segundos
        setInterval(() => {
          if (mouseData.length > 0) {
            // Aquí enviarías los datos a tu servidor
            console.log('Mouse tracking data:', mouseData.length, 'points')
            mouseData = []
          }
        }, 30000)
      }
    }

    // Competitor tracking (cuando visitan después de competencia)
    const trackCompetitorReferrals = () => {
      const referrer = document.referrer
      const competitorDomains = [
        'fonoaudiologia.uc.cl',
        'neuromav.cl',
        'salvaunavida.cl',
        'medichi.uchile.cl',
        'udd.cl'
      ]

      const fromCompetitor = competitorDomains.some(domain => referrer.includes(domain))

      if (fromCompetitor) {
        gtag('event', 'competitor_referral', {
          event_category: 'acquisition',
          event_label: referrer,
          page_location: window.location.href
        })

        // Mostrar mensaje especial para visitantes de competencia
        setTimeout(() => {
          const banner = document.createElement('div')
          banner.innerHTML = `
            <div class="fixed top-0 left-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-black p-3 text-center z-50 font-bold">
              🔥 ¿Vienes comparando opciones? Aquí tienes 25% OFF exclusivo por 24h
              <button onclick="this.parentElement.parentElement.remove()" class="ml-4 bg-black text-white px-2 py-1 rounded">×</button>
            </div>
          `
          document.body.appendChild(banner)
        }, 3000)
      }
    }

    // Tracking de keywords de entrada
    const trackEntryKeywords = () => {
      const urlParams = new URLSearchParams(window.location.search)
      const utmSource = urlParams.get('utm_source')
      const utmMedium = urlParams.get('utm_medium')
      const utmCampaign = urlParams.get('utm_campaign')

      if (utmSource || utmMedium) {
        gtag('event', 'campaign_entry', {
          event_category: 'acquisition',
          utm_source: utmSource,
          utm_medium: utmMedium,
          utm_campaign: utmCampaign
        })
      }
    }

    // Conversion tracking avanzado
    const trackConversions = () => {
      // Micro-conversions
      const trackMicroConversion = (action, value = 1) => {
        gtag('event', 'micro_conversion', {
          event_category: 'conversion',
          event_label: action,
          value: value
        })
      }

      // Páginas de alta intención
      const highIntentPages = ['/contact', '/checkout', '/courses/']
      const isHighIntent = highIntentPages.some(page => window.location.pathname.includes(page))

      if (isHighIntent) {
        trackMicroConversion('high_intent_page_view', 3)
      }

      // Video engagement
      document.querySelectorAll('video').forEach(video => {
        let played = false
        video.addEventListener('play', () => {
          if (!played) {
            trackMicroConversion('video_start', 2)
            played = true
          }
        })

        video.addEventListener('ended', () => {
          trackMicroConversion('video_complete', 5)
        })
      })

      // PDF downloads
      document.querySelectorAll('a[href$=".pdf"]').forEach(link => {
        link.addEventListener('click', () => {
          trackMicroConversion('pdf_download', 4)
        })
      })
    }

    // SEO Performance monitoring
    const monitorSEOMetrics = () => {
      // Core Web Vitals
      const observeWebVitals = () => {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
              gtag('event', 'web_vitals', {
                event_category: 'performance',
                event_label: 'LCP',
                value: Math.round(entry.startTime)
              })
            }
          }
        })

        try {
          observer.observe({ entryTypes: ['largest-contentful-paint'] })
        } catch (e) {
          console.log('Web Vitals not supported')
        }
      }

      // Page load speed
      window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart
        gtag('event', 'page_load_time', {
          event_category: 'performance',
          value: Math.round(loadTime / 1000) // En segundos
        })
      })

      observeWebVitals()
    }

    // Inicializar todos los trackings
    setTimeout(() => {
      trackUserBehavior()
      trackMouseMovement()
      trackCompetitorReferrals()
      trackEntryKeywords()
      trackConversions()
      monitorSEOMetrics()
    }, 1000)

    // Exit intent tracking
    let exitIntentShown = false
    document.addEventListener('mouseleave', (e) => {
      if (e.clientY <= 0 && !exitIntentShown) {
        exitIntentShown = true
        gtag('event', 'exit_intent', {
          event_category: 'engagement',
          page_location: window.location.href
        })

        // Mostrar exit intent popup si es página de curso
        if (window.location.pathname.includes('/courses/') ||
            window.location.pathname.includes('/especializacion-') ||
            window.location.pathname.includes('/curso-')) {
          // Aquí podrías mostrar un popup de descuento
          console.log('Exit intent detected on high-value page')
        }
      }
    })
  }
})