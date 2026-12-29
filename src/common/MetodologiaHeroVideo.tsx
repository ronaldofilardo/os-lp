'use client'

import { useReducedMotion } from '@/hooks/useReducedMotion'

export function MetodologiaHeroVideo(): React.JSX.Element {
  const isReduced = useReducedMotion()

  return (
    <div className="rounded-xl overflow-hidden border border-outline-variant/40 bg-[#051321] shadow-lg">
      <video
        src="/metodo-ste-dev-site.mp4"
        autoPlay={!isReduced}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Demonstração visual da Metodologia STE-DEV"
        className="w-full h-auto block object-cover"
      />
    </div>
  )
}
