import { AppIcon } from '@/common/icons'
import { Reveal } from '@/motion/Reveal'
import type { Differential } from '@/data/differentials'
import { ApiFlowBackdrop, ListeningBackdrop, SecurityBackdrop } from './DifferentialBackdrops'

const BACKDROPS = { api: ApiFlowBackdrop, listening: ListeningBackdrop, security: SecurityBackdrop } as const

export function DifferentialCard({ item, index }: { readonly item: Differential; readonly index: number }): JSX.Element {
  const sky = item.accent === 'sky'
  const Backdrop = BACKDROPS[item.backdrop]

  return (
    <Reveal delayMs={index * 100} className="h-full">
      <article
        className={`relative overflow-hidden h-full flex flex-col rounded-2xl p-space-lg md:p-space-xl transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 ${
          sky ? 'skeuo-card-sky hover:border-sky-300' : 'skeuo-card-emerald hover:border-emerald-300'
        }`}
      >
        <Backdrop />
        <div className="relative flex items-center gap-3 mb-space-sm">
          <span
            className={`skeuo-chip w-12 h-12 rounded-xl flex items-center justify-center ${
              sky ? 'text-sky-600' : 'text-emerald-700'
            }`}
          >
            <AppIcon name={item.icon} className="text-[24px]" />
          </span>
          <span className={`text-xs font-bold uppercase tracking-wider ${sky ? 'text-sky-700' : 'text-emerald-800'}`}>
            {item.eyebrow}
          </span>
        </div>
        <h3 className="relative text-xl font-semibold text-slate-900 mb-space-xs">{item.title}</h3>
        <p className="relative text-sm text-slate-600 leading-relaxed mb-space-sm">{item.body}</p>
        <ul className="relative flex flex-col gap-2 mb-space-md list-none m-0 p-0">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-sm text-slate-700">
              <AppIcon name="check_circle" className={`text-[16px] mt-0.5 ${sky ? 'text-sky-500' : 'text-emerald-600'}`} />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <p className={`relative mt-auto text-sm font-medium border-t pt-space-sm ${sky ? 'text-sky-800 border-sky-100' : 'text-emerald-800 border-emerald-100'}`}>
          “{item.message}”
        </p>
      </article>
    </Reveal>
  )
}
