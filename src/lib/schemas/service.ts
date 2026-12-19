import { SITE } from '@/config/site'
import { SCHEMA_IDS, organizationRef } from './constants'

interface ServiceOfferItem {
  readonly name: string
  readonly description: string
}

const OFFERS: readonly ServiceOfferItem[] = [
  {
    name: 'Plataforma Operacional Dedicada',
    description:
      'Sistemas web proprietários sob medida para empresas que atingiram o teto de ferramentas de prateleira, com regras de negócio 100% personalizadas e conformidade LGPD nativa.',
  },
  {
    name: 'Motor de Automação & Eficiência Financeira',
    description:
      'Integração profunda de APIs, gateways (Asaas, bancos), ERPs e rotinas financeiras, eliminando horas manuais e retrabalho.',
  },
  {
    name: 'Migração Segura de Legados (Strangler Pattern)',
    description:
      'Modernização contínua e modular de sistemas antigos com zero interrupção na operação e no faturamento da empresa.',
  },
  {
    name: 'Diagnóstico Técnico-Operacional de Viabilidade',
    description:
      'Sessão consultiva com Arquiteto Sênior para mapeamento de gargalos de software, viabilidade de integrações e desenho de arquitetura de alta escala.',
  },
  {
    name: 'Consultoria e Imersão In Loco',
    description:
      'Atendimento consultivo presencial na sede da empresa do cliente em todo o Brasil para diagnóstico de arquitetura e alinhamento executivo.',
  },
  {
    name: 'Engenharia de APIs e Automação de Gateway Financeiro (Asaas/Bancos)',
    description:
      'Arquitetura, desenvolvimento de endpoints seguros, webhooks com retry idempotente e integração de APIs de pagamento e ERPs.',
  },
  {
    name: 'Auditoria de Código e Arquitetura Preventiva STE-DEV',
    description:
      'Revisão técnica profunda de repositórios, prevenção de débito técnico, modularização rigorosa e conformidade LGPD para desenvolvedores e CTOs.',
  },
]

export function buildProfessionalServiceSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': SCHEMA_IDS.professionalService,
    name: `${SITE.name} — Arquitetura de Software & Modernização Corporativa`,
    url: SITE.domain,
    areaServed: 'BR',
    parentOrganization: organizationRef(),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Ofertas da Omni Sistemas',
      itemListElement: OFFERS.map((offer) => ({
        '@type': 'Offer',
        areaServed: 'BR',
        itemOffered: {
          '@type': 'Service',
          name: offer.name,
          description: offer.description,
        },
      })),
    },
  }
}
