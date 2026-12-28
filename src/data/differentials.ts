import type { IconName } from '@/common/icons'

export interface Differential {
  readonly icon: IconName
  readonly eyebrow: string
  readonly title: string
  readonly body: string
  readonly message: string
  readonly bullets: readonly string[]
  readonly accent: 'sky' | 'emerald'
  readonly backdrop: 'api' | 'listening' | 'security'
}

export const DIFFERENTIALS: readonly Differential[] = [
  {
    icon: 'swap_horiz',
    eyebrow: 'Integrações',
    title: 'Conexão com APIs e Meios de Pagamento',
    body: 'Automatização do ciclo financeiro — geração de cobranças (Pix, Boleto, Cartão), notificações automáticas e conciliação em tempo real.',
    message: 'Conectamos sua operação às principais APIs do mercado para eliminar o trabalho manual.',
    bullets: ['Asaas e gateways de pagamento', 'Bancos e ERPs', 'Ferramentas do seu dia a dia'],
    accent: 'sky',
    backdrop: 'api',
  },
  {
    icon: 'hearing',
    eyebrow: 'Escuta Ativa',
    title: 'Diagnóstico Antes de Qualquer Linha de Código',
    body: 'Reuniões e chamadas de alinhamento com a diretoria e a operação para entender o fluxo de trabalho real da empresa.',
    message: 'Não empurramos tecnologias da moda. Desenhamos a arquitetura exata para o tamanho da sua demanda.',
    bullets: ['Reuniões de descoberta sem compromisso', 'Mapeamento de processos reais', 'Proposta clara de escopo e prazos'],
    accent: 'emerald',
    backdrop: 'listening',
  },
  {
    icon: 'shield_lock',
    eyebrow: 'Segurança & LGPD',
    title: 'Privacidade Levada a Sério',
    body: 'Proteção de dados sensíveis de ponta a ponta, controle de acessos e respeito total à privacidade do usuário final.',
    message: 'Seus dados e os dados dos seus clientes protegidos desde o primeiro dia de projeto.',
    bullets: ['Conformidade com a LGPD', 'Controle de acesso por perfil', 'Boas práticas de segurança da informação'],
    accent: 'sky',
    backdrop: 'security',
  },
] as const
