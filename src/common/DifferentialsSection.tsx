import { DIFFERENTIALS } from '@/data/differentials'
import { SectionHeader } from './SectionHeader'
import { DifferentialCard } from './DifferentialCard'

export function DifferentialsSection(): JSX.Element {
  return (
    <section className="w-full py-space-lg md:py-space-xl bg-white dark:bg-[#071a2d]" id="integracoes">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <SectionHeader
          eyebrow="// Diferenciais & Integrações"
          title="O que faz da Omni Sistemas diferente"
          description="Três pilares de entrega de valor que você não encontra em qualquer fornecedor de software."
          theme="light"
          maxWidthClass="max-w-2xl"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg items-stretch">
          {DIFFERENTIALS.map((item, index) => (
            <DifferentialCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
