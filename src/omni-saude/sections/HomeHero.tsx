import { AppIcon } from '@/common/icons'
import { AppPreview } from '@/omni-saude/components/AppPreview'
import { PageHero } from '@/omni-saude/components/PageHero'
import { HOME_HERO } from '@/omni-saude/data/home'

function HeroBadge(): React.JSX.Element {
  return (
    <span className="absolute -top-4 -left-4 z-20 skeuo-chip rounded-xl px-4 py-3 flex items-center gap-space-xs shadow-lg">
      <AppIcon name="shield_lock" className="text-[20px] text-emerald-600 dark:text-emerald-400" />
      <span className="flex flex-col leading-tight">
        <span className="font-label-caps text-label-caps uppercase tracking-wider text-slate-900 dark:text-slate-100">
          {HOME_HERO.badge.label}
        </span>
        <span className="text-body-sm text-slate-600 dark:text-slate-300">{HOME_HERO.badge.text}</span>
      </span>
    </span>
  )
}

export function HomeHero(): React.JSX.Element {
  return (
    <PageHero
      eyebrow={HOME_HERO.eyebrow}
      title={HOME_HERO.titleLead}
      titleHighlight={HOME_HERO.titleHighlight}
      description={HOME_HERO.description}
      checks={HOME_HERO.checks}
      primaryCta={HOME_HERO.primaryCta}
      secondaryCta={HOME_HERO.secondaryCta}
    >
      <div className="relative mx-auto max-w-md">
        <HeroBadge />
        <AppPreview />
        <p className="text-body-sm text-slate-500 dark:text-slate-400 text-center mt-10">{HOME_HERO.socialProof}</p>
      </div>
    </PageHero>
  )
}
