import { AppIcon } from '@/common/icons'
import { SITE } from '@/config/site'

const CARD = 'bg-white dark:bg-[#09223b] p-6 rounded-2xl border border-slate-200 dark:border-outline-variant/50 shadow-sm flex flex-col justify-between'

export function ContactChannelsCards(): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div className={CARD}>
        <div>
          <AppIcon name="chat" className="text-3xl text-emerald-600 dark:text-emerald-400 mb-3" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">WhatsApp Oficial</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mb-4">Canal direto para triagem rápida e alinhamento de escopo.</p>
        </div>
        <a
          href={SITE.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="skeuo-button-emerald inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold"
        >
          <span>Conversar no WhatsApp</span>
        </a>
      </div>

      <div className={CARD}>
        <div>
          <AppIcon name="mail" className="text-3xl text-sky-600 dark:text-sky-400 mb-3" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">E-mail Corporativo</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mb-4">Para envio de especificações, NDAs e termos formais.</p>
        </div>
        <a
          href={`mailto:${SITE.email}`}
          className="skeuo-button-ghost inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-sky-300"
        >
          <span>{SITE.email}</span>
        </a>
      </div>

      <div className={CARD}>
        <div>
          <AppIcon name="location_on" className="text-3xl text-slate-700 dark:text-slate-300 mb-3" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">Sede &amp; Abrangência</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mb-4">Curitiba, PR — Atendimento remoto em todo o Brasil ou in loco.</p>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 py-2.5 text-center">
          CNPJ 55.405.487/0001-84
        </span>
      </div>
    </div>
  )
}
