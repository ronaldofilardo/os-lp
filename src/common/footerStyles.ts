import type { HeaderTheme } from './headerStyles'
import type { NavLink } from './navLinks'

export const HOME_ANCHORS: readonly NavLink[] = [
  { href: '#servicos', label: 'Soluções' },
  { href: '#como-trabalhamos', label: 'Como Trabalhamos' },
  { href: '#integracoes', label: 'Integrações' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre', label: 'Sobre a Omni Sistemas' },
] as const

export const LINKS_INSTITUTIONAL: readonly NavLink[] = [
  { href: '/about', label: 'Sobre a Empresa' },
  { href: '/metodologia', label: 'Metodologia STE-DEV' },
  { href: '/artigos', label: 'Artigos' },
  { href: '/conhecimento', label: 'Base de Conhecimento' },
  { href: '/privacy', label: 'Privacidade & LGPD' },
] as const

export interface FooterStyleSet {
  readonly wrap: string
  readonly brand: string
  readonly muted: string
  readonly linkHover: string
  readonly contactHover: string
  readonly border: string
  readonly listClass: string
  readonly labelClass: string
  readonly badgeText: string
  readonly mailIcon: string
  readonly legalCard: string
}

export function resolveFooterStyles(theme: HeaderTheme): FooterStyleSet {
  if (theme === 'light') {
    return {
      wrap: 'w-full bg-white dark:bg-[#051321] border-t border-slate-200 dark:border-outline-variant/40 py-space-lg md:py-space-xl',
      brand: 'text-slate-900 dark:text-slate-100',
      muted: 'text-slate-600 dark:text-slate-300',
      linkHover: 'hover:text-sky-700 dark:hover:text-sky-300',
      contactHover: 'hover:text-emerald-700 dark:hover:text-emerald-300',
      border: 'border-slate-100 dark:border-outline-variant/30',
      listClass: 'flex flex-col gap-space-xs text-sm',
      labelClass: 'text-xs font-semibold text-slate-500 dark:text-slate-400',
      badgeText: 'text-emerald-700 dark:text-emerald-300',
      mailIcon: 'text-sky-600 dark:text-sky-300',
      legalCard: 'bg-slate-50 border-slate-200 dark:bg-[#09223b] dark:border-outline-variant/40',
    }
  }
  return {
    wrap: 'w-full bg-surface-container-lowest border-t border-outline-variant/40 py-space-lg md:py-space-xl',
    brand: 'text-on-surface',
    muted: 'text-on-surface-variant',
    linkHover: 'hover:text-primary',
    contactHover: 'hover:text-secondary',
    border: 'border-outline-variant/30',
    listClass: 'flex flex-col gap-space-xs text-code-md font-mono',
    labelClass: 'text-xs font-semibold text-on-surface-variant',
    badgeText: 'text-secondary',
    mailIcon: 'text-primary',
    legalCard: 'bg-surface-container-low/70 border-outline-variant/40',
  }
}
