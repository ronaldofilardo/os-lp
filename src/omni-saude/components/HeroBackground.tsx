export function HeroBackground(): React.JSX.Element {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.14] dark:opacity-[0.18]"
        style={{ backgroundImage: 'radial-gradient(#94a3b8 0.75px, transparent 0.75px)', backgroundSize: '28px 28px' }}
      />
    </div>
  )
}
