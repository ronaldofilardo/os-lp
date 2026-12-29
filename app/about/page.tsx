import type { Metadata } from 'next'
import Link from 'next/link'
import { AppIcon } from '@/common/icons'
import { Header, Footer } from '@/common'
import { CompanyRegistrySidebar } from '@/common/CompanyRegistrySidebar'
import { buildPageMetadata } from '@/lib/metadata'
import { JsonLd } from '@/common/JsonLd'
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/schemas'

const TITLE = `Sobre a Omni Sistemas — 30 Anos de Engenharia de Software`
const DESCRIPTION =
  'Conheça a Omni Sistemas: desde 1996 sob liderança de Ronaldo Filardo, unindo rigor científico, norma ASD-STE100 e sistemas corporativos de alta escala.'

export const metadata: Metadata = buildPageMetadata({ title: TITLE, description: DESCRIPTION, path: '/about' })

const CARD = 'bg-white dark:bg-[#09223b] p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-outline-variant/50 shadow-sm'
const HEADING = 'text-2xl font-bold text-[#0A192F] dark:text-slate-100 mb-4'

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="bg-[#f8fafc] dark:bg-[#071a2d] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans antialiased">
      <JsonLd data={buildWebPageSchema({ title: TITLE, description: DESCRIPTION, path: '/about' })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Página Inicial', path: '/' }, { name: 'Sobre a Empresa', path: '/about' }])} />
      <Header theme="light" />
      <main className="flex-1 max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin pt-28 pb-16">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-sky-600 dark:hover:text-sky-300 transition-colors">Início</Link>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium">Sobre</span>
        </nav>
        <header className="mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-400/35 text-sky-800 dark:text-sky-200 text-xs font-semibold mb-4">
            <AppIcon name="verified" className="text-[16px]" />
            <span>Desde 1996 • Três Décadas de Engenharia Contínua</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A192F] dark:text-slate-50 mb-4">
            Sobre a Omni Sistemas
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Uma softhouse boutique de engenharia de software preventiva, especializada em plataformas sob medida, automação profunda de APIs e modernização segura de legados corporativos.
          </p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <section className="lg:col-span-8 flex flex-col gap-8 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
            <div className={CARD}>
              <h2 className={HEADING}>1. Origem e Fundação em 1996</h2>
              <p className="mb-4">
                A gênese da Omni Sistemas ocorreu em 1996, quando seu fundador, Ronaldo Domingues Filardo, desenvolveu o software pioneiro ANTHROPO em VBA para Microsoft Excel, acumulando mais de 50.000 avaliações clínicas e físicas processadas. Esse projeto inicial estabeleceu um princípio inegociável mantido por 30 anos: o código de missão crítica deve operar com modelos matemáticos determinísticos e validações formais.
              </p>
              <p>
                Ao longo de três décadas ininterruptas de evolução tecnológica, a softhouse atravessou todos os grandes ciclos de transformação da computação comercial — desde planilhas programáveis nos anos 90, transição para a web corporativa nos anos 2000, arquiteturas distribuídas e blockchain, até a atualidade com agentes de inteligência artificial.
              </p>
            </div>
            <div className={CARD}>
              <h2 className={HEADING}>2. Liderança Técnica e Rigor Científico</h2>
              <p className="mb-4">
                A liderança da empresa é exercida diretamente por <strong>Ronaldo Domingues Filardo</strong>, Arquiteto Sênior de Software Corporativo. Diferente de consultorias empíricas, a fundamentação técnica da Omni Sistemas advém de uma sólida carreira acadêmica:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li><strong>Ex-Professor Universitário da PUCPR:</strong> Atuação por anos lecionando Metodologia de Pesquisa Científica em cursos de graduação e especialização.</li>
                <li><strong>Autor de Livro Didático Acadêmico:</strong> Obra <em>&ldquo;Metodologia de Pesquisa Científica: fundamentos, princípios e processos&rdquo;</em>, publicada nacionalmente pela Editora Intersaberes.</li>
                <li><strong>Pesquisador de Doutoramento em Portugal:</strong> Investigação em ambiente universitário europeu sobre validação de invariantes e processos formais de estruturação do conhecimento.</li>
              </ul>
              <p>
                Essa matriz científica é a origem da <strong>metodologia STE-DEV</strong>, framework proprietário que transpõe a norma aeroespacial ASD-STE100 para o código-fonte, impondo módulos de até 100 linhas, tipagem forte sem <code>any</code> e isolamento estrito entre persistência e visualização.
              </p>
            </div>
            <div className={CARD}>
              <h2 className={HEADING}>3. Plataformas em Produção e Diferenciais</h2>
              <p className="mb-4">
                A Omni Sistemas mantém softwares complexos em produção ativa em setores regulados, incluindo:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Omni Saúde:</strong> Plataforma de emissão e gestão de laudos laboratoriais e médicos com conformidade estrita à LGPD.</li>
                <li><strong>QWork:</strong> Riscos psicossociais e NR-1, com emissão automatizada de laudos pela metodologia COPSOQ III.</li>
                <li><strong>LWOS (em desenvolvimento):</strong> Plataforma de gestão patrimonial e de investimentos para famílias de alto patrimônio.</li>
                <li><strong>Integrações Asaas &amp; Bancárias:</strong> Automação completa do ciclo de cobrança via Pix, boleto e conciliação em tempo real.</li>
              </ul>
            </div>
          </section>
          <CompanyRegistrySidebar />
        </div>
      </main>
      <Footer theme="light" />
    </div>
  )
}
