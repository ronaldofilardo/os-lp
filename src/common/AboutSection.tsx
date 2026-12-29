import { SITE } from '@/config/site'
import { SectionHeader } from './SectionHeader'

export function AboutSection(): JSX.Element {
  return (
    <section className="w-full py-space-lg md:py-space-xl border-t border-slate-200 dark:border-outline-variant/40 bg-[#f8fafc] dark:bg-[#071a2d]" id="sobre">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <SectionHeader
          eyebrow="// Arquitetura Dedicada de Alto Nível"
          title="Por que grandes decisões de software exigem um Arquiteto Sênior dedicado?"
          description="Na maioria das empresas de desenvolvimento, sua proposta é fechada por um vendedor, gerenciada por burocratas e entregue a programadores iniciantes. Na Omni Sistemas, o modelo é de engenharia boutique."
          theme="light"
          tone="secondary"
          maxWidthClass="max-w-3xl"
        />
        <div className="skeuo-card rounded-2xl p-space-lg md:p-space-xl flex flex-col lg:flex-row gap-space-lg items-start bg-white dark:bg-[#09223b] border border-slate-200 dark:border-outline-variant/50">
          <div className="flex flex-col gap-2 md:w-80 shrink-0">
            <span className="text-xl font-bold text-slate-900 dark:text-slate-100">{SITE.founder.name}</span>
            <span className="text-sm text-sky-700 dark:text-sky-300 font-semibold">{SITE.founder.jobTitle}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Fundação da Omni: {SITE.foundingDate} • Base: Curitiba/PR • Atendimento Nacional</span>
            <div className="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#051321] border border-slate-200/80 dark:border-outline-variant/40 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Ex-Professor Universitário da PUCPR de Metodologia Científica e criador do método proprietário de engenharia preventiva STE-DEV.
            </div>
          </div>
          <div className="flex flex-col gap-space-md flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-sky-50/50 dark:bg-[#0b2d4d] border border-sky-100 dark:border-sky-400/25 flex flex-col gap-1">
                <span className="text-xs font-bold text-sky-900 dark:text-sky-200">Rigor de Engenharia</span>
                <span className="text-xs text-slate-600 dark:text-slate-300">Arquitetura limpa, estável e escalável desde o primeiro commit.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-[#0b2f3a] border border-emerald-100 dark:border-emerald-400/25 flex flex-col gap-1">
                <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">Sem Intermediários</span>
                <span className="text-xs text-slate-600 dark:text-slate-300">Alinhamento direto focado em regras de negócio, margem e ROI.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#051321] border border-slate-200 dark:border-outline-variant/40 flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Código Perene</span>
                <span className="text-xs text-slate-600 dark:text-slate-300">Zero código descartável: sistemas projetados para durar anos com baixo TCO.</span>
              </div>
            </div>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Aqui o seu sistema não é terceirizado para estagiários. Você tem a mente de um especialista sênior modelando pessoalmente os fluxos críticos da sua empresa.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-300 hover:text-sky-800 dark:hover:text-sky-200 transition-colors"
                href="/artigos/sobre-ronaldo-filardo-arquiteto-ste-dev"
              >
                <span>Conhecer a trajetória completa do Arquiteto</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200 transition-colors"
                href="#contato"
              >
                <span>Agendar diagnóstico com Ronaldo</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
