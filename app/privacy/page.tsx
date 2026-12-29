import type { Metadata } from 'next'
import Link from 'next/link'
import { AppIcon } from '@/common/icons'
import { Header, Footer } from '@/common'
import { SITE } from '@/config/site'
import { PRIVACY_SECTIONS } from '@/data/privacySections'
import { buildPageMetadata } from '@/lib/metadata'
import { JsonLd } from '@/common/JsonLd'
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/schemas'

const TITLE = `Política de Privacidade & LGPD — Omni Sistemas`
const DESCRIPTION =
  'Conheça a Política de Privacidade e o compromisso de conformidade estrita com a LGPD da Omni Sistemas (BE SMART LTDA).'

export const metadata: Metadata = buildPageMetadata({ title: TITLE, description: DESCRIPTION, path: '/privacy' })

const HEADING = 'text-xl font-bold text-[#0A192F] dark:text-slate-100 mb-3'
const LINK = 'text-sky-700 dark:text-sky-300 underline'

export default function PrivacyPage(): React.JSX.Element {
  return (
    <div className="bg-[#f8fafc] dark:bg-[#071a2d] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans antialiased">
      <JsonLd data={buildWebPageSchema({ title: TITLE, description: DESCRIPTION, path: '/privacy' })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Página Inicial', path: '/' }, { name: 'Política de Privacidade', path: '/privacy' }])} />
      <Header theme="light" />
      <main className="flex-1 max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin pt-28 pb-16">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-sky-600 dark:hover:text-sky-300 transition-colors">Início</Link>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium">Privacidade</span>
        </nav>
        <header className="mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#09223b] border border-slate-300 dark:border-outline-variant/60 text-slate-800 dark:text-slate-200 text-xs font-semibold mb-4">
            <AppIcon name="shield_lock" className="text-[16px]" />
            <span>Conformidade Nativa com a Lei Federal nº 13.709/2018 (LGPD)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A192F] dark:text-slate-50 mb-4">
            Política de Privacidade e Governança de Dados
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Última atualização: Novembro de 2026. Esta política estabelece o compromisso inegociável da Omni Sistemas com a privacidade, o sigilo operacional e a proteção integral dos dados de nossos clientes e parceiros.
          </p>
        </header>
        <article className="max-w-4xl bg-white dark:bg-[#09223b] p-6 sm:p-10 rounded-2xl border border-slate-200/80 dark:border-outline-variant/50 shadow-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-8 text-base">
          <section>
            <h2 className={HEADING}>1. Controlador dos Dados</h2>
            <p>
              Os dados pessoais tratados neste sítio eletrônico e em nossos canais de atendimento consultivo são controlados pela empresa <strong>BE SMART LTDA</strong> (nome fantasia <strong>Omni Sistemas</strong>), inscrita no CNPJ/MF sob o nº <strong>55.405.487/0001-84</strong>, com sede em Curitiba, Estado do Paraná, Brasil, e e-mail de contato <a href={`mailto:${SITE.email}`} className={LINK}>{SITE.email}</a>.
            </p>
          </section>
          {PRIVACY_SECTIONS.map((sec) => (
            <section key={sec.title}>
              <h2 className={HEADING}>{sec.title}</h2>
              <p className={sec.bullets ? 'mb-3' : undefined}>{sec.intro}</p>
              {sec.bullets ? (
                <ul className="list-disc pl-6 space-y-2">
                  {sec.bullets.map((bullet) => (
                    <li key={bullet.text}>
                      {bullet.lead ? <strong>{bullet.lead} </strong> : null}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <section>
            <h2 className={HEADING}>7. Encarregado de Proteção de Dados (DPO)</h2>
            <p>
              Para exercer qualquer direito relativo à privacidade ou esclarecer dúvidas sobre o tratamento de dados, o titular pode entrar em contato diretamente com o nosso Encarregado através do e-mail: <a href="mailto:privacidade@omni-sistemas.com" className={`${LINK} font-medium`}>privacidade@omni-sistemas.com</a> (ou pelo e-mail geral <a href={`mailto:${SITE.email}`} className={LINK}>{SITE.email}</a>).
            </p>
          </section>
        </article>
      </main>
      <Footer theme="light" />
    </div>
  )
}
