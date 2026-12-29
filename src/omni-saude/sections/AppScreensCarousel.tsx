'use client'

import { useState, type CSSProperties } from 'react'
import { AppIcon } from '@/common/icons'
import { useAutoStep } from '@/hooks/useAutoStep'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { HOME_CAROUSEL_SCREENS } from '@/omni-saude/data/product-screens'

const ROTATION_INTERVAL_MS = 1500

function resolveOffset(index: number, activeIndex: number, total: number): number {
  const raw = index - activeIndex
  if (raw > total / 2) return raw - total
  if (raw < -total / 2) return raw + total
  return raw
}

const HIDDEN_SLIDE: CSSProperties = {
  transform: 'translateX(0%) scale(0.72) rotateY(0deg)',
  opacity: 0,
  zIndex: 0,
  pointerEvents: 'none',
}

const SLIDE_TRANSFORMS: Readonly<Record<number, CSSProperties>> = {
  0: { transform: 'translateX(0%) scale(1) rotateY(0deg)', opacity: 1, zIndex: 20 },
  [-1]: { transform: 'translateX(-64%) scale(0.84) rotateY(18deg)', opacity: 0.68, zIndex: 10 },
  1: { transform: 'translateX(64%) scale(0.84) rotateY(-18deg)', opacity: 0.68, zIndex: 10 },
}

function slideTransform(offset: number): CSSProperties {
  return SLIDE_TRANSFORMS[offset] ?? HIDDEN_SLIDE
}

export function AppScreensCarousel(): React.JSX.Element {
  const isReduced = useReducedMotion()
  const [isPaused, setIsPaused] = useState(false)
  const total = HOME_CAROUSEL_SCREENS.length
  const [activeIndex, setActiveIndex] = useAutoStep(total, !isPaused && !isReduced, ROTATION_INTERVAL_MS)
  const activeScreen = HOME_CAROUSEL_SCREENS[activeIndex] ?? HOME_CAROUSEL_SCREENS[0]

  const goPrevious = (): void => setActiveIndex((activeIndex - 1 + total) % total)
  const goNext = (): void => setActiveIndex((activeIndex + 1) % total)

  return (
    <section aria-label="Telas reais do aplicativo OmniSaúde" className="py-12 md:py-16">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md mb-space-xl">
          <div className="max-w-2xl">
            <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
              Conheça o aplicativo por dentro
            </h2>
            <p className="text-body-md text-slate-600 dark:text-slate-300 mt-space-xs">
              Navegue pelas telas reais do OmniSaúde no celular: timeline familiar, arquivos, dependentes e controle de privacidade.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button type="button" onClick={goPrevious} aria-label="Tela anterior" className="skeuo-button-ghost w-11 h-11 rounded-xl inline-flex items-center justify-center text-slate-700 dark:text-slate-100">
              <AppIcon name="arrow_back" className="text-[20px]" />
            </button>
            <button type="button" onClick={goNext} aria-label="Próxima tela" className="skeuo-button-ghost w-11 h-11 rounded-xl inline-flex items-center justify-center text-slate-700 dark:text-slate-100">
              <AppIcon name="arrow_forward" className="text-[20px]" />
            </button>
          </div>
        </div>
        <div
          className="relative mx-auto h-[440px] sm:h-[500px] max-w-3xl flex items-center justify-center overflow-hidden"
          style={{ perspective: '1100px' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {HOME_CAROUSEL_SCREENS.map((screenSlide, slideIndex) => {
            const offset = resolveOffset(slideIndex, activeIndex, total)
            const isCenter = offset === 0
            return (
              <button
                key={screenSlide.id}
                type="button"
                aria-label={`Ver tela ${screenSlide.tabLabel}`}
                aria-current={isCenter ? 'true' : undefined}
                onClick={() => setActiveIndex(slideIndex)}
                style={slideTransform(offset)}
                className="absolute w-[220px] sm:w-[250px] rounded-2xl overflow-hidden border border-slate-300/80 dark:border-outline-variant/60 shadow-2xl bg-[#071a2d] transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                <img
                  src={screenSlide.src}
                  alt={screenSlide.alt}
                  width={screenSlide.width}
                  height={screenSlide.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </button>
            )
          })}
        </div>
        {activeScreen ? (
          <div className="max-w-xl mx-auto text-center mt-space-md">
            <h3 className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100">{activeScreen.title}</h3>
            <p className="text-body-sm text-slate-600 dark:text-slate-300 mt-1">{activeScreen.description}</p>
          </div>
        ) : null}
      </div>
    </section>
  )
}
