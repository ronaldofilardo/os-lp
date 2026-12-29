import type { IconName } from '@/common/icons'

export interface HeaderCta {
  readonly label: string
  readonly href: string
  readonly icon: IconName
}

export type HeaderTheme = 'dark' | 'light'

export const COMMERCIAL_CTA: HeaderCta = {
  label: 'Agendar Diagnóstico',
  href: '#contato',
  icon: 'assignment',
}

export function isLightTheme(theme: HeaderTheme): boolean {
  return theme === 'light'
}

export function headerShellClass(theme: HeaderTheme): string {
  return isLightTheme(theme)
    ? 'fixed top-0 w-full z-50 bg-white/85 dark:bg-[#051321]/85 backdrop-blur-xl border-b border-slate-200 dark:border-outline-variant/40'
    : 'fixed top-0 w-full z-50 bg-surface-container-lowest/85 backdrop-blur-xl border-b border-outline-variant/40'
}

export function brandClass(theme: HeaderTheme): string {
  return isLightTheme(theme)
    ? 'font-headline-sm text-headline-sm text-slate-900 dark:text-slate-50 font-semibold whitespace-nowrap'
    : 'font-headline-sm text-headline-sm text-on-surface font-semibold whitespace-nowrap'
}

export function navClass(theme: HeaderTheme): string {
  return isLightTheme(theme)
    ? 'hidden lg:flex items-center gap-2.5 xl:gap-space-md 2xl:gap-space-lg font-medium text-sm text-slate-600 dark:text-slate-300'
    : 'hidden lg:flex items-center gap-2.5 xl:gap-space-md 2xl:gap-space-lg font-code-sm text-code-sm text-on-surface-variant'
}

export function navLinkClass(theme: HeaderTheme): string {
  return isLightTheme(theme)
    ? 'hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap'
    : 'hover:text-primary transition-colors whitespace-nowrap'
}

export function whatsappClass(theme: HeaderTheme): string {
  return isLightTheme(theme)
    ? 'skeuo-button-ghost hidden xl:inline-flex items-center gap-space-xs px-space-md py-2 rounded-xl text-emerald-700 dark:text-emerald-300 text-sm font-semibold whitespace-nowrap shrink-0'
    : 'hidden xl:inline-flex items-center gap-space-xs px-space-md py-2 rounded bg-secondary-container text-on-secondary-container font-headline-sm text-body-md font-semibold hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap shrink-0'
}

export function ctaClass(theme: HeaderTheme): string {
  return isLightTheme(theme)
    ? 'skeuo-button-primary hidden sm:inline-flex items-center gap-space-xs px-3.5 xl:px-4 py-2 rounded-xl text-white text-sm font-semibold whitespace-nowrap shrink-0'
    : 'hidden sm:inline-flex items-center gap-space-xs px-3.5 xl:px-4 py-2 rounded bg-primary-container text-on-primary-container font-headline-sm text-body-md font-semibold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap shrink-0'
}
