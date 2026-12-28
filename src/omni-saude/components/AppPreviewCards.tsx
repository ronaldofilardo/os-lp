import { AppIcon, type IconName } from '@/common/icons'

function MiniButton({
  icon,
  label,
  danger = false,
}: {
  readonly icon: IconName
  readonly label: string
  readonly danger?: boolean
}): React.JSX.Element {
  return (
    <span
      className={`skeuo-button-ghost inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium ${
        danger ? 'text-red-700' : 'text-slate-700'
      }`}
    >
      <AppIcon name={icon} className="text-[14px]" />
      {label}
    </span>
  )
}

export function ProfessionalCard(): React.JSX.Element {
  return (
    <div className="os-slide-up skeuo-card rounded-2xl p-4" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-blue-100 text-slate-800 flex items-center justify-center">
            <AppIcon name="person" className="text-[22px]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-900">Dra. Helena Prado</span>
            <span className="text-xs text-emerald-700 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Cardiologia
            </span>
          </span>
        </div>
        <span className="text-[10px] font-bold bg-slate-200/70 text-slate-800 rounded-full px-2.5 py-1">Médica</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#eef2ff] px-3 py-2 text-xs text-slate-700">
        <span className="flex items-center gap-1.5 min-w-0">
          <AppIcon name="location_on" className="text-[16px] text-slate-500" />
          <span className="truncate">Rua das Palmeiras, 410</span>
        </span>
        <MiniButton icon="content_copy" label="Copiar" />
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <MiniButton icon="edit" label="Editar" />
        <MiniButton icon="delete" label="Excluir" danger />
      </div>
    </div>
  )
}

export function FamilyCard(): React.JSX.Element {
  return (
    <div className="os-slide-up skeuo-card rounded-2xl p-4 ml-6 sm:ml-10 -mt-1" style={{ animationDelay: '0.45s' }}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Familiares</span>
          <span className="text-sm font-semibold text-slate-900">Dados dos familiares</span>
        </span>
        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold">
          <AppIcon name="add" className="text-[14px]" />
          Adicionar
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#eef2ff] px-3 py-2.5">
        <span className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 text-[11px] font-bold flex items-center justify-center">MR</span>
          <span className="flex flex-col leading-tight">
            <span className="text-xs font-semibold text-slate-900">Marina Rocha</span>
            <span className="text-[11px] text-slate-500">Cônjuge · sem login próprio</span>
          </span>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-800 text-white text-xs font-semibold">
          <AppIcon name="edit" className="text-[13px]" />
          Editar
        </span>
      </div>
    </div>
  )
}

export function ResultToast(): React.JSX.Element {
  return (
    <div className="os-toast absolute -bottom-4 sm:-bottom-5 right-2 sm:-right-6 max-w-[calc(100%-1rem)] skeuo-chip rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg">
      <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
        <AppIcon name="science" className="text-[20px]" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-xs font-bold text-slate-900">Hemograma disponível</span>
        <span className="text-[11px] text-slate-500">Marina Rocha · agora</span>
      </span>
      <span className="w-2 h-2 rounded-full bg-emerald-500 skeuo-led-green animate-pulse" />
    </div>
  )
}
