export const useLinkBuilding = () => {
  // Enlaces internos estratégicos
  const getRelatedCourses = (currentCourse: string) => {
    const courseRelations = {
      'especializacion-en-fotobiomodulacion': [
        { title: 'Rehabilitación de Disfagia', url: '/courses/rehabilitacion-disfagia', reason: 'Complementa tu formación con técnicas de rehabilitación' },
        { title: 'Curso Avanzado en ELA', url: '/courses/curso-avanzado-ela', reason: 'Aplica fotobiomodulación en casos de ELA' },
        { title: 'Evaluación de la Deglución', url: '/courses/curso-en-evaluacion-de-la-deglucion', reason: 'Combina evaluación con tratamientos avanzados' }
      ],
      'rehabilitacion-disfagia': [
        { title: 'Especialización en Fotobiomodulación', url: '/courses/especializacion-en-fotobiomodulacion', reason: 'Potencia la rehabilitación con láser terapéutico' },
        { title: 'Nutrición Alternativa en Disfagia', url: '/courses/disfagia-nutricion-alternativa', reason: 'Manejo integral del paciente con disfagia' },
        { title: 'E-Book Deglución y Disfagia', url: '/courses/ebook-deglucion-disfagia', reason: 'Guía de referencia para tu práctica diaria' }
      ],
      'curso-avanzado-ela': [
        { title: 'Rehabilitación de Disfagia', url: '/courses/rehabilitacion-disfagia', reason: 'Manejo específico de disfagia en ELA' },
        { title: 'Fotobiomodulación Transcraneal', url: '/courses/curso-fotobiomodulacion-transcraneal', reason: 'Neuroplasticidad aplicada a ELA' },
        { title: 'Pasantía Fonoaudiología Adulto', url: '/courses/pasantia-fonoaudiologia-adulto', reason: 'Experiencia práctica con pacientes neurológicos' }
      ]
    }

    return courseRelations[currentCourse] || []
  }

  // Links externos estratégicos para SEO
  const getAuthorityLinks = () => {
    return [
      {
        text: 'Asociación de Fonoaudiólogos de Chile',
        url: 'https://asofach.cl',
        rel: 'nofollow',
        title: 'Organización profesional de fonoaudiólogos en Chile'
      },
      {
        text: 'ASHA - American Speech-Language-Hearing Association',
        url: 'https://www.asha.org',
        rel: 'nofollow',
        title: 'Referencias internacionales en fonoaudiología'
      },
      {
        text: 'Cochrane Library - Dysphagia Reviews',
        url: 'https://www.cochranelibrary.com/topic/ENT/dysphagia',
        rel: 'nofollow',
        title: 'Evidencia científica en disfagia'
      }
    ]
  }

  // Anchor text variations para evitar sobre-optimización
  const getAnchorTextVariations = (keyword: string) => {
    const variations = {
      'fonoaudiología': [
        'fonoaudiología especializada',
        'terapia del lenguaje',
        'rehabilitación fonoaudiológica',
        'tratamiento fonoaudiológico',
        'especialización en fonoaudiología'
      ],
      'neurorehabilitación': [
        'neurorehabilitación avanzada',
        'rehabilitación neurológica',
        'terapia neurorehabilitatoria',
        'neurorehabilitación especializada',
        'rehabilitación de pacientes neurológicos'
      ],
      'disfagia': [
        'tratamiento de disfagia',
        'evaluación de disfagia',
        'manejo de disfagia',
        'rehabilitación de la deglución',
        'terapia para disfagia'
      ],
      'fotobiomodulación': [
        'terapia láser de baja potencia',
        'fotobiomodulación terapéutica',
        'láser terapéutico',
        'terapia con luz láser',
        'bioestimulación láser'
      ]
    }

    return variations[keyword] || [keyword]
  }

  // Schema para enlaces internos (breadcrumbs mejorados)
  const generateBreadcrumbSchema = (breadcrumbs: Array<{name: string, url: string}>) => {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": `https://fonocaroh.com${item.url}`
      }))
    }
  }

  // Link juice distribution
  const prioritizeLinks = () => {
    return {
      'high-priority': [
        '/courses',
        '/curso-fonoaudiologia-neurorehabilitacion-chile',
        '/especializacion-disfagia-online',
        '/courses/especializacion-en-fotobiomodulacion',
        '/courses/rehabilitacion-disfagia'
      ],
      'medium-priority': [
        '/about',
        '/contact',
        '/fotobiomodulacion',
        '/deglucion',
        '/courses/curso-avanzado-ela'
      ],
      'low-priority': [
        '/linktree',
        '/admin'
      ]
    }
  }

  // Outreach templates para link building externo
  const getOutreachTemplates = () => {
    return {
      'guest_post': `
        Hola [NOMBRE],

        Soy Carolina Henríquez, fonoaudióloga especialista con +13 años de experiencia en neurorehabilitación.

        He estado siguiendo el excelente contenido de [SITIO WEB] sobre [TEMA RELACIONADO].

        Me gustaría proponer un artículo invitado sobre "Innovaciones en Fotobiomodulación para Disfagia" que podría aportar valor a su audiencia de profesionales de la salud.

        El artículo incluiría:
        - Casos clínicos reales con resultados medibles
        - Protocolos específicos basados en evidencia
        - Comparación con técnicas tradicionales

        ¿Le interesaría esta colaboración?

        Saludos cordiales,
        Carolina Henríquez
        FONOCAROH
      `,
      'resource_link': `
        Estimado/a [NOMBRE],

        Encontré su excelente recurso sobre [TEMA] en [URL].

        Creo que sería valioso para sus lectores incluir información sobre [RECURSO ESPECÍFICO] que hemos desarrollado en FONOCAROH.

        Nuestro [RECURSO] ha ayudado a +1,200 profesionales y está respaldado por evidencia clínica.

        ¿Considerarían incluir este recurso en su página?

        Link: [URL]

        Gracias por su tiempo.
        Carolina Henríquez
      `
    }
  }

  // Sitios objetivo para link building
  const getTargetSites = () => {
    return {
      'chile': [
        'revista.achon.cl',
        'colegiodefonoaudiologos.cl',
        'asofach.cl',
        'minsal.cl',
        'revistamedica.cl'
      ],
      'latinamerica': [
        'fonoaudiologos.org',
        'slpla.org',
        'revista-otorrino.org'
      ],
      'internacional': [
        'speechpathology.com',
        'leader.pubs.asha.org',
        'dysphagia-research.com'
      ]
    }
  }

  // Competitor backlink analysis
  const analyzeCompetitorBacklinks = () => {
    return {
      'opportunities': [
        {
          'domain': 'medlineplus.gov',
          'topic': 'disfagia información pacientes',
          'strategy': 'Crear guía pacientes simple y solicitar inclusión'
        },
        {
          'domain': 'healthline.com',
          'topic': 'swallowing disorders',
          'strategy': 'Proponer actualización con técnicas modernas'
        },
        {
          'domain': 'revista-otorrino.org',
          'topic': 'neurorehabilitación',
          'strategy': 'Artículo científico sobre fotobiomodulación'
        }
      ]
    }
  }

  return {
    getRelatedCourses,
    getAuthorityLinks,
    getAnchorTextVariations,
    generateBreadcrumbSchema,
    prioritizeLinks,
    getOutreachTemplates,
    getTargetSites,
    analyzeCompetitorBacklinks
  }
}

