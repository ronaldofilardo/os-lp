'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  EMPTY_CADASTRO_VALUES,
  cadastroDomId,
  firstCadastroError,
  validateCadastroLead,
  type CadastroErrorKey,
  type CadastroErrors,
  type CadastroValues,
} from '@/omni-saude/lib/cadastroLeadValidation'
import { buildCadastroLeadPayload, submitOmniSaudeLead } from '@/omni-saude/lib/submitOmniSaudeLead'
import type { CadastroFieldId } from '@/omni-saude/data/cadastro'

export type CadastroSubmitState =
  | { readonly status: 'idle' }
  | { readonly status: 'submitting' }
  | { readonly status: 'error'; readonly message: string }
  | { readonly status: 'success' }

export interface CadastroLeadForm {
  readonly values: CadastroValues
  readonly lgpdConsent: boolean
  readonly errors: CadastroErrors
  readonly state: CadastroSubmitState
  readonly updateField: (field: CadastroFieldId, value: string) => void
  readonly updateConsent: (checked: boolean) => void
  readonly submitForm: (event: FormEvent<HTMLFormElement>) => Promise<void>
}

export function useCadastroLeadForm(): CadastroLeadForm {
  const [values, setValues] = useState<CadastroValues>(EMPTY_CADASTRO_VALUES)
  const [lgpdConsent, setLgpdConsent] = useState(false)
  const [errors, setErrors] = useState<CadastroErrors>({})
  const [state, setState] = useState<CadastroSubmitState>({ status: 'idle' })
  const [focusRequest, setFocusRequest] = useState<{ key: CadastroErrorKey; attempt: number } | null>(null)
  const inFlight = useRef(false)

  useEffect(() => {
    if (focusRequest) document.getElementById(cadastroDomId(focusRequest.key))?.focus()
  }, [focusRequest])

  function updateField(field: CadastroFieldId, value: string): void {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function updateConsent(checked: boolean): void {
    setLgpdConsent(checked)
    setErrors((current) => ({ ...current, lgpdConsent: undefined }))
  }

  async function submitForm(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (inFlight.current) return
    const nextErrors = validateCadastroLead(values, lgpdConsent)
    setErrors(nextErrors)
    const firstError = firstCadastroError(nextErrors)
    if (firstError) {
      setFocusRequest((current) => ({ key: firstError, attempt: (current?.attempt ?? 0) + 1 }))
      return
    }
    inFlight.current = true
    setState({ status: 'submitting' })
    const result = await submitOmniSaudeLead(buildCadastroLeadPayload(values))
    inFlight.current = false
    setState(result.ok ? { status: 'success' } : { status: 'error', message: result.error })
  }

  return { values, lgpdConsent, errors, state, updateField, updateConsent, submitForm }
}
