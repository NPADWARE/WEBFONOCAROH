export const useClinicInfo = () => {
  const clinic = {
    name: 'FONOCAROH',
    fullName: 'FONOCAROH - Carolina Henriquez Fonoaudiologa',
    professional: 'Carolina Henriquez',
    jobTitle: 'Fonoaudiologa Especialista en Neurorehabilitacion',
    email: 'fonocaroh@gmail.com',
    phone: '+56942614585',
    phoneFormatted: '+56 9 4261 4585',
    whatsapp: '56942614585',
    whatsappLink: 'https://wa.me/56942614585',
    whatsappBooking: 'https://wa.me/56942614585?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20de%20fonoaudiolog%C3%ADa%20en%20Concepci%C3%B3n',
    website: 'https://fonocaroh.com',
    address: {
      street: "O'Higgins 236, 5to piso, Of. 510",
      locality: 'Concepcion',
      region: 'Bio Bio',
      postalCode: '4030000',
      country: 'CL',
      full: "O'Higgins 236, 5to piso, Of. 510, Concepcion",
      formatted: "O'Higgins 236, 5to piso, Of. 510, Concepcion, Bio Bio, Chile"
    },
    center: 'CENAD',
    geo: {
      latitude: -36.827,
      longitude: -73.05
    },
    hours: {
      days: 'Lunes a Viernes',
      open: '09:00',
      close: '18:00',
      display: 'Lunes a Viernes: 9:00 - 18:00',
      daysOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    },
    experience: '12+',
    priceRange: '$$',
    image: 'https://fonocaroh.com/img/logos/fonocaroh-og-image.jpg',
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3279.7!2d-73.05!3d-36.827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9669b5735f0b0f7d%3A0x0!2sO'Higgins%20236%2C%20Concepci%C3%B3n!5e0!3m2!1ses!2scl!4v1"
  }

  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`
  }

  const getSchemaAddress = () => ({
    '@type': 'PostalAddress',
    streetAddress: clinic.address.street,
    addressLocality: clinic.address.locality,
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country
  })

  const getSchemaGeo = () => ({
    '@type': 'GeoCoordinates',
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude
  })

  const getSchemaOpeningHours = () => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: clinic.hours.daysOfWeek,
    opens: clinic.hours.open,
    closes: clinic.hours.close
  })

  const getSchemaMedicalBusiness = (url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: clinic.fullName,
    url,
    telephone: clinic.phone,
    email: clinic.email,
    address: getSchemaAddress(),
    geo: getSchemaGeo(),
    openingHoursSpecification: getSchemaOpeningHours(),
    medicalSpecialty: 'Speech-Language Pathology',
    founder: {
      '@type': 'Person',
      name: clinic.professional,
      jobTitle: clinic.jobTitle
    },
    image: clinic.image,
    priceRange: clinic.priceRange
  })

  const getSchemaLocalBusiness = (url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: clinic.fullName,
    description: `Fonoaudiologa especialista en neurorehabilitacion. Atencion clinica presencial en ${clinic.center}, ${clinic.address.locality}.`,
    url,
    telephone: clinic.phone,
    address: getSchemaAddress(),
    geo: getSchemaGeo(),
    openingHoursSpecification: getSchemaOpeningHours()
  })

  return {
    clinic,
    getWhatsAppLink,
    getSchemaAddress,
    getSchemaGeo,
    getSchemaOpeningHours,
    getSchemaMedicalBusiness,
    getSchemaLocalBusiness
  }
}
