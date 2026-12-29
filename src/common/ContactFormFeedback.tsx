import { AppIcon } from '@/common/icons'
export const CONTACT_INTEREST_OPTIONS = [
  { value: 'novo-sistema', label: 'Plataforma Operacional Sob Medida' },
  { value: 'integracao-api', label: 'Automação de APIs, Gateways e Finanças' },
  { value: 'modernizar', label: 'Modernização Segura de Legados (Strangler)' },
  { value: 'conversar', label: 'Diagnóstico Direto com o Arquiteto Sênior' },
] as const

export function ContactFormSuccess(): React.JSX.Element {
  return (
    <div className="p-space-lg rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/35 text-center">
      <AppIcon name="check_circle" className="text-emerald-600 dark:text-emerald-400 text-[32px] mb-2 block mx-auto" />
      <h3 className="font-display text-lg font-semibold text-emerald-800 dark:text-emerald-200">Solicitação de Diagnóstico Recebida</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
        Análise preliminar pelo Arquiteto Ronaldo Filardo. Redirecionando para confirmação...
      </p>
    </div>
  )
}
