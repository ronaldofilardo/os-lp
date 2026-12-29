export interface PrivacyBullet {
  readonly lead?: string
  readonly text: string
}

export interface PrivacySectionData {
  readonly title: string
  readonly intro: string
  readonly bullets?: readonly PrivacyBullet[]
}

export const PRIVACY_SECTIONS: readonly PrivacySectionData[] = [
  {
    title: '2. Princípios de Engenharia e Coleta Mínima',
    intro: 'A Omni Sistemas adota o princípio de Privacy by Design e Privacy by Default. Coletamos estritamente os dados necessários para o atendimento consultivo e a elaboração de diagnósticos de software:',
    bullets: [
      { lead: 'Dados de Contato Comercial:', text: 'Nome completo, e-mail corporativo, número de telefone/WhatsApp e nome da empresa, fornecidos voluntariamente através de formulários ou mensagens diretas.' },
      { lead: 'Dados Técnicos Operacionais:', text: 'Informações sobre gargalos de sistemas, volumes transacionais e requisitos de integração fornecidos para análise de viabilidade arquitetural.' },
      { lead: 'Registros de Acesso:', text: 'Dados técnicos estritamente necessários para segurança da infraestrutura (endereço IP, carimbo de data/hora), armazenados em conformidade com o Marco Civil da Internet (Lei nº 12.965/2014).' },
    ],
  },
  {
    title: '3. Finalidade e Base Legal do Tratamento',
    intro: 'Todo tratamento de dados fundamenta-se nas bases legais previstas no art. 7º da LGPD:',
    bullets: [
      { lead: 'Procedimentos Preliminares de Contrato (Art. 7º, V):', text: 'Atendimento a solicitações de orçamento, diagnóstico de viabilidade técnica e reuniões de alinhamento.' },
      { lead: 'Cumprimento de Obrigação Legal (Art. 7º, II):', text: 'Guarda de registros de conexão conforme exigido por lei.' },
      { lead: 'Legítimo Interesse (Art. 7º, IX):', text: 'Aperfeiçoamento da segurança cibernética e prevenção a fraudes em nossa infraestrutura.' },
    ],
  },
  {
    title: '4. Não Compartilhamento e Sigilo Absoluto',
    intro: 'A Omni Sistemas jamais comercializa, aluga ou cede dados pessoais a terceiros, corretores de dados ou plataformas de publicidade comportamental. Os dados podem ser processados exclusivamente por provedores de infraestrutura estritamente auditados e vinculados a termos contratuais de confidencialidade (como provedores de computação em nuvem com criptografia de ponta a ponta e gateway transacional Asaas para operações financeiras autorizadas).',
  },
  {
    title: '5. Segurança da Informação e Zero-Trust',
    intro: 'Aplicamos rigorosos controles técnicos de proteção:',
    bullets: [
      { text: 'Criptografia de tráfego com TLS 1.3 (HTTPS mandatório com HSTS ativo);' },
      { text: 'Criptografia de repouso em bancos de dados relacionais e backups (AES-256);' },
      { text: 'Arquitetura Zero-Trust com isolamento rígido entre camadas de persistência e interfaces públicas;' },
      { text: 'Acesso restrito e autenticado por chaves seguras aos registros de leads e diagnósticos.' },
    ],
  },
  {
    title: '6. Direitos do Titular de Dados',
    intro: 'Em estrito cumprimento ao art. 18 da LGPD, o titular possui o direito de solicitar a qualquer momento:',
    bullets: [
      { text: 'Confirmação da existência de tratamento e acesso aos dados;' },
      { text: 'Correção de dados incompletos, inexatos ou desatualizados;' },
      { text: 'Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;' },
      { text: 'Revogação do consentimento concedido anteriormente.' },
    ],
  },
] as const
