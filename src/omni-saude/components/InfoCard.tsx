import { AppIcon, type IconName } from '@/common/icons'
import type { ReactNode } from 'react'

export type CardTone = 'sky' | 'emerald' | 'primary'

interface InfoCardProps {
  readonly icon: IconName
  readonly tone?: CardTone
  readonly title: string
  readonly description?: string
  readonly bullets?: readonly string[]
  readonly children?: ReactNode
}

const TONE_TILE: Record<CardTone, string> = {
  sky: 'bg-sky-100 text-sky-700 border-sky-200 group-hover:border-sky-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-400/35 dark:group-hover:border-sky-300/60',
  emerald: 'bg-emerald-100 text-emerald-700 border-emerald-200 group-hover:border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/35 dark:group-hover:border-emerald-300/60',
  primary: 'bg-[#0A2F51]/10 text-[#0A2F51] border-[#0A2F51]/20 group-hover:border-[#0A2F51]/40 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/30',
}

const TONE_ACCENT: Record<CardTone, string> = {
  sky: 'from-sky-400 via-blue-400 to-emerald-400',
  emerald: 'from-emerald-400 via-teal-400 to-emerald-500',
  primary: 'from-sky-400 via-emerald-400 to-sky-500',
}

export function InfoCard({
  icon,
  tone = 'sky',
  title,
  description,
  bullets,
  children,
}: InfoCardProps): React.JSX.Element {
  return (
    <article className="skeuo-card group relative overflow-hidden h-full rounded-2xl p-6 flex flex-col gap-space-sm transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300/90 dark:hover:border-sky-400/40 cursor-default">
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${TONE_ACCENT[tone]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />
      <span
        className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${TONE_TILE[tone]}`}
      >
        <AppIcon name={icon} className="text-[22px]" />
      </span>
      <h3 className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100">
        {title}
      </h3>
      {description ? (
        <p className="text-body-md text-slate-600 dark:text-slate-300 leading-relaxed">
          {description}
        </p>
      ) : null}
      {bullets && bullets.length > 0 ? (
        <ul className="flex flex-col gap-space-xs list-none m-0 p-0 mt-1">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-space-xs text-body-sm text-slate-600 dark:text-slate-300">
              <AppIcon name="check" className="text-[16px] text-emerald-600 dark:text-emerald-400 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {children ? <div className="mt-auto pt-space-xs">{children}</div> : null}
    </article>
  )
}
