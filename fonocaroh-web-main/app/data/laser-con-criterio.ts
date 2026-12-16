// Fuente única de datos de la landing "Láser con criterio".
// Todo valor en `null` es un dato PENDIENTE: no se muestra en la versión pública.
// Al completarlo aquí, cambia en portada, resumen, inscripción y barra móvil.

export type CtaState = 'enroll' | 'info' | 'waitlist' | 'none'

export const offer = {
  name: 'Formación en Laserterapia Clínica para Odontología y Fonoaudiología',
  formalName: 'Formación en Laserterapia Clínica para Odontología y Fonoaudiología',
  summaryLine: 'Nivelación online + dos jornadas presenciales en Santiago + práctica con pacientes',

  // --- Datos pendientes de confirmar ---
  year: 2027 as number | null,            // ej. 2027. Sin año confirmado no se muestran las fechas.
  dayLabel: '19 y 20 de febrero',         // se muestra solo si `year` tiene valor
  venue: null as string | null,
  schedule: 'Día 1: 9:00 a 19:00 h · Día 2: 9:00 a 18:00 h' as string | null,
  price: 'Preventa $500.000 CLP hasta el 15 de enero de 2027' as string | null,
  // Etapas siguientes; faltan las fechas límite de cada una.
  priceLater: 'Venta $550.000 CLP · Post venta $600.000 CLP' as string | null,
  priceDatesConfirmed: false,
  seats: 'Cupos limitados.' as string | null,
  requirements: 'Ser estudiante avanzado o profesional.' as string | null,
  certification: 'Certificación por CENAD.' as string | null,
  materialsAccess: 'Libro de fotobiomodulación para tomar apuntes, en PDF dentro de Sinaptya.' as string | null,
  cancellationPolicy: null as string | null,
  practiceConditions: null as string | null, // observación vs. participación, según docentes

  // --- Estado de inscripción ---
  // 'enroll'   -> checkout probado (requiere enrollUrl)
  // 'info'     -> canal verificado para solicitar información (requiere infoUrl)
  // 'waitlist' -> cupos agotados y lista funcionando (requiere waitlistUrl)
  // 'none'     -> sin destino: NO se publican botones de inscripción
  // URL definitiva del curso. Responde 404 mientras esté inactivo: no desplegar antes de activarlo.
  ctaState: 'enroll' as CtaState,
  enrollUrl: 'https://sinaptya.com/curso/formacion-laserterapia-clinica' as string | null,
  infoUrl: null as string | null,
  waitlistUrl: null as string | null,

  // Mapa de decisión clínica: activar solo si los docentes aprueban dos casos ficticios.
  decisionMapEnabled: false,
}

const ctaMap: Record<Exclude<CtaState, 'none'>, { label: string; url: keyof typeof offer }> = {
  enroll: { label: 'Inscribirme', url: 'enrollUrl' },
  info: { label: 'Solicitar información', url: 'infoUrl' },
  waitlist: { label: 'Lista de espera', url: 'waitlistUrl' },
}

/** CTA resuelto: null si falta el destino (no se debe renderizar ningún botón). */
export const resolveCta = (o = offer): { label: string; url: string; state: CtaState } | null => {
  if (o.ctaState === 'none') return null
  const def = ctaMap[o.ctaState]
  const url = o[def.url] as string | null
  return url ? { label: def.label, url, state: o.ctaState } : null
}

export const dateLabel = (o = offer) => (o.year ? `${o.dayLabel} de ${o.year}` : null)

/** Lista de datos pendientes (se muestra solo en desarrollo / staging). */
export const pendingFields = (o = offer): string[] => {
  const p: string[] = []
  if (!o.venue) p.push('Sede (por definir)')
  if (!o.price) p.push('Precio final')
  if (!o.priceDatesConfirmed) p.push('Fechas de venta y post venta')
  if (!o.seats) p.push('Cupos')
  if (!o.requirements) p.push('Requisitos')
  if (!o.materialsAccess) p.push('Acceso a materiales')
  if (!o.cancellationPolicy) p.push('Política de cancelación')
  if (!o.practiceConditions) p.push('Condiciones de la práctica (observación / participación)')
  if (o.enrollUrl === 'https://sinaptya.com/cursos') p.push('URL del curso en Sinaptya (hoy el botón lleva al catálogo /cursos)')
  if (!resolveCta(o)) p.push('Destino de inscripción (checkout o canal de información verificado)')
  p.push('Bios aprobadas de ambos docentes y qué enseña cada uno en el curso (hoy: ficha del Dr. Pallas y página Sobre nosotros de Carolina)')
  p.push('Foto autorizada de un docente explicando frente al equipo, con pie sobre lo que aprende el grupo (hoy: retratos)')
  p.push('Logo original de Laser Movement Group (hoy recortado de la ficha del Dr. Pallas) y confirmar el uso de los logos de auspiciadores')
  return p
}

// Cronograma presencial, según los afiches oficiales.
// PENDIENTE: el afiche usado para el día 2 está fechado «sábado 15 de agosto 2026»; confirmar.
export const agenda: Array<{ day: string; blocks: Array<[string, string]> }> = [
  {
    day: 'Día 1',
    blocks: [
      ['9:00 – 9:15', 'Recepción, bienvenida y entrega de material.'],
      ['9:15 – 11:00', 'Láser: definición, principios, clasificación, mecanismos de acción, interacción con los tejidos y bioseguridad.'],
      ['11:00 – 11:30', 'Coffee y stand de marcas invitadas.'],
      ['11:30 – 13:00', 'Láser de alta potencia: tipos, aplicaciones clínicas e indicaciones por especialidad.'],
      ['13:00 – 14:00', 'Almuerzo.'],
      ['14:00 – 15:30', 'Dosimetría clínica, protocolos sugeridos, formas de irradiar, laserterapia a nivel celular, láser terapéutico y terapia fotodinámica (PDT).'],
      ['15:30 – 16:00', 'Coffee y stand de marcas invitadas.'],
      ['16:00 – 19:00', 'Láser en tejidos blandos (herpes, aftas, postoperatorios, herpes zóster, estomatitis infantil) y óseo, ortodoncia, endodoncia y periodoncia. Láser y estética: fundamentos, práctica y LED. Halitosis, cefalea y láser en anestesia.'],
    ],
  },
  {
    day: 'Día 2',
    blocks: [
      ['9:00 – 9:15', 'Recepción y bienvenida. Fga. Carolina Henríquez.'],
      ['9:15 – 11:00', 'Láser en tejido nervioso (parestesias, neuralgias, hipersensibilidad dentaria). Láser sistémico, ILIB y ELIB: mecanismos de acción, indicaciones, contraindicaciones, protocolos y home láser. Dr. Gabriel Pallas.'],
      ['11:00 – 11:30', 'Coffee y stand de marcas invitadas.'],
      ['11:30 – 13:00', 'Láser en rehabilitación, oncología, cuidados paliativos y patologías neurológicas. Fga. Carolina Henríquez.'],
      ['13:00 – 14:00', 'Almuerzo.'],
      ['14:00 – 15:30', 'Práctico con pacientes. Dr. Gabriel Pallas y Fga. Carolina Henríquez.'],
      ['15:30 – 16:00', 'Coffee y stand de marcas invitadas.'],
      ['16:00 – 18:00', 'Práctico con pacientes. Dr. Gabriel Pallas y Fga. Carolina Henríquez.'],
    ],
  },
]

// Temario: copiado íntegro del anexo. No resumir ni modificar.
export const modules = [
  {
    id: 'm1',
    title: 'Módulo I. Fundamentos de laserterapia',
    intro: null as string | null,
    items: [
      'Definición y principios de la laserterapia.',
      'Fundamentos físicos de la emisión láser.',
      'Clasificación de los equipos.',
      'Mecanismos de acción e interacción con los tejidos.',
      'Bioseguridad y protección láser.',
      'Principios de fotobiomodulación.',
      'Aplicaciones clínicas y criterios de utilización.',
    ],
  },
  {
    id: 'm2',
    title: 'Módulo II. Láser sistémico y terapia láser de alta potencia',
    intro: null,
    items: [
      'Láser sistémico.',
      'ILIB y ELIB.',
      'Mecanismos de acción.',
      'Indicaciones y contraindicaciones.',
      'Protocolos de aplicación.',
      'Home Láser.',
      'Fundamentos de láser de alta potencia.',
      'Tipos de láser y aplicaciones clínicas.',
      'Indicaciones por especialidad.',
      'Tratamiento láser en tejido nervioso: parestesias, neuralgias e hipersensibilidad dentaria.',
    ],
  },
  {
    id: 'm3',
    title: 'Módulo III. Dosimetría y protocolos clínicos',
    intro: null,
    items: [
      'Dosimetría clínica.',
      'Parámetros de irradiación.',
      'Formas de irradiar.',
      'Selección de parámetros según tejido y objetivo terapéutico.',
      'Laserterapia y acción a nivel celular.',
      'Láser terapéutico.',
      'Terapia fotodinámica (PDT).',
      'Protocolos sugeridos y criterios de aplicación.',
    ],
  },
  {
    id: 'm4',
    title: 'Módulo IV. Aplicaciones en Odontología',
    intro: null,
    items: [
      'Tratamiento de herpes.',
      'Tratamiento de aftas.',
      'Aplicaciones en pacientes postoperatorios.',
      'Herpes zóster.',
      'Estomatitis infantil.',
      'Aplicaciones en tejidos orales.',
      'Tratamiento en tejidos óseos.',
      'Ortodoncia.',
      'Endodoncia.',
      'Periodoncia.',
      'Láser en estética.',
      'Fundamentos, práctica y LED.',
      'Tratamiento de halitosis.',
      'Cefalea.',
      'Láser en anestesia.',
    ],
  },
  {
    id: 'm5',
    title: 'Módulo V. Aplicaciones en Fonoaudiología y rehabilitación',
    intro: null,
    items: [
      'Láser en rehabilitación.',
      'Parálisis facial.',
      'Deglución y disfagia.',
      'Función olfatoria y gustativa.',
      'Rendimiento muscular.',
      'Lesiones de lengua.',
      'Manejo de alteraciones funcionales.',
      'Aplicaciones en pacientes neurológicos.',
      'Oncología con enfoque en función deglutoria y calidad de vida.',
      'Integración de la laserterapia en programas paliativos y fin de vida.',
    ],
  },
  {
    id: 'm6',
    title: 'Módulo VI. Aplicaciones en neurología',
    intro: 'Abordaje de distintas condiciones neurológicas mencionadas en el programa:',
    items: [
      'Guillain-Barré.',
      'Miastenia gravis.',
      'Accidente cerebrovascular (ACV).',
      'Enfermedad de Parkinson.',
      'Demencias.',
      'Pacientes responsivos y no responsivos.',
      'Esclerosis lateral amiotrófica (ELA).',
    ],
    outro:
      'Se abordará la integración de la laserterapia en el contexto de la rehabilitación neurológica, considerando los objetivos funcionales y las características de cada paciente.',
  },
] as Array<{ id: string; title: string; intro: string | null; items: string[]; outro?: string }>
