'use client'

import { useState } from 'react'
import { Reveal } from '@/motion/Reveal'
import { CADASTRO_CHOICES, CADASTRO_CONTENT, CADASTRO_PERSONAL, CADASTRO_SUBMIT } from '@/omni-saude/data/cadastro'
import { CadastroBusinessForm } from './CadastroBusinessForm'
import { ChoiceButton } from './CadastroParts'

type Choice = 'personal' | 'business'

const CONTAINER = 'max-w-2xl mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin pb-12'
const HEADING = 'font-headline-lg text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100'

function PersonalPanel({ onBack }: { readonly onBack: () => void }): React.JSX.Element {
  return (
    <div className="skeuo-card rounded-2xl p-6 mt-space-md flex flex-col gap-space-sm">
      <p className="text-body-md text-slate-700 dark:text-slate-300 leading-relaxed">{CADASTRO_PERSONAL.description}</p>
      <div className="flex flex-col sm:flex-row gap-space-sm">
        <a href={CADASTRO_PERSONAL.href} className="skeuo-button-emerald inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-xl text-white text-sm font-semibold whitespace-nowrap">
          {CADASTRO_PERSONAL.ctaLabel}
        </a>
        <button type="button" onClick={onBack} className="skeuo-button-ghost inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-xl text-slate-700 dark:text-slate-100 text-sm font-semibold">
          {CADASTRO_SUBMIT.backLabel}
        </button>
      </div>
    </div>
  )
}

export function CadastroShell(): React.JSX.Element {
  const [choice, setChoice] = useState<Choice | null>(null)
  const goBack = (): void => setChoice(null)

  if (choice === null) {
    return (
      <Reveal className="max-w-4xl mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin pb-12">
        <h2 className={`${HEADING} text-center`}>{CADASTRO_CONTENT.splitSubtitle}</h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-space-lg">
          {CADASTRO_CHOICES.map((option, index) => (
            <ChoiceButton key={option.title} choice={option} onPick={() => setChoice(index === 0 ? 'personal' : 'business')} />
          ))}
        </div>
      </Reveal>
    )
  }

  return (
    <Reveal className={CONTAINER}>
      <h2 className={HEADING}>
        {choice === 'personal' ? CADASTRO_CONTENT.personalSubtitle : CADASTRO_CONTENT.businessSubtitle}
      </h2>
      {choice === 'personal' ? <PersonalPanel onBack={goBack} /> : <CadastroBusinessForm onBack={goBack} />}
    </Reveal>
  )
}
