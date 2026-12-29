import { AppIcon } from '@/common/icons'
import { SITE } from '@/config/site'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'
import { NAV_LINKS, type NavLink } from './navLinks'
import {
  COMMERCIAL_CTA,
  brandClass,
  ctaClass,
  headerShellClass,
  navClass,
  navLinkClass,
  whatsappClass,
  type HeaderCta,
  type HeaderTheme,
} from './headerStyles'

export type { HeaderCta, HeaderTheme } from './headerStyles'

interface HeaderProps {
  readonly links?: readonly NavLink[]
  readonly cta?: HeaderCta
  readonly theme?: HeaderTheme
}

export function Header({ links = NAV_LINKS, cta = COMMERCIAL_CTA, theme = 'dark' }: HeaderProps): JSX.Element {
  return (
    <header className={headerShellClass(theme)}>
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-6 xl:px-margin">
        <div className="h-16 flex items-center justify-between gap-2">
          <a href="/" className="flex items-center gap-space-xs group shrink-0">
            <img
              src="/logo-Omni-Sistema-peq.webp"
              alt="Logo Omni Sistemas"
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-cover shadow-sm group-hover:scale-105 transition-transform"
            />
            <span className={brandClass(theme)}>Omni Sistemas</span>
          </a>
          <nav aria-label="Navegação principal" className={navClass(theme)}>
            {links.map((link) => (
              <a key={link.href} href={link.href} className={navLinkClass(theme)}>{link.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-space-sm shrink-0">
            <a href={SITE.whatsapp.url} target="_blank" rel="noopener noreferrer" className={whatsappClass(theme)}>
              <AppIcon name="chat" className="text-[18px]" />
              <span>WhatsApp</span>
            </a>
            <a href={cta.href} className={ctaClass(theme)}>
              <AppIcon name={cta.icon} className="text-[18px]" />
              <span>{cta.label}</span>
            </a>
            <ThemeToggle />
            <MobileMenu links={links} cta={cta} theme={theme} />
          </div>
        </div>
      </div>
    </header>
  )
}
