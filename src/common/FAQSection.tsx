import { AppIcon } from '@/common/icons'
import type { FAQItem } from '@/types'
import type { HeaderTheme } from './Header'
import { SectionHeader } from './SectionHeader'

interface FAQSectionProps {
  readonly items: readonly FAQItem[]
  readonly eyebrow?: string
  readonly title?: string
  readonly description?: string
  readonly theme?: HeaderTheme
}

export function FAQSection({
  items,
  eyebrow = '// Perguntas Frequentes',
  title = 'Perguntas Frequentes sobre STE-DEV e Auditoria',
  description = 'Tudo sobre nossa metodologia, processo de auditoria e como iniciar um projeto.',
  theme = 'dark',
}: FAQSectionProps): React.JSX.Element {
  const light = theme === 'light'
  const sectionBg = light ? 'bg-white dark:bg-[#071a2d] border-y border-slate-200 dark:border-outline-variant/40' : ''
  const boxClass = light
    ? 'space-y-px bg-slate-200 dark:bg-outline-variant/40 rounded-2xl overflow-hidden border border-slate-200 dark:border-outline-variant/50'
    : 'space-y-px bg-outline-variant/40 rounded-2xl overflow-hidden border border-outline-variant/50'
  const itemClass = light
    ? 'group bg-white dark:bg-[#09223b] border-b border-slate-200 dark:border-outline-variant/40 last:border-0 open:bg-slate-50 dark:open:bg-[#0b2d4d]'
    : 'group bg-surface-container-low hover:bg-surface-container transition-colors border-b border-outline-variant/40 last:border-0 open:bg-surface-container'
  const summaryText = light
    ? 'text-slate-900 hover:text-slate-700 dark:text-slate-100 dark:hover:text-sky-300'
    : 'text-on-surface hover:text-primary'
  const answerText = light ? 'text-slate-600 dark:text-slate-300' : 'text-on-surface-variant'
  const iconColor = light ? 'text-sky-600 dark:text-sky-300' : 'text-primary'

  return (
    <section className={`w-full py-space-lg md:py-space-xl ${sectionBg}`} id="faq">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          tone="secondary"
          theme={theme}
          maxWidthClass="max-w-2xl"
        />
        <div className={boxClass}>
          {items.map((item, i) => (
            <details key={i} className={itemClass}>
              <summary
                className={`flex items-center justify-between gap-space-sm px-space-md py-space-sm cursor-pointer font-headline-sm text-headline-sm text-left transition-colors select-none ${summaryText}`}
              >
                <h3 className="m-0 font-semibold tracking-tight">{item.question}</h3>
                <AppIcon name="expand_more" className={`text-[20px] transition-transform duration-200 group-open:rotate-180 ${iconColor}`} />
              </summary>
              <div className="px-space-md pb-space-sm">
                <p className={`font-body-md text-body-md leading-relaxed ${answerText}`}>
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
