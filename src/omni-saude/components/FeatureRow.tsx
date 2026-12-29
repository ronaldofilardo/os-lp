import { AppIcon, type IconName } from '@/common/icons'
import type { ReactNode } from 'react'
import { Reveal } from '@/motion/Reveal'
import { FeatureMedia, type FeatureRowMedia } from './FeatureMedia'
import type { HeroCta } from './PageHero'

interface FeatureRowProps {
  readonly icon?: IconName
  readonly image?: FeatureRowMedia
  readonly badge?: string
  readonly title: string
  readonly description?: string
  readonly bullets?: readonly string[]
  readonly cta?: HeroCta
  readonly reverse?: boolean
  readonly headingLevel?: 'h2' | 'h3'
  readonly children?: ReactNode
}

export function FeatureRow({
  icon,
  image,
  badge,
  title,
  description,
  bullets,
  cta,
  reverse = false,
  headingLevel = 'h2',
  children,
}: FeatureRowProps): React.JSX.Element {
  const Heading = headingLevel
  const hasMedia = Boolean(image ?? icon)
  return (
    <Reveal className={`grid gap-8 lg:gap-12 items-center ${hasMedia ? 'lg:grid-cols-2' : ''}`}>
      {hasMedia ? (
        <div className={reverse ? 'lg:order-2' : undefined}>
          <FeatureMedia icon={icon} image={image} />
        </div>
      ) : null}
      <div className="flex flex-col gap-space-sm">
        {badge ? (
          <span className="font-label-caps text-label-caps uppercase tracking-wider text-sky-700 dark:text-sky-300">
            {`// ${badge}`}
          </span>
        ) : null}
        <Heading className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">{title}</Heading>
        {description ? <p className="text-body-lg text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p> : null}
        {bullets && bullets.length > 0 ? (
          <ul className="flex flex-col gap-space-sm list-none m-0 p-0 mt-1">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-space-xs text-body-md text-slate-600 dark:text-slate-300">
                <AppIcon name="check" className="text-[18px] text-emerald-600 dark:text-emerald-400 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {children}
        {cta ? (
          <a
            href={cta.href}
            className="skeuo-button-ghost inline-flex items-center gap-space-xs px-6 py-3 rounded-xl text-slate-700 dark:text-slate-100 text-sm font-semibold w-fit mt-space-xs"
          >
            <span>{cta.label}</span>
            <AppIcon name="arrow_forward" className="text-[18px]" />
          </a>
        ) : null}
      </div>
    </Reveal>
  )
}
