import type { HeaderTheme } from './headerStyles'

type Tone = Record<HeaderTheme, string>

const TRIGGER: Tone = {
  light: 'w-11 h-11 flex items-center justify-center rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 active:bg-slate-100',
  dark: 'w-11 h-11 flex items-center justify-center rounded border border-outline-variant/50 text-on-surface hover:bg-surface-container active:bg-surface-container-high',
}

const PANEL: Tone = {
  light: 'bg-white border-slate-200',
  dark: 'bg-surface-container-lowest border-outline-variant/30',
}

const LIST: Tone = {
  light: 'text-base',
  dark: 'font-code-md text-code-md',
}

const LINK: Tone = {
  light: 'flex items-center min-h-11 py-3 text-slate-700 border-b border-slate-100 hover:text-sky-700 active:text-sky-800',
  dark: 'flex items-center min-h-11 py-3 text-on-surface-variant border-b border-outline-variant/20 hover:text-primary active:text-primary',
}

const WHATSAPP: Tone = {
  light: 'skeuo-button-ghost w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded-xl text-emerald-700 font-semibold',
  dark: 'w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded bg-secondary-container text-on-secondary-container font-semibold hover:bg-secondary',
}

const CTA: Tone = {
  light: 'skeuo-button-primary w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded-xl text-white font-semibold',
  dark: 'w-full inline-flex items-center justify-center gap-space-xs min-h-11 px-space-lg py-3 rounded bg-primary-container text-on-primary-container font-semibold hover:bg-primary hover:text-on-primary',
}

export const MOBILE_MENU_STYLES = { TRIGGER, PANEL, LIST, LINK, WHATSAPP, CTA } as const
