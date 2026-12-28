import { SITE } from '@/config/site'
import { CADASTRO_BUSINESS_FIELDS } from '@/omni-saude/data/cadastro'
import type { CadastroValues } from './cadastroLeadValidation'

export function buildCadastroWhatsAppUrl(values: CadastroValues): string {
  const lines = CADASTRO_BUSINESS_FIELDS.map((field) => `${field.label}: ${values[field.id].trim()}`).filter(
    (line) => !line.endsWith(': ')
  )
  const text = ['Olá! Acabei de solicitar a integração do meu laboratório ao Omni Saúde.', '', ...lines].join('\n')
  return `${SITE.whatsapp.url}?text=${encodeURIComponent(text)}`
}
