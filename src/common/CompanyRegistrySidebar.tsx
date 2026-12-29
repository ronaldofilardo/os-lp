import Link from 'next/link'
import { AppIcon } from '@/common/icons'

export function CompanyRegistrySidebar(): React.JSX.Element {
  return (
    <aside className="lg:col-span-4 flex flex-col gap-6">
      <div className="bg-slate-900 dark:bg-[#09223b] dark:border dark:border-outline-variant/50 text-white p-6 rounded-2xl shadow-sm">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-sky-400">
          <AppIcon name="business" className="text-[20px]" />
          Ficha Cadastral Canônica
        </h3>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-slate-400 text-xs">Razão Social</dt>
            <dd className="font-medium text-slate-100">BE SMART LTDA</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">CNPJ</dt>
            <dd className="font-medium text-slate-100">55.405.487/0001-84</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">Fundação</dt>
            <dd className="font-medium text-slate-100">1996 (30 anos de mercado)</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">Sede</dt>
            <dd className="font-medium text-slate-100">Curitiba, Paraná, Brasil</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">Atendimento</dt>
            <dd className="font-medium text-slate-100">Nacional Remoto + In Loco</dd>
          </div>
        </dl>
      </div>

      <div className="bg-emerald-50 dark:bg-[#0b2f3a] border border-emerald-200 dark:border-emerald-400/40 p-6 rounded-2xl">
        <h3 className="text-base font-bold text-emerald-950 dark:text-emerald-200 mb-2">Atendimento Direto</h3>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Sem vendedores ou camadas burocráticas: seu projeto é desenhado diretamente com quem projeta e implementa a arquitetura.
        </p>
        <Link
          href="/contact"
          className="skeuo-button-emerald w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white font-semibold text-sm shadow-sm"
        >
          <span>Falar com o Arquiteto</span>
        </Link>
      </div>
    </aside>
  )
}
