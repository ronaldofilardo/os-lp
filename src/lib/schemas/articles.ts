import { SITE } from '@/config/site'
import { articleAuthorRef, publisherRef } from './constants'

export function buildArticleSchema(input: {
  readonly title: string
  readonly description: string
  readonly slug: string
  readonly datePublished: string
  readonly dateModified?: string
}): Record<string, unknown> {
  const url = `${SITE.domain}/artigos/${input.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': url,
    headline: input.title,
    description: input.description,
    url,
    image: SITE.ogImage,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: articleAuthorRef(),
    publisher: publisherRef(),
    inLanguage: SITE.lang,
  }
}

export function buildTechArticleSchema(input: {
  readonly title: string
  readonly description: string
  readonly path: string
  readonly datePublished?: string
  readonly dateModified?: string
}): Record<string, unknown> {
  const url = `${SITE.domain}${input.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': url,
    headline: input.title,
    description: input.description,
    url,
    image: SITE.ogImage,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    author: articleAuthorRef(),
    publisher: publisherRef(),
    inLanguage: SITE.lang,
  }
}
