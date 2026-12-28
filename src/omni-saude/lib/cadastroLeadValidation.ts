import { omniSaudeLeadSchema } from './omniSaudeLeadSchema'
import { CADASTRO_BUSINESS_FIELDS, CADASTRO_LGPD, type CadastroFieldId } from '@/omni-saude/data/cadastro'

export type CadastroValues = Record<CadastroFieldId, string>
export type CadastroErrorKey = CadastroFieldId | 'lgpdConsent'
export type CadastroErrors = Partial<Record<CadastroErrorKey, string | undefined>>

export const CADASTRO_ERROR_ORDER: readonly CadastroErrorKey[] = [
  ...CADASTRO_BUSINESS_FIELDS.map((field) => field.id),
  'lgpdConsent',
]

export const EMPTY_CADASTRO_VALUES: CadastroValues = { company: '', fullName: '', email: '', phone: '' }

const KNOWN_FIELDS = new Set<string>(CADASTRO_BUSINESS_FIELDS.map((field) => field.id))

/**
 * Valida os campos com o mesmo schema do servidor.
 * O LGPD é validado à parte: no Zod 3, `z.literal(true)` com `false` aborta o parse
 * e esconderia os erros de telefone e empresa (refine de objeto).
 */
export function validateCadastroLead(values: CadastroValues, lgpdConsent: boolean): CadastroErrors {
  const errors: CadastroErrors = {}
  const parsed = omniSaudeLeadSchema.safeParse({ ...values, lgpdConsent: true })
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? '')
      if (KNOWN_FIELDS.has(key) && !errors[key as CadastroFieldId]) {
        errors[key as CadastroFieldId] = issue.message
      }
    }
  }
  if (!lgpdConsent) errors.lgpdConsent = CADASTRO_LGPD.missingMessage
  return errors
}

export function firstCadastroError(errors: CadastroErrors): CadastroErrorKey | null {
  return CADASTRO_ERROR_ORDER.find((key) => Boolean(errors[key])) ?? null
}

export function cadastroDomId(key: CadastroErrorKey): string {
  return `cad-${key}`
}
