import { SITE } from '@/config/site'
import { SCHEMA_IDS, publisherRef } from './constants'

export function buildWebPageSchema(input?: {
  readonly title?: string
  readonly description?: string
  readonly path?: string
}): Record<string, unknown> {
  const path = input?.path ?? '/'
  const url = path === '/' ? SITE.domain : `${SITE.domain}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    name: input?.title ?? `${SITE.name} — ${SITE.tagline}`,
    description: input?.description ?? SITE.shortDescription,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@type': 'WebSite', '@id': SCHEMA_IDS.website },
    publisher: publisherRef(),
    inLanguage: SITE.lang,
  }
}

export function buildCollectionPageSchema(input: {
  readonly title: string
  readonly description: string
  readonly path: string
}): Record<string, unknown> {
  const url = `${SITE.domain}${input.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    name: input.title,
    description: input.description,
    url,
    isPartOf: { '@type': 'WebSite', '@id': SCHEMA_IDS.website },
    publisher: publisherRef(),
    inLanguage: SITE.lang,
  }
}

export function buildFaqPageSchema(
  items: readonly { readonly question: string; readonly answer: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function buildBreadcrumbSchema(
  items: readonly { readonly name: string; readonly path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`,
    })),
  }
}
