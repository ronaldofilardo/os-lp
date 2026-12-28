import { AppIcon } from '@/common/icons'
import { FamilyCard, ProfessionalCard, ResultToast } from './AppPreviewCards'

export function AppPreview(): React.JSX.Element {
  return (
    <div
      className="relative"
      role="img"
      aria-label="Prévia do aplicativo OmniSaúde: profissionais de saúde, dados dos familiares e aviso de exame disponível"
    >
      <div
        className="panel-glow absolute -inset-6 rounded-3xl opacity-60 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(14,165,233,0.18), transparent 60%), radial-gradient(circle at 80% 80%, rgba(16,185,129,0.16), transparent 60%)',
        }}
      />
      <div className="os-float relative rounded-3xl border border-slate-200 bg-[#f4f6ff] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between bg-white/80 px-4 py-3 border-b border-slate-200">
          <span className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-700 to-emerald-500 text-white flex items-center justify-center">
              <AppIcon name="shield_lock" className="text-[16px]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-xs text-slate-800">Omni Saúde</span>
              <span className="text-[10px] font-bold text-slate-700 mt-0.5">Profissionais</span>
            </span>
          </span>
          <span className="w-7 h-7 rounded-full bg-[#0A2F51] text-white text-[10px] font-bold flex items-center justify-center">
            RO
          </span>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <ProfessionalCard />
          <FamilyCard />
        </div>
      </div>
      <ResultToast />
    </div>
  )
}
