import { AppIcon } from '@/common/icons'
import { Reveal } from '@/motion/Reveal'
import { SectionHeader } from './SectionHeader'

export function RigorStrip(): JSX.Element {
  return (
    <section className="dark w-full py-space-lg md:py-space-xl bg-[#071a2d] dark:bg-[#051321] dark:border-y dark:border-outline-variant/40" id="rigor">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
            <SectionHeader
              eyebrow="// Rigor Técnico"
              title="Rigor técnico que sustenta resultados de negócio"
              description={
                <>
                  Experiência comprovada desde <strong className="text-white">1996</strong>. Método de
                  engenharia inspirado no rigor aeroespacial, garantindo softwares estáveis que não
                  quebram ao crescer — e que sua equipe consegue operar com tranquilidade.
                </>
              }
              theme="dark"
              tone="primary"
              maxWidthClass="max-w-2xl !mb-0"
            />
            <div className="flex flex-col sm:flex-row lg:flex-col gap-space-sm shrink-0">
              <div className="flex items-center gap-4 px-space-md py-space-sm rounded-xl bg-slate-800 border border-slate-700">
                <span className="text-3xl font-bold text-sky-400 tabular-nums">30</span>
                <span className="text-sm text-slate-300">anos construindo<br />software no Brasil</span>
              </div>
              <a
                href="/metodologia"
                className="skeuo-button-primary inline-flex items-center justify-center gap-2 px-space-md sm:px-space-lg py-3 rounded-xl text-white font-semibold text-center"
              >
                <span>Conheça nossa metodologia técnica</span>
                <AppIcon name="arrow_forward" className="text-[18px]" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
