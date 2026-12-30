import type { ReactNode } from 'react'
import { Reveal } from '@/motion/Reveal'

export type SectionTone = 'primary' | 'secondary' | 'error'
export type SectionTheme = 'dark' | 'light'

const TONE_CLASS = {
  dark: {
    primary: 'text-primary',
    secondary: 'text-secondary',
    error: 'text-error',
  },
  light: {
    primary: 'text-sky-700 dark:text-sky-300',
    secondary: 'text-emerald-700 dark:text-emerald-300',
    error: 'text-rose-700 dark:text-rose-300',
  },
} as const

const TITLE_CLASS = {
  dark: 'text-on-surface',
  light: 'text-slate-900 dark:text-slate-100',
} as const

const DESC_CLASS = {
  dark: 'text-on-surface-variant',
  light: 'text-slate-600 dark:text-slate-300',
} as const

interface SectionHeaderProps {
  readonly eyebrow: string
  readonly title: string
  readonly description?: ReactNode
  readonly tone?: SectionTone
  readonly theme?: SectionTheme
  readonly maxWidthClass?: string
  readonly titleId?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = 'primary',
  theme = 'dark',
  maxWidthClass = 'max-w-2xl',
  titleId,
}: SectionHeaderProps): React.JSX.Element {
  return (
    <Reveal className={`flex flex-col gap-space-xs mb-space-md md:mb-space-xl ${maxWidthClass}`}>
      <span className={`text-sm font-medium ${TONE_CLASS[theme][tone]}`}>{eyebrow}</span>
      <h2 id={titleId} className={`font-display text-2xl md:text-3xl lg:text-[32px] lg:leading-[40px] font-semibold leading-tight md:leading-snug break-words min-w-0 ${TITLE_CLASS[theme]}`}>{title}</h2>
      {description ? <p className={`text-body-md ${DESC_CLASS[theme]}`}>{description}</p> : null}
    </Reveal>
  )
}
