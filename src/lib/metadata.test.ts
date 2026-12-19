import { describe, it, expect } from 'vitest'
import { SITE } from '@/config/site'
import { buildPageMetadata } from './metadata'

describe('buildPageMetadata', () => {
  it('builds complete website metadata with relative canonical and OG image', () => {
    const meta = buildPageMetadata({
      title: 'Sobre a Omni Sistemas',
      description: 'Descrição institucional resumida.',
      path: '/about',
    })

    expect(meta.alternates?.canonical).toBe('/about')
    expect(meta.openGraph).toMatchObject({
      type: 'website',
      url: `${SITE.domain}/about`,
      siteName: SITE.name,
      locale: 'pt_BR',
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: 'Sobre a Omni Sistemas' }],
    })
    expect(meta.twitter).toMatchObject({
      card: 'summary_large_image',
      images: [SITE.ogImage],
    })
  })

  it('builds article metadata with publication fields and OG image', () => {
    const meta = buildPageMetadata({
      title: 'Metodologia STE-DEV',
      description: 'Framework preventivo.',
      path: '/metodologia',
      type: 'article',
      article: {
        publishedTime: '2026-01-01',
        modifiedTime: '2026-06-01',
        authors: ['Ronaldo Domingues Filardo'],
        tags: ['STE-DEV'],
      },
    })

    expect(meta.openGraph).toMatchObject({
      type: 'article',
      publishedTime: '2026-01-01',
      modifiedTime: '2026-06-01',
      authors: ['Ronaldo Domingues Filardo'],
      tags: ['STE-DEV'],
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: 'Metodologia STE-DEV' }],
    })
  })
})
