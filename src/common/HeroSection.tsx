import { AppIcon } from '@/common/icons'
import { Rise } from '@/motion/Rise'
import { SITE } from '@/config/site'
import { HeroBackdrop } from './HeroBackdrop'
import { BusinessPanel } from './BusinessPanel'

export function HeroSection(): JSX.Element {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-sky-50 via-white to-[#f8fafc] dark:from-[#051321] dark:via-[#071a2d] dark:to-[#071a2d] pt-0 pb-0 lg:pt-36 lg:pb-24" id="hero">
      <HeroBackdrop />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{ backgroundImage: 'radial-gradient(#cbd5e1 0.75px, transparent 0.75px)', backgroundSize: '26px 26px' }}
        aria-hidden="true"
      />
      <div className="relative max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl lg:gap-space-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-md relative z-10">
            <Rise>
              <p className="skeuo-chip inline-flex items-center px-3.5 py-1.5 rounded-full w-fit text-sm font-medium text-emerald-900 dark:text-emerald-200">
                Arquitetura de software e modernização corporativa
              </p>
            </Rise>
            <Rise delayMs={100}>
              <h1 className="font-display text-3xl md:text-4xl lg:text-[48px] lg:leading-[54px] font-bold tracking-tight text-[var(--text-primary)] dark:text-[var(--text-on-surface)] break-words min-w-0">
                Sistemas Sob Medida: substitua processos manuais e softwares lentos por plataformas que escalam a sua operação.
              </h1>
            </Rise>
            <Rise delayMs={200}>
              <p className="text-lg font-normal text-[#1A1A1A] dark:text-slate-200 max-w-xl leading-relaxed">
                Substituímos processos manuais e softwares lentos por plataformas dedicadas, integrações
                bancárias e ERPs com LGPD nativa e acompanhamento direto de um arquiteto com 30 anos de mercado.
              </p>
            </Rise>
            <Rise delayMs={300}>
              <div className="flex flex-col gap-2 pt-space-xs">
                <div className="flex flex-wrap items-center gap-space-md">
                  <a
                    className="skeuo-button-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl text-white font-semibold text-center"
                    href="#contato"
                  >
                    <AppIcon name="assignment" className="text-[20px]" />
                    <span>Agendar Diagnóstico de Viabilidade (Sem Custo)</span>
                  </a>
                  <a
                    className="skeuo-button-ghost w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl text-[#0A192F] dark:text-slate-100 font-semibold text-center"
                    href="#como-trabalhamos"
                  >
                    <AppIcon name="route" className="text-[18px]" />
                    <span>Entenda Como Trabalhamos</span>
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <span>Resposta técnica em até 24h úteis</span>
                  <span>Sem intermediários comerciais</span>
                  <span>Diagnóstico preliminar sem custo</span>
                </div>
              </div>
            </Rise>
            <Rise delayMs={400}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm font-medium text-[#1A1A1A] dark:text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="verified" className="text-[16px] text-emerald-600 dark:text-emerald-400" />
                  30 anos de engenharia corporativa
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="person_check" className="text-[16px] text-sky-700 dark:text-sky-300" />
                  Arquitetura Dedicada: Sem repasse para terceiros
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="security" className="text-[16px] text-sky-700 dark:text-sky-300" />
                  Conformidade Nativa: LGPD e sigilo contratual
                </span>
              </div>
            </Rise>
            <Rise delayMs={450}>
              <a
                href={SITE.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-fit text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:text-emerald-950 dark:hover:text-emerald-200 transition-colors"
              >
                <AppIcon name="chat" className="text-[18px]" />
                <span>Falar com nosso Arquiteto no WhatsApp: {SITE.whatsapp.display}</span>
              </a>
            </Rise>
          </div>
          <Rise delayMs={250} className="lg:col-span-5">
            <BusinessPanel />
          </Rise>
        </div>
      </div>
    </section>
  )
}
