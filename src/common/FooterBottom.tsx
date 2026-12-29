interface FooterBottomProps {
  readonly light: boolean
  readonly muted: string
  readonly linkHover: string
}

export function FooterBottom({ light, muted, linkHover }: FooterBottomProps): React.JSX.Element {
  const divider = light ? 'border-slate-100 dark:border-outline-variant/25' : 'border-outline-variant/25'
  const quoteText = light ? 'text-slate-600 dark:text-slate-300' : 'text-on-surface-variant'
  const refText = light ? 'text-slate-500 dark:text-slate-400' : 'text-on-surface-variant/80'

  return (
    <>
      <div className={`pt-space-md pb-space-sm border-b ${divider} text-center`}>
        <p className={`font-sans text-xs ${quoteText} max-w-3xl mx-auto leading-relaxed select-text tracking-normal`}>
          “Mas em todas essas coisas somos mais que vencedores por meio daquele que nos amou. Pois estou convencido de que nem a morte, nem a vida, nem os anjos, nem os demônios, nem o presente, nem o futuro, nem poderes, nem altura, nem profundidade, nem ninguém em toda a criação será capaz de nos separar do amor de Deus que está em Cristo Jesus, o nosso Senhor”.{' '}
          <span className={`font-sans text-[11px] ${refText} ml-1`}>Rm 8:37-39 NVI</span>
        </p>
      </div>

      <div className={`pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-xs ${muted}`}>
        <span>© 2026 Omni Sistemas — BE SMART LTDA, CNPJ 55.405.487/0001-84</span>
        <div className="flex flex-wrap items-center justify-center gap-space-md">
          <a href="/artigos" className={`${linkHover} transition-colors`}>Artigos</a>
          <a href="/conhecimento" className={`${linkHover} transition-colors`}>Conhecimento</a>
          <a href="/about" className={`${linkHover} transition-colors`}>Sobre</a>
          <a href="/contact" className={`${linkHover} transition-colors`}>Contato</a>
          <a href="/privacy" className={`${linkHover} transition-colors`}>Privacidade</a>
          <a
            href="https://github.com/ronaldofilardo"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkHover} transition-colors`}
          >
            GitHub
          </a>
        </div>
      </div>
    </>
  )
}
