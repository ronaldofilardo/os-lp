'use client'

import { useState } from 'react'
import { PARA_VOCE_PRODUCT_SCREENS } from '@/omni-saude/data/product-screens'

export function ProductScreenSwitcher(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeScreen = PARA_VOCE_PRODUCT_SCREENS[activeIndex] ?? PARA_VOCE_PRODUCT_SCREENS[0]

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="max-w-2xl mb-space-lg">
          <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
            Veja o aplicativo real por dentro
          </h2>
          <p className="text-body-md text-slate-600 dark:text-slate-300 mt-space-xs">
            Telas reais do OmniSaúde no celular, pensadas para encontrar um exame em segundos.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div role="tablist" aria-label="Telas do aplicativo OmniSaúde" className="flex flex-wrap gap-2">
              {PARA_VOCE_PRODUCT_SCREENS.map((screenTab, tabIndex) => {
                const isSelected = tabIndex === activeIndex
                const tabClass = isSelected
                  ? 'skeuo-button-emerald text-white'
                  : 'skeuo-button-ghost text-slate-700 dark:text-slate-100'
                return (
                  <button
                    key={screenTab.id}
                    type="button"
                    role="tab"
                    id={`tab-${screenTab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${screenTab.id}`}
                    onClick={() => setActiveIndex(tabIndex)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-transform duration-200 ${tabClass}`}
                  >
                    {screenTab.tabLabel}
                  </button>
                )
              })}
            </div>
            {activeScreen ? (
              <div
                role="tabpanel"
                id={`panel-${activeScreen.id}`}
                aria-labelledby={`tab-${activeScreen.id}`}
                className="skeuo-card rounded-2xl p-6 flex flex-col gap-space-xs"
              >
                <h3 className="font-headline-md text-headline-md text-slate-900 dark:text-slate-100">
                  {activeScreen.title}
                </h3>
                <p className="text-body-md text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeScreen.description}
                </p>
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-6 flex justify-center">
            {activeScreen ? (
              <div
                key={activeScreen.id}
                className="os-slide-up w-full max-w-[300px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-outline-variant/60 shadow-xl bg-[#071a2d]"
              >
                <img
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  width={activeScreen.width}
                  height={activeScreen.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
