import type { IconName } from '@/common/icons'
import { OMNISAUDE_APP_LOGIN } from './navigation'

export type CadastroFieldId = 'company' | 'fullName' | 'email' | 'phone'

export interface FormField {
  readonly id: CadastroFieldId
  readonly label: string
  readonly placeholder: string
  readonly type: 'text' | 'email' | 'tel'
  readonly autoComplete: string
}

export interface ProfileChoice {
  readonly title: string
  readonly description: string
  readonly ctaLabel: string
  readonly icon: IconName
}

export const CADASTRO_CONTENT = {
  title: 'Crie sua Conta no Omni Saúde',
  splitSubtitle: 'Você é paciente ou emissor?',
  personalSubtitle: 'Sua conta é criada no app do Omni Saúde.',
  businessSubtitle: 'Preencha os dados da empresa para solicitar acesso.',
} as const

export const CADASTRO_CHOICES: readonly ProfileChoice[] = [
  {
    title: 'Sou Paciente',
    description: 'Quero receber meus exames e laudos diretamente no celular.',
    ctaLabel: 'Começar',
    icon: 'group',
  },
  {
    title: 'Sou Emissor',
    description: 'Represento um laboratório, clínica ou hospital e quero integrar.',
    ctaLabel: 'Quero integrar',
    icon: 'domain',
  },
] as const

export const CADASTRO_PERSONAL = {
  description:
    'O cadastro do paciente acontece no próprio app, com login seguro. Este site não pede nem guarda seus dados pessoais.',
  ctaLabel: 'Criar conta no app',
  href: OMNISAUDE_APP_LOGIN,
} as const

export const CADASTRO_BUSINESS_NOTICE = {
  title: 'Solicitação de Integração',
  description: 'Em até 24 horas úteis nossa equipe entra em contato para agendar uma demonstração.',
} as const

export const CADASTRO_BUSINESS_FIELDS: readonly FormField[] = [
  { id: 'company', label: 'Nome da empresa ou razão social', placeholder: 'Laboratório Exemplo Ltda', type: 'text', autoComplete: 'organization' },
  { id: 'fullName', label: 'Nome do responsável', placeholder: 'Maria Souza', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'E-mail corporativo', placeholder: 'maria@laboratorio.com.br', type: 'email', autoComplete: 'email' },
  { id: 'phone', label: 'Telefone ou WhatsApp com DDD', placeholder: '(11) 99999-9999', type: 'tel', autoComplete: 'tel' },
] as const

export const CADASTRO_REQUIRED_NOTE = 'Todos os campos são obrigatórios.'

export const CADASTRO_LGPD = {
  intro: 'Autorizo o contato da equipe Omni Saúde e o tratamento dos meus dados conforme a LGPD, só para esta solicitação. Li a',
  privacyLabel: 'Política de Privacidade',
  privacyHref: '/omni-saude/politica-de-privacidade.pdf',
  joiner: 'e os',
  termsLabel: 'Termos de Uso',
  termsHref: '/omni-saude/termos-de-uso.pdf',
  missingMessage: 'É necessário aceitar o tratamento de dados (LGPD) para enviar.',
} as const

export const CADASTRO_SUCCESS = {
  title: 'Solicitação recebida',
  description: 'Nossa equipe entra em contato em até 24 horas úteis. Se preferir, fale agora pelo WhatsApp com os seus dados já preenchidos.',
  whatsappLabel: 'Conversar no WhatsApp',
} as const

export const CADASTRO_SUBMIT = {
  businessLabel: 'Solicitar Integração',
  submittingLabel: 'Enviando…',
  backLabel: 'Voltar',
} as const
