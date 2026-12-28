import { describe, it, expect } from 'vitest'
import { EMPTY_CADASTRO_VALUES, firstCadastroError, validateCadastroLead } from './cadastroLeadValidation'

const VALID_VALUES = {
  company: 'Laboratório Dias',
  fullName: 'Roberto Dias',
  email: 'roberto@labdias.com.br',
  phone: '(41) 97777-6666',
}

describe('validateCadastroLead', () => {
  it('reports every field error together with the missing LGPD consent', () => {
    const errors = validateCadastroLead(EMPTY_CADASTRO_VALUES, false)
    expect(Object.keys(errors).sort()).toEqual(['company', 'email', 'fullName', 'lgpdConsent', 'phone'])
  })

  it('reports the phone rule when the number has no area code', () => {
    const errors = validateCadastroLead({ ...VALID_VALUES, phone: '9999-9999' }, true)
    expect(errors.phone).toBe('Telefone ou WhatsApp deve conter DDD e pelo menos 10 dígitos.')
  })

  it('accepts complete values with consent', () => {
    expect(validateCadastroLead(VALID_VALUES, true)).toEqual({})
  })

  it('picks the first invalid key in form order', () => {
    expect(firstCadastroError({ phone: 'x', lgpdConsent: 'y' })).toBe('phone')
  })
})
