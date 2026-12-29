import { AppIcon, type IconName } from '@/common/icons'
import { SectionHeader } from './SectionHeader'
import { SITE } from '@/config/site'

interface CoveragePoint {
  readonly icon: IconName
  readonly title: string
  readonly description: string
  readonly tag: string
}

const coveragePoints: readonly CoveragePoint[] = [
  {
    icon: 'public',
    title: 'Operação Nacional Remota',
    description: 'Atendemos clientes em todo o Brasil com desenvolvimento ágil, comunicação direta e entregas continuadas sem barreiras geográficas.',
    tag: 'Todo o Brasil',
  },
  {
    icon: 'location_city',
    title: 'Imersão Presencial In Loco',
    description: 'Para mapeamento de processos críticos, auditoria de legados e alinhamento de diretoria, nosso arquiteto se desloca até a sua empresa.',
    tag: 'Sob Demanda',
  },
  {
    icon: 'verified',
    title: 'Empresa Verificada no Google',
    description: 'Atendimento consultivo registrado e verificado. Credibilidade, histórico técnico desde 1996 e conformidade rigorosa com a LGPD.',
    tag: 'Perfil Oficial',
  },
]

export function CoverageSection(): React.JSX.Element {
  return (
    <section className="w-full py-space-lg md:py-space-xl bg-white dark:bg-[#071a2d] border-t border-slate-200 dark:border-outline-variant/40" id="abrangencia">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <SectionHeader
          eyebrow="// Abrangência e Atendimento"
          title="Atendimento Remoto em Todo o Brasil — ou In Loco na Sua Empresa"
          description="Combinamos a agilidade da engenharia remota com a disponibilidade de deslocamento consultivo quando o seu projeto exige alinhamento presencial."
          theme="light"
          tone="secondary"
          maxWidthClass="max-w-3xl"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md lg:gap-space-lg mb-space-lg">
          {coveragePoints.map((point) => (
            <div
              key={point.title}
              className="skeuo-card flex flex-col p-space-md lg:p-space-lg rounded-2xl border border-slate-200/80 dark:border-outline-variant/50 hover:border-sky-300 dark:hover:border-sky-400/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-space-sm">
                <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 flex items-center justify-center text-sky-700 dark:text-sky-300">
                  <AppIcon name={point.icon} className="text-[22px]" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-[#0f3d67] px-2.5 py-1 rounded-full">
                  {point.tag}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 p-space-md rounded-2xl bg-sky-50/70 dark:bg-[#09223b] border border-sky-100 dark:border-outline-variant/50">
          <div className="flex items-center gap-3">
            <AppIcon name="handshake" className="text-sky-700 dark:text-sky-300 text-[24px]" />
            <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
              Precisa de um diagnóstico presencial na sede da sua operação?
            </p>
          </div>
          <a
            href={SITE.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="skeuo-button-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-semibold text-xs tracking-wide"
          >
            <span>Conversar sobre Visita Técnica</span>
            <AppIcon name="arrow_forward" className="text-[16px]" />
          </a>
        </div>
      </div>
    </section>
  )
}
