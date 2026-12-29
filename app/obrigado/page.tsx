import { AppIcon } from '@/common/icons'
import type { Metadata } from 'next'
import { Header, Footer } from '@/common'
import { SITE } from '@/config/site'

export const metadata: Metadata = {
  title: `Diagnóstico de Viabilidade Recebido — ${SITE.name}`,
  description: 'Agradecemos a sua solicitação. O Arquiteto Sênior Ronaldo Filardo analisará a viabilidade técnica e operacional da sua empresa.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage(): React.JSX.Element {
  const whatsappConfirmUrl = `${SITE.whatsapp.url}?text=${encodeURIComponent(
    'Olá, Ronaldo! Acabei de enviar os dados para o diagnóstico de viabilidade no site da Omni Sistemas e gostaria de confirmar o recebimento diretamente com você.'
  )}`

  return (
    <div className="bg-[#f8fafc] dark:bg-[#071a2d] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans antialiased">
      <Header theme="light" />
      <main className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6">
        <div className="max-w-2xl w-full flex flex-col items-center skeuo-card p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#09223b] border border-slate-200 dark:border-outline-variant/50 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mb-5">
            <AppIcon name="verified" className="text-emerald-600 dark:text-emerald-400 text-[36px]" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/60 dark:border-emerald-400/35 text-emerald-800 dark:text-emerald-200 text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span>Diagnóstico de Viabilidade Solicitado</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A192F] dark:text-slate-50 mb-3 text-center">
            Recebemos a sua solicitação com sucesso!
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6 text-center max-w-xl">
            Sua demanda foi encaminhada diretamente para a mesa de{' '}
            <strong className="text-slate-900 dark:text-slate-100 font-semibold">{SITE.founder.name}</strong>, Arquiteto de Software
            com 30 anos de mercado. Aqui não há repasse para vendedores ou camadas burocráticas intermediárias.
          </p>

          {/* Card de Acolhimento Consultivo & Ação WhatsApp */}
          <div className="w-full p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/80 dark:from-[#0b2f3a] dark:via-[#09223b] dark:to-[#0b2d4d] border border-emerald-200/80 dark:border-emerald-400/35 shadow-sm mb-6 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-emerald-900 dark:text-emerald-200 font-bold text-sm sm:text-base">
              <AppIcon name="support_agent" className="text-emerald-600 dark:text-emerald-400 text-[22px]" />
              <span>Acolhimento Consultivo Imediato</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Para priorizar a sua análise na fila de viabilidade e tirar dúvidas preliminares sobre a sua operação, confirme o recebimento diretamente pelo WhatsApp com o nosso Arquiteto.
            </p>
            <a
              href={whatsappConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="skeuo-button-emerald inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-white font-semibold text-sm shadow-md mt-1 hover:brightness-105 transition-[filter,transform,box-shadow]"
            >
              <AppIcon name="chat" className="text-[20px]" />
              <span>Confirmar Recebimento com o Arquiteto no WhatsApp</span>
            </a>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
              Atendimento direto • Sigilo profissional garantido • Resposta prioritária
            </span>
          </div>

          {/* O que acontece agora */}
          <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#051321] border border-slate-200 dark:border-outline-variant/40 text-left text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-8 w-full flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 font-semibold text-sm">
              <AppIcon name="schedule" className="text-[18px] text-sky-700 dark:text-sky-300" />
              <span>Próximas etapas do seu diagnóstico:</span>
            </div>
            <p className="pl-6 relative before:content-['1.'] before:absolute before:left-0 before:font-bold before:text-sky-700 dark:before:text-sky-300">
              <strong>Triagem Técnica e Operacional:</strong> Analisamos os gargalos informados e o alinhamento com a arquitetura ideal.
            </p>
            <p className="pl-6 relative before:content-['2.'] before:absolute before:left-0 before:font-bold before:text-sky-700 dark:before:text-sky-300">
              <strong>Verificação de Viabilidade:</strong> Mapeamos requisitos de integração (APIs, ERPs, gateways), conformidade com LGPD e mitigação de riscos.
            </p>
            <p className="pl-6 relative before:content-['3.'] before:absolute before:left-0 before:font-bold before:text-sky-700 dark:before:text-sky-300">
              <strong>Retorno Consultivo (até 24h úteis):</strong> Agendamos uma conversa executiva de 30 minutos para apresentar a rota recomendada.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <a
              href="/"
              className="skeuo-button-ghost flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-slate-700 dark:text-slate-100 font-semibold text-sm"
            >
              <AppIcon name="arrow_back" className="text-[18px]" />
              <span>Voltar à Página Principal</span>
            </a>
          </div>
        </div>
      </main>
      <Footer theme="light" />
    </div>
  )
}

