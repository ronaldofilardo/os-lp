import { describe, it, expect } from 'vitest'
import { SITE } from '@/config/site'
import { buildCollectionPageSchema } from './content'
import { buildArticleSchema, buildTechArticleSchema } from './articles'

describe('schemas content builders', () => {
  it('builds TechArticle schema with image, author and canonical URL', () => {
    const schema = buildTechArticleSchema({
      title: 'Metodologia STE-DEV',
      description: 'Engenharia preventiva.',
      path: '/metodologia',
    })

    expect(schema['@type']).toBe('TechArticle')
    expect(schema.url).toBe(`${SITE.domain}/metodologia`)
    expect(schema.image).toBe(SITE.ogImage)
    expect(schema.author).toMatchObject({ '@type': 'Person', name: SITE.founder.name })
  })

  it('builds CollectionPage schema for hub routes', () => {
    const schema = buildCollectionPageSchema({
      title: 'Artigos',
      description: 'Hub técnico.',
      path: '/artigos',
    })

    expect(schema['@type']).toBe('CollectionPage')
    expect(schema.url).toBe(`${SITE.domain}/artigos`)
    expect(schema.inLanguage).toBe(SITE.lang)
  })

  it('includes image on Article schema', () => {
    const schema = buildArticleSchema({
      title: 'Artigo Teste',
      description: 'Resumo.',
      slug: 'artigo-teste',
      datePublished: '2026-10-01',
    })

    expect(schema['@type']).toBe('Article')
    expect(schema.image).toBe(SITE.ogImage)
  })
})
