export const CONTACT_INTEREST_OPTIONS = [
  { value: 'novo-sistema', label: 'Plataforma Operacional Sob Medida' },
  { value: 'integracao-api', label: 'Automação de APIs, Gateways e Finanças' },
  { value: 'modernizar', label: 'Modernização Segura de Legados (Strangler)' },
  { value: 'conversar', label: 'Diagnóstico Direto com o Arquiteto Sênior' },
] as const

export function ContactFormSuccess(): React.JSX.Element {
  return (
    <div className="p-space-lg rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
      <span aria-hidden="true" translate="no" className="material-symbols-outlined text-emerald-600 text-[32px] mb-2 block">
        check_circle
      </span>
      <h3 className="font-display text-lg font-semibold text-emerald-800">Solicitação de Diagnóstico Recebida</h3>
      <p className="text-sm text-slate-600 mt-1">
        Análise preliminar pelo Arquiteto Ronaldo Filardo. Redirecionando para confirmação...
      </p>
    </div>
  )
}
