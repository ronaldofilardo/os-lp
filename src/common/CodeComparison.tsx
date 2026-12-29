import { AppIcon } from '@/common/icons'
import { COMPARISON_SAMPLES } from '@/data/codeComparisonData'

const TONE_STYLES = {
  'legacy-ai': {
    card: 'border-error/40',
    header: 'bg-error-container/10 border-error/30',
    text: 'text-error',
    footer: 'border-error/20 bg-error-container/5 text-error',
  },
  'ste-dev': {
    card: 'border-secondary/40',
    header: 'bg-secondary-container/10 border-secondary/30',
    text: 'text-secondary',
    footer: 'border-secondary/20 bg-secondary-container/5 text-secondary',
  },
} as const

export function CodeComparison(): JSX.Element {
  return (
    <section className="w-full py-space-lg md:py-space-xl bg-surface-container-lowest/50 border-t border-outline-variant/30" id="comparacao">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-md md:mb-space-xl">
          <div className="flex flex-col gap-space-xs max-w-2xl">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">// Inspeção de Sintaxe</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Qual a diferença entre código de IA e código STE-DEV?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Compare como o código gerado por IA genérica degrada a base versus a versão refinada sob restrição rígida Omni Sistemas.
            </p>
          </div>
          <span className="font-label-caps text-label-caps px-3 py-1 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant/40 w-fit">
            Exemplo ilustrativo
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
          {COMPARISON_SAMPLES.map((sample) => {
            const tone = TONE_STYLES[sample.id]
            return (
              <div key={sample.id} className={`rounded-lg bg-surface-container-low border ${tone.card} overflow-hidden flex flex-col justify-between`}>
                <div>
                  <div className={`px-space-md py-2.5 border-b ${tone.header} flex items-center justify-between`}>
                    <div className={`flex items-center gap-space-xs ${tone.text} font-code-sm text-code-sm font-semibold`}>
                      <AppIcon name={sample.iconName} className="text-[16px]" />
                      <span>{sample.title}</span>
                    </div>
                    <span className={`font-code-sm text-code-sm ${tone.text}`}>{sample.fileName}</span>
                  </div>
                  <div
                    className="p-space-md font-code-sm text-code-sm max-sm:text-[11px] bg-surface-container-lowest text-on-surface-variant overflow-x-auto leading-relaxed"
                    role="region"
                    aria-label={sample.ariaLabel}
                    tabIndex={0}
                  >
                    <pre className="font-code-sm"><code>{sample.code}</code></pre>
                  </div>
                </div>
                <div className={`p-space-md border-t ${tone.footer} flex flex-col gap-1.5 font-code-sm text-code-sm`}>
                  {sample.notes.map((note) => (
                    <div key={note} className="flex items-center gap-2">
                      <span>{sample.marker}</span>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}