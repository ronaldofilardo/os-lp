export function AppPreview(): React.JSX.Element {
  return (
    <div
      className="relative"
      role="img"
      aria-label="Prévia do aplicativo OmniSaúde exibindo timeline familiar e exames organizados no celular"
    >
      <figure className="relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-outline-variant/50 bg-slate-100 dark:bg-[#09223b]">
        <img
          src="/omni-saude/idoso-casa.webp"
          alt="Paciente tranquilo em casa acompanhando seus exames no celular"
          width={1400}
          height={933}
          fetchPriority="high"
          decoding="async"
          className="w-full aspect-[4/3] object-cover object-center block"
        />
      </figure>
      <div className="os-slide-up w-[44%] sm:w-[42%] max-w-[200px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-outline-variant/60 shadow-xl bg-[#071a2d] absolute -bottom-6 right-3 sm:-right-4">
        <img
          src="/omni-saude/screen-timeline.webp"
          alt="Tela real da Minha Timeline no aplicativo OmniSaúde"
          width={738}
          height={1318}
          fetchPriority="high"
          decoding="async"
          className="w-full h-auto block"
        />
      </div>
    </div>
  )
}
