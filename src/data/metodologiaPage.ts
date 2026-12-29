import { SITE } from '@/config/site'
import type { NavLink } from '@/common/navLinks'

export const METODOLOGIA_TITLE = `Metodologia STE-DEV — ${SITE.name}`
export const METODOLOGIA_DESCRIPTION =
  'Framework STE-DEV: engenharia preventiva inspirada na ASD-STE100, com módulos de até 100 linhas, auditoria em 4 etapas e conformidade crítica.'

export const METODOLOGIA_CTA = {
  label: 'Falar sobre meu projeto',
  href: '/#contato',
  icon: 'chat',
} as const

export const METODOLOGIA_FOOTER_ANCHORS: readonly NavLink[] = [
  { href: '#metodologia', label: '// 01. Metodologia STE-DEV' },
  { href: '#auditoria-processo', label: '// 02. Processo de Auditoria' },
  { href: '#asd-ste100', label: '// 03. Norma ASD-STE100' },
  { href: '#conformidade', label: '// 04. Matriz de Conformidade' },
  { href: '/#projetos', label: '// 05. Projetos' },
] as const
