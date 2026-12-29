import type { Metadata } from 'next'
import Link from 'next/link'
import { AppIcon } from '@/common/icons'
import { Header, Footer, ContactSection } from '@/common'
import { ContactChannelsCards } from '@/common/ContactChannelsCards'
import { buildPageMetadata } from '@/lib/metadata'
import { JsonLd } from '@/common/JsonLd'
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/schemas'

const TITLE = `Contato & Diagnóstico de Viabilidade — Omni Sistemas`
const DESCRIPTION =
  'Entre em contato com a Omni Sistemas. Atendimento direto com nosso Arquiteto de Software Sênior com 30 anos de mercado, sem camadas comerciais intermediárias.'

export const metadata: Metadata = buildPageMetadata({ title: TITLE, description: DESCRIPTION, path: '/contact' })

export default function ContactPage(): React.JSX.Element {
  return (
    <div className="bg-[#f8fafc] dark:bg-[#071a2d] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans antialiased">
      <JsonLd data={buildWebPageSchema({ title: TITLE, description: DESCRIPTION, path: '/contact' })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Página Inicial', path: '/' }, { name: 'Contato & Diagnóstico', path: '/contact' }])} />
      <Header theme="light" />
      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin mb-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-sky-600 dark:hover:text-sky-300 transition-colors">Início</Link>
            <span>/</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium">Contato</span>
          </nav>
          <header className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/35 text-emerald-800 dark:text-emerald-200 text-xs font-semibold mb-4">
              <AppIcon name="support_agent" className="text-[16px]" />
              <span>Retorno Técnico em até 24 Horas Úteis</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A192F] dark:text-slate-50 mb-4">
              Canais Oficiais de Contato
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Aqui a sua demanda é tratada diretamente por quem projeta a solução técnica. Sem intermediários, com sigilo operacional e avaliação preliminar de viabilidade sem custos.
            </p>
          </header>
          <ContactChannelsCards />
        </div>
        <ContactSection />
      </main>
      <Footer theme="light" />
    </div>
  )
}
