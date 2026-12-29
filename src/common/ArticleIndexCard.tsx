import Link from 'next/link'
import type { ArticleMeta } from '@/lib/articles'

interface ArticleIndexCardProps {
  readonly article: ArticleMeta
}

export function ArticleIndexCard({ article }: ArticleIndexCardProps): React.JSX.Element {
  return (
    <li>
      <article className="h-full flex flex-col p-space-lg rounded-lg bg-surface-container-low border border-outline-variant/60 hover:border-primary/40 transition-colors">
        <div className="flex items-center gap-space-sm font-code-sm text-code-sm text-on-surface-variant mb-space-xs">
          <time dateTime={article.datePublished}>{article.datePublished}</time>
          <span aria-hidden="true">•</span>
          <span>{article.readingTimeMinutes} min de leitura</span>
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface">
          <Link href={`/artigos/${article.slug}`} className="hover:text-primary transition-colors">
            {article.title}
          </Link>
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs flex-1">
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
      </article>
    </li>
  )
}
