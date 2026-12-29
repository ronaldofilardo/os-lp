import { AppIcon } from '@/common/icons'
import { SITE } from '@/config/site'
import type { NavLink } from './navLinks'
import type { HeaderTheme } from './Header'
import { FooterBottom } from './FooterBottom'
import { HOME_ANCHORS, LINKS_INSTITUTIONAL, resolveFooterStyles } from './footerStyles'

interface FooterProps {
  readonly anchors?: readonly NavLink[]
  readonly theme?: HeaderTheme
  readonly legalLinks?: readonly NavLink[]
}

export function Footer({ anchors = HOME_ANCHORS, theme = 'dark', legalLinks }: FooterProps): JSX.Element {
  const styles = resolveFooterStyles(theme)

  return (
    <footer className={styles.wrap}>
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-space-lg md:gap-space-xl pb-space-lg border-b ${styles.border}`}>
          <div className="md:col-span-5 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <img src="/logo-Omni-Sistema-peq.webp" alt="Omni Sistemas" width={36} height={36} className="h-9 w-9 rounded-md object-cover shadow-sm" />
              <span className={`font-display text-headline-sm ${styles.brand} font-semibold`}>Omni Sistemas</span>
            </div>
            <p className={`text-sm ${styles.muted} max-w-sm leading-relaxed`}>
              Sistemas sob medida e automação inteligente para empresas que precisam eliminar gargalos operacionais. Desenvolvimento, integrações e modernização de legados.
            </p>
            <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${styles.badgeText}`}>
              <span className="inline-flex items-center gap-space-xs">
                <AppIcon name="verified" className="text-[16px]" />
                <span>Desde 1996</span>
              </span>
              <span>Atendimento direto com quem projeta</span>
            </div>
            <div className="flex flex-col gap-1 mt-1">
              <a href={SITE.whatsapp.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-space-xs w-fit text-sm ${styles.brand} ${styles.contactHover} transition-colors`}>
                <AppIcon name="chat" className="text-[16px]" />
                <span>WhatsApp {SITE.whatsapp.display}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className={`inline-flex items-center gap-space-xs w-fit text-sm ${styles.brand} ${styles.linkHover} transition-colors`}>
                <AppIcon name="mail" className={`text-[16px] ${styles.mailIcon}`} />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-space-xs">
            <span className={styles.labelClass}>Navegação</span>
            <div className={styles.listClass}>
              {anchors.map((link) => (
                <a key={link.href} className={`${styles.muted} ${styles.linkHover} transition-colors`} href={link.href}>{link.label}</a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3 flex flex-col gap-space-xs">
            <span className={styles.labelClass}>Institucional</span>
            <div className={styles.listClass}>
              {LINKS_INSTITUTIONAL.map((link) => (
                <a key={link.href} className={`${styles.muted} ${styles.linkHover} transition-colors`} href={link.href}>{link.label}</a>
              ))}
              {legalLinks?.map((link) => (
                <a key={link.href} className={`${styles.muted} ${styles.linkHover} transition-colors`} href={link.href} target={link.href.endsWith('.pdf') ? '_blank' : undefined} rel={link.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}>
                  {link.label}
                </a>
              ))}
            </div>
            <div className={`p-space-sm rounded-xl mt-2 border ${styles.legalCard}`}>
              <span className={`text-xs ${styles.muted} leading-relaxed block`}>
                A Omni Sistemas faz parte da <strong className={`${styles.brand} font-medium`}>BE SMART LTDA</strong> — CNPJ 55.405.487/0001-84
              </span>
            </div>
          </div>
        </div>
        <FooterBottom light={theme === 'light'} muted={styles.muted} linkHover={styles.linkHover} />
      </div>
    </footer>
  )
}
