import { AppIcon } from '@/common/icons'
import { CADASTRO_CHOICES } from '@/omni-saude/data/cadastro'

export function ChoiceButton({
  choice,
  onPick,
}: {
  readonly choice: (typeof CADASTRO_CHOICES)[number]
  readonly onPick: () => void
}): React.JSX.Element {
  return (
    <button type="button" onClick={onPick} className="skeuo-card h-full rounded-2xl p-6 text-left flex flex-col gap-space-sm hover:-translate-y-1 transition-transform motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span className="skeuo-chip w-12 h-12 rounded-xl flex items-center justify-center text-sky-700 dark:text-sky-300">
        <AppIcon name={choice.icon} className="text-icon-lg" />
      </span>
      <span className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100">{choice.title}</span>
      <span className="text-body-md text-slate-600 dark:text-slate-300 leading-relaxed">{choice.description}</span>
      <span className="mt-auto pt-space-xs font-semibold text-emerald-800 dark:text-emerald-300 text-sm inline-flex items-center gap-1">
        {choice.ctaLabel}
        <AppIcon name="arrow_forward" className="text-icon-md" />
      </span>
    </button>
  )
}
