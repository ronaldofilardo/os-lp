import type { Metadata } from 'next'
import { SITE } from '@/config/site'

export interface ArticleOgMetadata {
  readonly publishedTime?: string
  readonly modifiedTime?: string
  readonly authors?: readonly string[]
  readonly tags?: readonly string[]
}

export interface PageMetadataInput {
  readonly title: string
  readonly description: string
  readonly path: string
  readonly type?: 'website' | 'article'
  readonly keywords?: readonly string[]
  readonly authors?: readonly { readonly name: string }[]
  readonly robots?: Metadata['robots']
  readonly article?: ArticleOgMetadata
}

export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const url = input.path === '/' ? SITE.domain : `${SITE.domain}${input.path}`
  const baseOg = {
    title: input.title,
    description: input.description,
    url,
    siteName: SITE.name,
    locale: 'pt_BR',
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: input.title }],
  }
  const openGraph: NonNullable<Metadata['openGraph']> =
    input.type === 'article'
      ? {
          ...baseOg,
          type: 'article',
          ...(input.article?.publishedTime ? { publishedTime: input.article.publishedTime } : {}),
          ...(input.article?.modifiedTime ? { modifiedTime: input.article.modifiedTime } : {}),
          ...(input.article?.authors ? { authors: [...input.article.authors] } : {}),
          ...(input.article?.tags ? { tags: [...input.article.tags] } : {}),
        }
      : { ...baseOg, type: 'website' }
  return {
    title: input.title,
    description: input.description,
    ...(input.keywords ? { keywords: [...input.keywords] } : {}),
    ...(input.authors ? { authors: [...input.authors] } : {}),
    ...(input.robots !== undefined ? { robots: input.robots } : {}),
    alternates: { canonical: input.path },
    openGraph,
    twitter: { card: 'summary_large_image', title: input.title, description: input.description, images: [SITE.ogImage] },
  }
}
