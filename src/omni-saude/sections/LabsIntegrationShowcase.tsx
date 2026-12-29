'use client'

import { useState } from 'react'
import { LABS_INTEGRATION_CARDS, LABS_INTEGRATION_SECTION } from '@/omni-saude/data/labs-integration'
import { LABS_PORTAL_SCREENS } from '@/omni-saude/data/product-screens'

export function LabsIntegrationShowcase(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeScreen = LABS_PORTAL_SCREENS[activeIndex] ?? LABS_PORTAL_SCREENS[0]
  const activeCard = LABS_INTEGRATION_CARDS[activeIndex] ?? LABS_INTEGRATION_CARDS[0]

  return (
    <section
      id={LABS_INTEGRATION_SECTION.anchorId}
      className="py-12 md:py-16 bg-white dark:bg-[#071a2d] border-y border-slate-200 dark:border-outline-variant/40"
    >
      <div className="max-w-container mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="max-w-2xl mb-space-lg">
          <h2 className="font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100">
            {LABS_INTEGRATION_SECTION.title}
          </h2>
          <p className="text-body-md text-slate-600 dark:text-slate-300 mt-space-xs">
            {LABS_INTEGRATION_SECTION.description}
          </p>
        </div>
        <div role="tablist" aria-label="Modos de envio para laboratórios e clínicas" className="flex flex-wrap gap-2 mb-space-lg">
          {LABS_PORTAL_SCREENS.map((portalScreen, tabIndex) => {
            const isSelected = tabIndex === activeIndex
            const tabClass = isSelected
              ? 'skeuo-button-emerald text-white'
              : 'skeuo-button-ghost text-slate-700 dark:text-slate-100'
            return (
              <button
                key={portalScreen.id}
                type="button"
                role="tab"
                id={`labs-tab-${portalScreen.id}`}
                aria-selected={isSelected}
                aria-controls={`labs-panel-${portalScreen.id}`}
                onClick={() => setActiveIndex(tabIndex)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-transform duration-200 ${tabClass}`}
              >
                {portalScreen.tabLabel}
              </button>
            )
          })}
        </div>
        {activeScreen && activeCard ? (
          <div
            role="tabpanel"
            id={`labs-panel-${activeScreen.id}`}
            aria-labelledby={`labs-tab-${activeScreen.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 skeuo-card rounded-2xl p-6 flex flex-col gap-space-xs">
              <h3 className="font-headline-md text-headline-md text-slate-900 dark:text-slate-100">
                {activeCard.title}
              </h3>
              <p className="text-body-md text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeCard.description}
              </p>
            </div>
            <div
              key={activeScreen.id}
              className="os-slide-up lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-outline-variant/60 shadow-xl bg-[#071a2d]"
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
          </div>
        ) : null}
      </div>
    </section>
  )
}
