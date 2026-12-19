import { SITE } from '@/config/site'

const ORGANIZATION_ID = `${SITE.domain}/#organization`
const WEBSITE_ID = `${SITE.domain}/#website`
const FOUNDER_ID = `${SITE.domain}/#ronaldo-domingues-filardo`
const PROFESSIONAL_SERVICE_ID = `${SITE.domain}/#professional-service`

export const SCHEMA_IDS = {
  organization: ORGANIZATION_ID,
  website: WEBSITE_ID,
  founder: FOUNDER_ID,
  professionalService: PROFESSIONAL_SERVICE_ID,
} as const

export function organizationRef(): Record<string, unknown> {
  return { '@type': 'Organization', '@id': ORGANIZATION_ID }
}

export function publisherRef(): Record<string, unknown> {
  return {
    ...organizationRef(),
    name: SITE.name,
    logo: { '@type': 'ImageObject', url: SITE.logo },
  }
}

export function articleAuthorRef(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: SITE.founder.name,
    jobTitle: SITE.founder.jobTitle,
    url: SITE.domain,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: SITE.founder.alumniOf.name,
    },
    sameAs: [...SITE.sameAs],
    worksFor: organizationRef(),
  }
}
