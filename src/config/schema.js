import { SITE, SERVICES, SOCIAL } from './site.js'

// Datos estructurados (schema.org) para que Google entienda que es un estudio de abogados en Lima.
// Deben coincidir EXACTAMENTE con la ficha de Google Business Profile (nombre, dirección, teléfono).
export function localBusinessSchema(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${baseUrl}/#estudio`,
    name: SITE.name,
    legalName: SITE.legalName,
    taxID: SITE.ruc,
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/og-image.jpg`,
    telephone: `+${SITE.phoneRaw}`,
    contactPoint: [SITE.phoneRaw, SITE.phone2Raw].map(t => ({ '@type': 'ContactPoint', telephone: `+${t}`, contactType: 'customer service', availableLanguage: 'Spanish', hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' } })),
    email: SITE.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Carlos Izaguirre 154, 3er piso, Of. 301',
      addressLocality: 'Independencia',
      addressRegion: 'Lima',
      addressCountry: 'PE',
    },
    areaServed: [{ '@type': 'City', name: 'Lima' }, { '@type': 'City', name: 'Callao' }],
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30', closes: '19:00',
    }, {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '10:00', closes: '13:00',
    }],
    knowsAbout: SERVICES.map(s => s.title),
    // Redes sociales cargadas en el panel (ayuda a Google a vincular la marca con sus perfiles)
    sameAs: SOCIAL.map(s => s.url),
    department: [{
      '@type': 'LegalService',
      name: `${SITE.name} – Sede Cercado de Lima`,
      telephone: `+${SITE.phoneRaw}`,
      address: { '@type': 'PostalAddress', streetAddress: 'Av. Paraguay 400, 2.° piso, Of. 206', addressLocality: 'Cercado de Lima', addressRegion: 'Lima', addressCountry: 'PE' },
    }],
  }
}

export const breadcrumbSchema = (baseUrl, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${baseUrl}${path}` })),
})

export const faqSchema = faqs => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})
