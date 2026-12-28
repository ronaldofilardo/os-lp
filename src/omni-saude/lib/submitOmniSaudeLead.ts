import type { CadastroValues } from './cadastroLeadValidation'

export type OmniSaudeLeadSource = 'omni_saude_para_labs' | 'omni_saude_cadastro'

export type SubmitLeadResult = { readonly ok: true } | { readonly ok: false; readonly error: string }

const ENDPOINT = '/api/omni-saude/leads'
const TIMEOUT_MS = 15000
const FALLBACK_ERROR = 'Não foi possível registrar sua solicitação. Tente novamente.'
const NETWORK_ERROR = 'Erro de conexão ao registrar sua solicitação. Tente novamente.'

export function buildCadastroLeadPayload(values: CadastroValues): Record<string, unknown> {
  return {
    fullName: values.fullName,
    email: values.email,
    phone: values.phone,
    whatsapp: values.phone,
    company: values.company,
    institutionName: values.company,
    lgpdConsent: true,
    source: 'omni_saude_cadastro' satisfies OmniSaudeLeadSource,
  }
}

/** Borda de I/O do cadastro (R-04): a UI não chama fetch direto. */
export async function submitOmniSaudeLead(payload: Record<string, unknown>): Promise<SubmitLeadResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (response.ok) return { ok: true }
    const body = (await response.json().catch(() => null)) as { error?: string } | null
    return { ok: false, error: body?.error ?? FALLBACK_ERROR }
  } catch {
    return { ok: false, error: NETWORK_ERROR }
  } finally {
    clearTimeout(timer)
  }
}
