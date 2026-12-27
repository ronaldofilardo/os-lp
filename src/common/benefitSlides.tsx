import { AppIcon, type IconName } from '@/common/icons'
export interface Benefit {
  readonly icon: IconName
  readonly title: string
  readonly text: string
}

interface SlideTheme {
  readonly surface: string
  readonly headline: string
  readonly iconColor: string
  readonly ring: string
}

export const SLIDE_THEMES: readonly SlideTheme[] = [
  {
    surface: 'from-sky-50 via-white to-sky-100 dark:from-[#0b2d4d] dark:via-[#09223b] dark:to-[#0f3d67]',
    headline: 'from-sky-700 to-sky-500 dark:from-sky-200 dark:to-sky-400',
    iconColor: 'text-sky-600 dark:text-sky-300',
    ring: 'border-sky-300 dark:border-sky-400/40',
  },
  {
    surface: 'from-emerald-50 via-white to-emerald-100 dark:from-[#0a2f35] dark:via-[#09223b] dark:to-[#0e3f3a]',
    headline: 'from-emerald-700 to-emerald-500 dark:from-emerald-200 dark:to-emerald-400',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    ring: 'border-emerald-300 dark:border-emerald-400/40',
  },
  {
    surface: 'from-sky-50 via-white to-slate-100 dark:from-[#0b2d4d] dark:via-[#09223b] dark:to-[#0a2540]',
    headline: 'from-sky-700 to-slate-700 dark:from-sky-200 dark:to-slate-200',
    iconColor: 'text-sky-700 dark:text-sky-300',
    ring: 'border-sky-300 dark:border-sky-400/40',
  },
  {
    surface: 'from-slate-50 via-white to-sky-50 dark:from-[#0c233a] dark:via-[#09223b] dark:to-[#0f3d67]',
    headline: 'from-slate-800 to-sky-600 dark:from-slate-100 dark:to-sky-300',
    iconColor: 'text-slate-700 dark:text-sky-200',
    ring: 'border-slate-300 dark:border-sky-400/35',
  },
] as const

export function SlideVisual({ icon, theme }: { readonly icon: IconName; readonly theme: SlideTheme }): JSX.Element {
  return (
    <div className="relative w-44 h-44 md:w-64 md:h-64 flex items-center justify-center shrink-0" aria-hidden="true">
      <span className={`orbit-cw absolute inset-0 rounded-full border-2 border-dashed ${theme.ring}`} />
      <span className={`orbit-ccw absolute inset-5 md:inset-8 rounded-full border ${theme.ring}`}>
        <span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-sky-500 skeuo-led-green" />
      </span>
      <span className="float-y skeuo-chip w-24 h-24 md:w-32 md:h-32 rounded-[2rem] flex items-center justify-center">
        <AppIcon name={icon} className={`text-[48px] md:text-[64px] ${theme.iconColor}`} />
      </span>
    </div>
  )
}
