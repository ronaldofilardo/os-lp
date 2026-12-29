import { AppIcon, type IconName } from '@/common/icons'
import type { HeroCta } from '@/omni-saude/components/PageHero'
import { Reveal } from '@/motion/Reveal'

interface CalloutBandProps {
  readonly eyebrow?: string
  readonly icon?: IconName
  readonly title: string
  readonly description?: string
  readonly cta?: HeroCta
  readonly tone?: 'sky' | 'emerald'
  readonly headingLevel?: 'h2' | 'p'
}

const TONE = {
  sky: {
    band: 'bg-gradient-to-r from-sky-50 via-white to-sky-100 border-sky-200 dark:from-[#0b2d4d] dark:via-[#09223b] dark:to-[#0f3d67] dark:border-sky-400/35',
    icon: 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-400/35',
    eyebrow: 'text-sky-700 dark:text-sky-300',
  },
  emerald: {
    band: 'bg-gradient-to-r from-emerald-50 via-white to-emerald-100 border-emerald-200 dark:from-[#0b2f3a] dark:via-[#09223b] dark:to-[#0e3f3a] dark:border-emerald-400/35',
    icon: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/35',
    eyebrow: 'text-emerald-700 dark:text-emerald-300',
  },
} as const

export function CalloutBand({
  eyebrow,
  icon,
  title,
  description,
  cta,
  tone = 'emerald',
  headingLevel = 'h2',
}: CalloutBandProps): React.JSX.Element {
  const style = TONE[tone]
  const Heading = headingLevel
  return (
    <section className="py-6 md:py-8">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Reveal className={`rounded-2xl border ${style.band} p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-space-md shadow-sm`}>
          <div className="flex flex-col gap-space-xs flex-1">
            {eyebrow ? (
              <span className={`font-label-caps text-label-caps uppercase tracking-wider ${style.eyebrow}`}>
                {`// ${eyebrow}`}
              </span>
            ) : null}
            <Heading className="font-headline-md text-headline-md text-slate-900 dark:text-slate-100">{title}</Heading>
            {description ? (
              <p className="text-body-md text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">{description}</p>
            ) : null}
          </div>
          {icon ? (
            <span className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 self-start md:self-center ${style.icon}`}>
              <AppIcon name={icon} className="text-[28px]" />
            </span>
          ) : null}
          {cta ? (
            <a
              href={cta.href}
              className="skeuo-button-ghost inline-flex items-center justify-center gap-space-xs px-6 py-3 rounded-xl text-slate-700 dark:text-slate-100 text-sm font-semibold shrink-0 self-start md:self-center"
            >
              <span>{cta.label}</span>
              <AppIcon name="arrow_forward" className="text-[18px]" />
            </a>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
