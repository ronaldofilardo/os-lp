'use client'

import { AppIcon } from '@/common/icons'
import { Reveal } from '@/motion/Reveal'
import { LABS_DEMO_SECTION } from '@/omni-saude/data/labs-integration'
import { DEMO_FIELDS, useDemoLeadForm } from '@/omni-saude/hooks/useDemoLeadForm'
import { DemoField } from './DemoField'
import { DemoNextSteps } from './DemoNextSteps'

export function DemoSection(): React.JSX.Element {
  const form = useDemoLeadForm()

  return (
    <section id={LABS_DEMO_SECTION.anchorId} className="py-12 md:py-16 bg-white dark:bg-[#071a2d] border-y border-slate-200 dark:border-outline-variant/40">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Reveal className="max-w-2xl mb-space-xl">
          <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
            {LABS_DEMO_SECTION.title}
          </h2>
          <p className="text-body-md text-slate-600 dark:text-slate-300 mt-space-xs">{LABS_DEMO_SECTION.description}</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-8">
            <form onSubmit={form.submitDemoForm} className="skeuo-card rounded-2xl p-6 md:p-8 grid sm:grid-cols-2 gap-space-sm">
            {DEMO_FIELDS.map(([key, field]) => (
              <DemoField
                key={key}
                fieldKey={key}
                label={field.label}
                placeholder={field.placeholder}
                value={form.values[key] ?? ''}
                onChange={(nextValue) => form.updateField(key, nextValue)}
              />
            ))}
            <label htmlFor="demo-lgpd" className="sm:col-span-2 flex items-start gap-2 py-1 cursor-pointer">
              <input
                id="demo-lgpd"
                type="checkbox"
                checked={form.lgpdConsent}
                onChange={(event) => form.updateConsent(event.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700"
              />
              <span className="text-body-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Autorizo o contato da equipe Omni Saúde e o tratamento dos meus dados conforme a LGPD, apenas para agendar esta demonstração.
              </span>
            </label>
            {form.submitError ? (
              <div role="alert" className="sm:col-span-2 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-400/40 text-rose-700 dark:text-rose-200 text-sm">
                {form.submitError}
              </div>
            ) : null}
            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-space-sm sm:items-center pt-space-xs">
              <button
                type="submit"
                disabled={form.isSubmitting}
                className="skeuo-button-emerald inline-flex items-center justify-center gap-space-xs px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{form.isSubmitting ? 'Enviando...' : LABS_DEMO_SECTION.submitLabel}</span>
                <AppIcon name="chat" className="text-[18px]" />
              </button>
              <p className="text-body-sm text-slate-500 dark:text-slate-400">Abrimos o WhatsApp da equipe com suas respostas já preenchidas.</p>
            </div>
          </form>
          </Reveal>
          <Reveal delayMs={100} className="lg:col-span-4">
            <DemoNextSteps />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
