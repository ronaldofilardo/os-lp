'use client'

import { useState, type FormEvent } from 'react'
import { SITE } from '@/config/site'
import { LABS_DEMO_SECTION } from '@/omni-saude/data/labs-integration'
import { submitOmniSaudeLead } from '@/omni-saude/lib/submitOmniSaudeLead'

export const DEMO_FIELDS = Object.entries(LABS_DEMO_SECTION.fields)

function buildWhatsAppUrl(values: Record<string, string>): string {
  const lines = DEMO_FIELDS.map(([key, field]) => `${field.label}: ${values[key] ?? ''}`).filter(
    (line) => !line.endsWith(': ')
  )
  const text = ['Olá! Gostaria de solicitar uma demonstração do OmniSaúde.', '', ...lines].join('\n')
  return `${SITE.whatsapp.url}?text=${encodeURIComponent(text)}`
}

export interface DemoLeadFormControl {
  readonly values: Record<string, string>
  readonly lgpdConsent: boolean
  readonly isSubmitting: boolean
  readonly submitError: string | null
  readonly updateField: (fieldKey: string, nextValue: string) => void
  readonly updateConsent: (checked: boolean) => void
  readonly submitDemoForm: (event: FormEvent<HTMLFormElement>) => Promise<void>
}

export function useDemoLeadForm(): DemoLeadFormControl {
  const [values, setValues] = useState<Record<string, string>>({})
  const [lgpdConsent, setLgpdConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const updateField = (fieldKey: string, nextValue: string): void => {
    setValues((current) => ({ ...current, [fieldKey]: nextValue }))
  }

  const updateConsent = (checked: boolean): void => {
    setLgpdConsent(checked)
  }

  async function submitDemoForm(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (!lgpdConsent) {
      setSubmitError('É necessário aceitar o tratamento de dados (LGPD) para enviar.')
      return
    }
    setSubmitError(null)
    setIsSubmitting(true)
    const result = await submitOmniSaudeLead({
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
    })
    setIsSubmitting(false)
    if (!result.ok) {
      setSubmitError(result.error)
      return
    }
    window.open(buildWhatsAppUrl(values), '_blank', 'noopener,noreferrer')
  }

  return { values, lgpdConsent, isSubmitting, submitError, updateField, updateConsent, submitDemoForm }
}
