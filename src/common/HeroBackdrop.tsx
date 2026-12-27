'use client'

import { useMediaQuery } from '@/hooks'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function HeroBackdrop(): React.JSX.Element {
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY)

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <video
        className="w-full h-full object-cover object-center opacity-55 dark:opacity-45"
        src="/hero-bg.mp4"
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        tabIndex={-1}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/60 to-white/30 dark:from-[#071a2d]/90 dark:via-[#071a2d]/70 dark:to-[#071a2d]/45 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f8fafc] dark:to-[#071a2d] pointer-events-none" />
    </div>
  )
}
