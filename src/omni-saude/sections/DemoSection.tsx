'use client'

import { useState, type FormEvent } from 'react'
import { SITE } from '@/config/site'
import { Reveal } from '@/motion/Reveal'
import { LABS_DEMO_SECTION } from '@/omni-saude/data/labs-integration'

const FIELDS = Object.entries(LABS_DEMO_SECTION.fields)

function buildWhatsAppUrl(values: Record<string, string>): string {
  const lines = FIELDS.map(([key, field]) => `${field.label}: ${values[key] ?? ''}`).filter(
    (line) => !line.endsWith(': ')
  )
  const text = [`Olá! Gostaria de solicitar uma demonstração do OmniSaúde.`, '', ...lines].join('\n')
  return `${SITE.whatsapp.url}?text=${encodeURIComponent(text)}`
}

function getFieldInputType(fieldKey: string): 'email' | 'tel' | 'text' {
  if (fieldKey === 'email') return 'email'
  if (fieldKey === 'phone') return 'tel'
  return 'text'
}

function getFieldAutoComplete(fieldKey: string): string | undefined {
  if (fieldKey === 'name') return 'name'
  if (fieldKey === 'email') return 'email'
  if (fieldKey === 'phone') return 'tel'
  if (fieldKey === 'company') return 'organization'
  return undefined
}

const REQUIRED_FIELDS = new Set(['name', 'email', 'phone', 'company'])

function Field({
  fieldKey,
  label,
  placeholder,
  value,
  onChange,
}: {
  readonly fieldKey: string
  readonly label: string
  readonly placeholder: string
  readonly value: string
  readonly onChange: (next: string) => void
}): React.JSX.Element {
  const id = `demo-${fieldKey}`
  const isMessage = fieldKey === 'message'
  const isRequired = REQUIRED_FIELDS.has(fieldKey)
  const classes = 'skeuo-input w-full px-4 py-3 rounded-xl text-body-md text-slate-900'
  return (
    <div className={`flex flex-col gap-space-xs ${isMessage ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className="font-label-caps text-label-caps uppercase tracking-wider text-slate-500">
        {label}
      </label>
      {isMessage ? (
        <textarea id={id} rows={3} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={classes} />
      ) : (
        <input
          id={id}
          type={getFieldInputType(fieldKey)}
          autoComplete={getFieldAutoComplete(fieldKey)}
          required={isRequired}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={classes}
        />
      )}
    </div>
  )
}

export function DemoSection(): React.JSX.Element {
  const [values, setValues] = useState<Record<string, string>>({})
  const [lgpdConsent, setLgpdConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (!lgpdConsent) {
      setSubmitError('É necessário aceitar o tratamento de dados (LGPD) para enviar.')
      return
    }
    setSubmitError(null)
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/omni-saude/leads', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values['name'] || '',
          email: values['email'] || '',
          phone: values['phone'] || '',
          whatsapp: values['phone'] || '',
          company: values['company'] || '',
          institutionName: values['company'] || '',
          role: values['role'] || undefined,
          volume: values['volume'] || undefined,
          monthlyVolume: values['volume'] || undefined,
          message: values['message'] || undefined,
          lgpdConsent,
        }),
      })
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: string } | null
        setSubmitError(payload?.error ?? 'Não foi possível registrar sua solicitação. Tente novamente.')
        return
      }
      window.open(buildWhatsAppUrl(values), '_blank', 'noopener,noreferrer')
    } catch {
      setSubmitError('Erro de conexão ao registrar sua solicitação. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id={LABS_DEMO_SECTION.anchorId} className="py-12 md:py-16 bg-white border-y border-slate-200">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Reveal className="max-w-2xl mb-space-xl">
          <span className="font-label-caps text-label-caps uppercase tracking-wider text-emerald-700">
            {LABS_DEMO_SECTION.eyebrow}
          </span>
          <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 mt-space-xs">
            {LABS_DEMO_SECTION.title}
          </h2>
          <p className="text-body-md text-slate-600 mt-space-xs">{LABS_DEMO_SECTION.description}</p>
        </Reveal>
        <Reveal>
          <form onSubmit={handleSubmit} className="skeuo-card rounded-2xl p-6 md:p-8 grid sm:grid-cols-2 gap-space-sm">
            {FIELDS.map(([key, field]) => (
              <Field
                key={key}
                fieldKey={key}
                label={field.label}
                placeholder={field.placeholder}
                value={values[key] ?? ''}
                onChange={(next) => setValues((current) => ({ ...current, [key]: next }))}
              />
            ))}
            <label htmlFor="demo-lgpd" className="sm:col-span-2 flex items-start gap-2 py-1 cursor-pointer">
              <input
                id="demo-lgpd"
                type="checkbox"
                checked={lgpdConsent}
                onChange={(e) => setLgpdConsent(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700"
              />
              <span className="text-body-sm text-slate-600 leading-relaxed">
                Autorizo o contato da equipe Omni Saúde e o tratamento dos meus dados conforme a LGPD, apenas para agendar esta demonstração.
              </span>
            </label>
            {submitError ? (
              <div role="alert" className="sm:col-span-2 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                {submitError}
              </div>
            ) : null}
            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-space-sm sm:items-center pt-space-xs">
              <button
                type="submit"
                disabled={isSubmitting}
                className="skeuo-button-emerald inline-flex items-center justify-center gap-space-xs px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Enviando...' : LABS_DEMO_SECTION.submitLabel}</span>
                <span aria-hidden="true" translate="no" className="material-symbols-outlined text-[18px]">chat</span>
              </button>
              <p className="text-body-sm text-slate-500">Abrimos o WhatsApp da equipe com suas respostas já preenchidas.</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
