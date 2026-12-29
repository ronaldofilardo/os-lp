import type { HeaderTheme } from './headerStyles'

type Tone = Record<HeaderTheme, string>

const TRIGGER: Tone = {
  light: 'w-11 h-11 flex items-center justify-center rounded-xl border border-slate-300 bg-white/90 text-slate-700 hover:bg-slate-50 active:bg-slate-100 dark:border-outline-variant/60 dark:bg-surface-container/80 dark:text-slate-100 dark:hover:bg-surface-container-high',
  dark: 'w-11 h-11 flex items-center justify-center rounded-xl border border-outline-variant/60 bg-surface-container/80 text-on-surface hover:bg-surface-container-high active:bg-surface-container-highest',
}

const PANEL: Tone = {
  light: 'bg-white border-slate-200 dark:bg-[#051321] dark:border-outline-variant/40',
  dark: 'bg-surface-container-lowest border-outline-variant/40',
}

const LIST: Tone = {
  light: 'text-base',
  dark: 'font-code-md text-code-md',
}

const LINK: Tone = {
  light: 'flex items-center min-h-11 py-3 text-slate-700 border-b border-slate-100 hover:text-sky-700 active:text-sky-800 dark:text-slate-200 dark:border-outline-variant/30 dark:hover:text-sky-300',
  dark: 'flex items-center min-h-11 py-3 text-on-surface-variant border-b border-outline-variant/25 hover:text-primary active:text-primary',
}

const WHATSAPP: Tone = {
  light: 'skeuo-button-ghost w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded-xl text-emerald-700 dark:text-emerald-300 font-semibold',
  dark: 'w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded bg-secondary-container text-on-secondary-container font-semibold hover:bg-secondary hover:text-on-secondary transition-colors',
}

const CTA: Tone = {
  light: 'skeuo-button-primary w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded-xl text-white font-semibold',
  dark: 'w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded bg-primary-container text-on-primary-container font-semibold hover:bg-primary hover:text-on-primary transition-colors',
}

export const MOBILE_MENU_STYLES = { TRIGGER, PANEL, LIST, LINK, WHATSAPP, CTA } as const
