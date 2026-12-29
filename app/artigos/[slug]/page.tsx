import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getArticleBySlug, getArticleSlugs } from '@/lib/articles'
import { buildPageMetadata } from '@/lib/metadata'
import { SITE } from '@/config/site'
import { JsonLd } from '@/common/JsonLd'
import { Header } from '@/common/Header'
import { Footer } from '@/common/Footer'
import { NAV_LINKS_CONTENT } from '@/common/navLinks'
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/schemas'
import { ArticlePageHeader } from '@/mdx/ArticlePageHeader'
import { KeyTakeaways } from '@/mdx/KeyTakeaways'
import { FaqBlock } from '@/mdx/FaqBlock'
import { CtaInline } from '@/mdx/CtaInline'

interface ArticlePageProps {
  readonly params: Promise<{ readonly slug: string }>
}

export function generateStaticParams(): { slug: string }[] {
  return getArticleSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  const authorName = article.author ?? SITE.name
  return buildPageMetadata({
    title: `${article.title} — ${SITE.name}`,
    description: article.description,
    path: `/artigos/${article.slug}`,
    type: 'article',
    keywords: article.tags,
    authors: [{ name: authorName }],
    article: {
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified ?? article.datePublished,
      authors: [authorName],
      tags: article.tags,
    },
  })
}

const mdxComponents = {
  h1: (props: React.ComponentPropsWithoutRef<'h2'>) => <h2 {...props} />,
  KeyTakeaways,
  FaqBlock,
  CtaInline,
}

export default async function ArticlePage({ params }: ArticlePageProps): Promise<React.JSX.Element> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <div className="bg-background text-on-surface min-h-screen font-sans antialiased">
      <JsonLd
        data={buildArticleSchema({
          title: article.title,
          description: article.description,
          slug: article.slug,
          datePublished: article.datePublished,
          ...(article.dateModified ? { dateModified: article.dateModified } : {}),
        })}
      />
      {article.faq.length > 0 && <JsonLd data={buildFaqPageSchema(article.faq)} />}
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Omni Sistemas', path: '/' },
          { name: 'Artigos', path: '/artigos' },
          { name: article.title, path: `/artigos/${article.slug}` },
        ])}
      />
      <Header
        links={NAV_LINKS_CONTENT}
        cta={{ label: 'Agendar Diagnóstico', href: '/#contato', icon: 'assignment' }}
        theme="dark"
      />
      <main className="w-full py-space-xl pt-24">
        <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
          <article className="max-w-3xl">
            <ArticlePageHeader article={article} />
            <KeyTakeaways points={article.takeaways} />
            <div className="prose-ste-dev">
              <MDXRemote source={article.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
            </div>
            {article.faq.length > 0 && <FaqBlock items={article.faq} />}
            <CtaInline label="Iniciar diagnóstico técnico" />
          </article>
        </div>
      </main>
      <Footer anchors={NAV_LINKS_CONTENT} theme="dark" />
    </div>
  )
}
