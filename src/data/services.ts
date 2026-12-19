import type { ServiceRow } from '@/types'

export const SERVICES_DB: readonly ServiceRow[] = [
  {
    id: 'dev-sob-medida',
    title: 'Plataforma Operacional Dedicada',
    description: 'Softwares e plataformas web sob medida para empresas que superaram o teto de ferramentas de prateleira — sem limite de licenças, modeladas exatamente nas regras do seu negócio.',
    icon: 'rocket_launch',
    tier: 'recommended',
    ctaLabel: 'Agendar Diagnóstico',
  },
  {
    id: 'integracoes',
    title: 'Motor de Automação & Eficiência Financeira',
    description: 'Conecte seu ecossistema a gateways (Asaas, bancos), ERPs e APIs críticas — eliminando dezenas de horas manuais em conferências, conciliações e fechamentos com erros.',
    icon: 'hub',
    tier: 'standard',
    ctaLabel: 'Falar sobre Automação',
  },
  {
    id: 'modernizacao',
    title: 'Migração Segura de Legados (Strangler Pattern)',
    description: 'Transição modular e contínua de sistemas antigos lentos ou instáveis para tecnologias modernas com zero interrupção na sua operação e faturamento diário.',
    icon: 'autorenew',
    tier: 'legacy-repair',
    ctaLabel: 'Modernizar Legado',
  },
] as const
