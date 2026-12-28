'use client'

import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AppIcon } from '@/common/icons'
import { SITE } from '@/config/site'
import { useModalDialog } from '@/hooks/useModalDialog'
import { NAV_LINKS, type NavLink } from './navLinks'
import { COMMERCIAL_CTA, type HeaderCta, type HeaderTheme } from './headerStyles'
import { MOBILE_MENU_STYLES as S } from './mobileMenuStyles'

interface MobileMenuProps {
  readonly links?: readonly NavLink[]
  readonly cta?: HeaderCta
  readonly theme?: HeaderTheme
}

export function MobileMenu({ links = NAV_LINKS, cta = COMMERCIAL_CTA, theme = 'dark' }: MobileMenuProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const close = (): void => setIsOpen(false)
  const dialogRef = useModalDialog<HTMLDivElement>(isOpen, close, triggerRef)

  const dialog = (
    <>
      <div aria-hidden="true" onClick={close} className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-slate-950/40" />
      <div
        ref={dialogRef}
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        className={`lg:hidden fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b shadow-xl ${S.PANEL[theme]}`}
      >
        <nav aria-label="Navegação móvel">
          <ul className={`px-margin-mobile py-space-sm flex flex-col ${S.LIST[theme]}`}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close} className={S.LINK[theme]}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="px-margin-mobile pb-space-md flex flex-col gap-space-xs">
          <a href={SITE.whatsapp.url} target="_blank" rel="noopener noreferrer" onClick={close} className={S.WHATSAPP[theme]}>
            <AppIcon name="chat" className="text-[18px]" />
            <span>WhatsApp</span>
          </a>
          <a href={cta.href} onClick={close} className={S.CTA[theme]}>
            <AppIcon name={cta.icon} className="text-[18px]" />
            <span>{cta.label}</span>
          </a>
        </div>
      </div>
    </>
  )

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        aria-haspopup="dialog"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setIsOpen((current) => !current)}
        className={S.TRIGGER[theme]}
      >
        <AppIcon name={isOpen ? 'close' : 'menu'} />
      </button>
      {isOpen ? createPortal(dialog, document.body) : null}
    </div>
  )
}
