export const useSeoOptimized = () => {
  const setSeoMeta = (options: {
    title: string
    description: string
    keywords?: string
    ogImage?: string
    canonical?: string
    structuredData?: object
  }) => {
    const { title, description, keywords, ogImage, canonical, structuredData } = options

    // Set basic meta tags
    useSeoMeta({
      title,
      description,
      keywords: keywords || 'fonoaudiología, neurorehabilitación, disfagia, fotobiomodulación, ELA, deglución, FONOCAROH',
      ogTitle: title,
      ogDescription: description,
      ogImage: ogImage || '/img/logos/fonocaroh-og-image.jpg',
      ogUrl: canonical || 'https://fonocaroh.com',
      twitterCard: 'summary_large_image',
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: ogImage || '/img/logos/fonocaroh-twitter-card.jpg'
    })

    // Set canonical URL if provided
    if (canonical) {
      useHead({
        link: [{ rel: 'canonical', href: canonical }]
      })
    }

    // Add structured data if provided
    if (structuredData) {
      useHead({
        script: [{
          type: 'application/ld+json',
          innerHTML: JSON.stringify(structuredData)
        }]
      })
    }
  }

  const setCourseStructuredData = (courseData: {
    name: string
    description: string
    provider: string
    url: string
    price?: string
    currency?: string
    duration?: string
    image?: string
  }) => {
    const structuredData: Record<string, any> = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": courseData.name,
      "description": courseData.description,
      "provider": {
        "@type": "Organization",
        "name": courseData.provider,
        "sameAs": "https://fonocaroh.com"
      },
      "url": courseData.url,
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Online",
        "instructor": {
          "@type": "Person",
          "name": "Carolina Henríquez",
          "jobTitle": "Fonoaudióloga Especialista"
        }
      }
    }

    if (courseData.price) {
      structuredData.hasCourseInstance.offers = {
        "@type": "Offer",
        "price": courseData.price,
        "priceCurrency": courseData.currency || "USD"
      }
    }

    if (courseData.duration) {
      structuredData.hasCourseInstance.duration = courseData.duration
    }

    if (courseData.image) {
      structuredData.image = courseData.image
    }

    useHead({
      script: [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify(structuredData)
      }]
    })
  }

  return {
    setSeoMeta,
    setCourseStructuredData
  }
}
