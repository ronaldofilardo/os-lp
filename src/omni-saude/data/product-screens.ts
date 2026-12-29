export interface ProductScreenTab {
  readonly id: string
  readonly tabLabel: string
  readonly title: string
  readonly description: string
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
}

export const PARA_VOCE_PRODUCT_SCREENS: readonly ProductScreenTab[] = [
  {
    id: 'timeline',
    tabLabel: 'Timeline familiar',
    title: 'Todos os exames e consultas em linha do tempo',
    description:
      'Filtre por membro da família, acompanhe agendamentos e abra detalhes, arquivos ou envio seguro com um toque.',
    src: '/omni-saude/screen-timeline.webp',
    alt: 'Captura real da tela Minha Timeline do aplicativo OmniSaúde',
    width: 738,
    height: 1318,
  },
  {
    id: 'repositorio',
    tabLabel: 'Repositório de arquivos',
    title: 'Solicitações, autorizações, atestados e laudos juntos',
    description:
      'Busque por evento, profissional ou documento. Anexe arquivos extras quando quiser e mantenha tudo organizado por data.',
    src: '/omni-saude/screen-repositorio.webp',
    alt: 'Captura real da tela Repositório de Arquivos do aplicativo OmniSaúde',
    width: 738,
    height: 1427,
  },
  {
    id: 'familia',
    tabLabel: 'Família e auditoria',
    title: 'Perfis para dependentes com registro transparente',
    description:
      'Cadastre cônjuge, filhos ou pais sem exigir login separado. Cada ação feita em nome de outro membro fica auditada.',
    src: '/omni-saude/screen-familia.webp',
    alt: 'Captura real da tela Família com aviso de auditoria no aplicativo OmniSaúde',
    width: 738,
    height: 1318,
  },
] as const

export const HOME_CAROUSEL_SCREENS: readonly ProductScreenTab[] = [
  ...PARA_VOCE_PRODUCT_SCREENS,
  {
    id: 'lgpd',
    tabLabel: 'Privacidade e LGPD',
    title: 'Controle de privacidade e anonimização no próprio app',
    description:
      'CPF mascarado na rotina e botão direto para exercer o Art. 18 da LGPD quando desejar encerrar ou anonimizar a conta.',
    src: '/omni-saude/screen-lgpd.webp',
    alt: 'Captura real da tela Privacidade e LGPD Art. 18 no aplicativo OmniSaúde',
    width: 738,
    height: 1318,
  },
] as const

export const LABS_PORTAL_SCREENS = [
  {
    id: 'api',
    tabLabel: 'Integração via API (LIS)',
    src: '/omni-saude/portal-envio.webp',
    alt: 'Captura real do Portal de Envio automatizado de laudos via API do OmniSaúde',
    width: 1149,
    height: 897,
  },
  {
    id: 'manual',
    tabLabel: 'Envio manual em lote',
    src: '/omni-saude/envios-lote.webp',
    alt: 'Captura real do painel Envios em lote do portal do emissor OmniSaúde',
    width: 1163,
    height: 863,
  },
] as const
