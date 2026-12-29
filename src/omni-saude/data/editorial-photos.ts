import type { EditorialPhoto } from '@/omni-saude/components/EditorialPhotoFrame'

export const PARA_VOCE_HERO_PHOTO: EditorialPhoto = {
  src: '/omni-saude/familia-mesa.webp',
  alt: 'Filha auxiliando o pai idoso à mesa com exames organizados no celular',
  width: 1200,
  height: 1502,
}

export const PARA_VOCE_PRENATAL_HIGHLIGHT = {
  title: 'Do pré-natal aos cuidados de quem mais precisa',
  description:
    'Acompanhamento de gestação, exames pediátricos ou controle contínuo dos pais idosos: cada etapa fica registrada em ordem cronológica para abrir na sala de espera sem pressa.',
  points: [
    'Histórico separado por membro da família na mesma conta.',
    'Laudos e ultrassons sempre acessíveis sem procurar em mensagens antigas.',
    'Compartilhamento pontual com obstetra, pediatra ou geriatra.',
  ],
  photo: {
    src: '/omni-saude/prenatal-espera.webp',
    alt: 'Casal gestante na sala de espera de obstetrícia consultando exames no celular',
    width: 1200,
    height: 1502,
    caption: 'Sala de espera sem pastas de papel: o histórico completo acompanha cada consulta.',
  } satisfies EditorialPhoto,
} as const

export const LABS_HERO_PHOTO: EditorialPhoto = {
  src: '/omni-saude/lab-bancada.webp',
  alt: 'Profissional de laboratório operando sistema de liberação de laudos na bancada',
  width: 1200,
  height: 1502,
}

export const MEDICOS_CONSULTA_PHOTO: EditorialPhoto = {
  src: '/omni-saude/consulta-tablet.webp',
  alt: 'Médica analisando exame de imagem no tablet junto com paciente idoso no consultório',
  width: 1400,
  height: 788,
  caption: 'Mais tempo olhando para o paciente, menos tempo abrindo portais e arquivos soltos.',
}

export const SEGURANCA_LGPD_HIGHLIGHT = {
  title: 'Direitos da LGPD visíveis dentro do próprio aplicativo',
  description:
    'Privacidade não fica escondida em cláusulas longas. No perfil do usuário, o controle sobre dados pessoais e o direito de anonimização previsto no Art. 18 da LGPD ficam acessíveis diretamente na tela.',
  points: [
    'CPF mascarado na visualização de rotina.',
    'Botão explícito de anonimização de conta conforme Art. 18 da LGPD.',
    'Registros obrigatórios mantidos sem identificação direta do titular.',
  ],
  photo: {
    src: '/omni-saude/screen-lgpd.webp',
    alt: 'Captura real da seção Privacidade e LGPD Art. 18 com botão Anonimizar conta no OmniSaúde',
    width: 738,
    height: 1318,
  } satisfies EditorialPhoto,
} as const
