const NEXT_STEPS = [
  'Retorno direto da equipe técnica em até 1 dia útil, sem robô de triagem.',
  'Teste prático com um laudo fictício ou anonimizado gerado pelo seu LIS.',
  'Implantação sem trocar o sistema atual e sem interromper a recepção.',
] as const

export function DemoNextSteps(): React.JSX.Element {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-outline-variant/40 bg-slate-50/80 dark:bg-[#09223b]/70 p-6 flex flex-col gap-space-sm">
      <h3 className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100">
        O que acontece depois do envio
      </h3>
      <ol className="flex flex-col gap-3 list-none m-0 p-0">
        {NEXT_STEPS.map((stepText, stepIndex) => (
          <li key={stepText} className="flex items-start gap-3 text-body-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {stepIndex + 1}
            </span>
            <span>{stepText}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
