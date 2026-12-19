import { SITE } from '@/config/site'
import { SCHEMA_IDS, organizationRef } from './constants'

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': SCHEMA_IDS.organization,
    name: SITE.name,
    url: SITE.domain,
    logo: SITE.logo,
    description:
      'Softhouse especializada em sistemas sob medida, integrações via API (Asaas, bancos, ERPs) e modernização de legados. Metodologia proprietária STE-DEV baseada em ASD-STE100.',
    foundingDate: SITE.foundingDate,
    founder: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.founder,
      name: SITE.founder.name,
      jobTitle: SITE.founder.jobTitle,
      description: SITE.founder.description,
      alumniOf: { '@type': 'CollegeOrUniversity', name: SITE.founder.alumniOf.name },
      sameAs: [...SITE.sameAs],
    },
    knowsAbout: [...SITE.knowsAbout],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Curitiba',
      addressRegion: 'PR',
      addressCountry: 'BR',
    },
    sameAs: [...SITE.sameAs],
    areaServed: 'BR',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'technical sales',
        telephone: SITE.whatsapp.international,
        email: SITE.email,
        areaServed: 'BR',
        availableLanguage: ['Portuguese', 'English'],
      },
    ],
  }
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    name: SITE.name,
    url: SITE.domain,
    description: SITE.shortDescription,
    inLanguage: SITE.lang,
    publisher: organizationRef(),
  }
}
