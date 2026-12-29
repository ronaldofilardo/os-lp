import Link from 'next/link'
import type { Article } from '@/lib/articles'

interface ArticlePageHeaderProps {
  readonly article: Article
}

export function ArticlePageHeader({ article }: ArticlePageHeaderProps): React.JSX.Element {
  return (
    <>
      <nav aria-label="Breadcrumb" className="font-code-sm text-code-sm text-on-surface-variant mb-space-md">
        <Link href="/" className="hover:text-primary transition-colors">Omni Sistemas</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/artigos" className="hover:text-primary transition-colors">Artigos</Link>
        <span aria-hidden="true"> / </span>
        <span>{article.title}</span>
      </nav>
      <header className="mb-space-lg">
        <div className="flex items-center gap-space-sm font-code-sm text-code-sm text-on-surface-variant mb-space-xs">
          <time dateTime={article.datePublished}>{article.datePublished}</time>
          <span aria-hidden="true">•</span>
          <span>{article.readingTimeMinutes} min de leitura</span>
        </div>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface font-bold tracking-tight">
          {article.title}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm">
          {article.description}
        </p>
        <div className="flex flex-wrap gap-space-xs mt-space-md">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="font-label-caps text-label-caps text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/30 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>
    </>
  )
}
