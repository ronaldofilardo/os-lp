import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/metadata'
import {
  Header,
  DirectAnswer,
  TechMarquee,
  StatsStrip,
  MethodologySection,
  AuditProcessSection,
  MicroCta,
  AuditTerminal,
  CodeComparison,
  ASDSTE100Section,
  ComplianceSection,
  FAQSection,
  Footer,
} from '@/common'
import { MetodologiaHeroVideo } from '@/common/MetodologiaHeroVideo'
import { NAV_LINKS_METODOLOGIA } from '@/common/navLinks'
import { JsonLd } from '@/common/JsonLd'
import { FAQ_TECHNICAL_DB } from '@/data'
import {
  METODOLOGIA_CTA,
  METODOLOGIA_DESCRIPTION,
  METODOLOGIA_FOOTER_ANCHORS,
  METODOLOGIA_TITLE,
} from '@/data/metodologiaPage'
import { buildTechArticleSchema, buildFaqPageSchema, buildBreadcrumbSchema } from '@/lib/schemas'

export const metadata: Metadata = buildPageMetadata({
  title: METODOLOGIA_TITLE,
  description: METODOLOGIA_DESCRIPTION,
  path: '/metodologia',
  type: 'article',
})

export default function MetodologiaPage(): React.JSX.Element {
  return (
    <div className="bg-background text-on-surface min-h-screen font-sans subpixel-antialiased">
      <JsonLd data={buildTechArticleSchema({ title: METODOLOGIA_TITLE, description: METODOLOGIA_DESCRIPTION, path: '/metodologia' })} />
      <JsonLd data={buildFaqPageSchema(FAQ_TECHNICAL_DB)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Omni Sistemas', path: '/' },
          { name: 'Metodologia STE-DEV', path: '/metodologia' },
        ])}
      />
      <div className="scroll-progress" aria-hidden="true" />
      <Header links={NAV_LINKS_METODOLOGIA} cta={METODOLOGIA_CTA} />
      <main>
        <section className="w-full pt-24 pb-space-md" id="topo">
          <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              <div className="lg:col-span-6 flex flex-col gap-space-md">
                <nav aria-label="Breadcrumb" className="font-code-sm text-code-sm text-on-surface-variant">
                  <Link href="/" className="hover:text-primary transition-colors">Omni Sistemas</Link>
                  <span aria-hidden="true"> / </span>
                  <span>Metodologia STE-DEV</span>
                </nav>
                <header>
                  <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
                    // Documentação Técnica STE-DEV
                  </span>
                  <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface font-bold tracking-tight mt-space-xs">
                    Metodologia STE-DEV
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm">
                    O framework de engenharia preventiva da Omni Sistemas, inspirado na norma aeroespacial ASD-STE100. Aqui estão os pilares, o protocolo de auditoria e a matriz de conformidade que sustentam softwares estáveis em ambientes de missão crítica.
                  </p>
                </header>
                <DirectAnswer compact />
              </div>
              <div className="lg:col-span-6">
                <MetodologiaHeroVideo />
              </div>
            </div>
          </div>
        </section>
        <TechMarquee />
        <StatsStrip />
        <MethodologySection />
        <AuditProcessSection />
        <MicroCta label="Quer os 4 pilares aplicados ao seu projeto?" formHref="/#contato" />
        <AuditTerminal />
        <CodeComparison />
        <ASDSTE100Section />
        <ComplianceSection />
        <FAQSection
          items={FAQ_TECHNICAL_DB}
          eyebrow="// FAQ Técnico"
          title="Perguntas Frequentes sobre STE-DEV e Auditoria"
          description="Tudo sobre nossa metodologia, processo de auditoria e engenharia preventiva."
        />
      </main>
      <Footer anchors={METODOLOGIA_FOOTER_ANCHORS} />
    </div>
  )
}
