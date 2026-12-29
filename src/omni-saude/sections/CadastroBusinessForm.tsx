'use client'

import { AppIcon } from '@/common/icons'
import {
  CADASTRO_BUSINESS_FIELDS,
  CADASTRO_BUSINESS_NOTICE,
  CADASTRO_REQUIRED_NOTE,
  CADASTRO_SUBMIT,
  CADASTRO_SUCCESS,
} from '@/omni-saude/data/cadastro'
import { useCadastroLeadForm } from '@/omni-saude/hooks/useCadastroLeadForm'
import { buildCadastroWhatsAppUrl } from '@/omni-saude/lib/cadastroWhatsAppUrl'
import { FieldRow, LgpdConsent } from './CadastroFields'

const PRIMARY_CLASS = 'skeuo-button-emerald inline-flex items-center justify-center gap-space-xs min-h-11 px-6 py-3 rounded-xl text-white text-sm font-semibold whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed'
const GHOST_CLASS = 'skeuo-button-ghost inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-xl text-slate-700 dark:text-slate-100 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed'

export function CadastroBusinessForm({ onBack }: { readonly onBack: () => void }): React.JSX.Element {
  const form = useCadastroLeadForm()
  const isSubmitting = form.state.status === 'submitting'

  if (form.state.status === 'success') {
    return (
      <div role="status" className="skeuo-card-emerald rounded-2xl p-6 mt-space-md flex flex-col gap-space-sm">
        <span className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100 inline-flex items-center gap-space-xs">
          <AppIcon name="check_circle" className="text-icon-lg text-emerald-700 dark:text-emerald-300" />
          {CADASTRO_SUCCESS.title}
        </span>
        <p className="text-body-md text-slate-700 dark:text-slate-300">{CADASTRO_SUCCESS.description}</p>
        <div className="flex flex-col sm:flex-row gap-space-sm">
          <a href={buildCadastroWhatsAppUrl(form.values)} target="_blank" rel="noopener noreferrer" className={PRIMARY_CLASS}>
            <AppIcon name="chat" className="text-icon-md" />
            {CADASTRO_SUCCESS.whatsappLabel}
          </a>
          <button type="button" onClick={onBack} className={GHOST_CLASS}>
            {CADASTRO_SUBMIT.backLabel}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={form.submitForm} aria-busy={isSubmitting} className="flex flex-col gap-space-sm mt-space-md">
      <div className="skeuo-card-sky rounded-2xl p-5">
        <span className="font-headline-sm text-headline-sm text-slate-900 dark:text-slate-100">{CADASTRO_BUSINESS_NOTICE.title}</span>
        <p className="text-body-sm text-slate-700 dark:text-slate-300 mt-1">{CADASTRO_BUSINESS_NOTICE.description}</p>
      </div>
      <p className="text-body-sm text-slate-600 dark:text-slate-300">{CADASTRO_REQUIRED_NOTE}</p>
      {CADASTRO_BUSINESS_FIELDS.map((field) => (
        <FieldRow
          key={field.id}
          field={field}
          value={form.values[field.id]}
          error={form.errors[field.id]}
          isDisabled={isSubmitting}
          onChange={(next) => form.updateField(field.id, next)}
        />
      ))}
      <LgpdConsent
        checked={form.lgpdConsent}
        error={form.errors.lgpdConsent}
        isDisabled={isSubmitting}
        onChange={form.updateConsent}
      />
      {form.state.status === 'error' ? (
        <div role="alert" className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-400/40 text-rose-800 dark:text-rose-200 text-sm">
          {form.state.message}
        </div>
      ) : null}
      <div className="flex flex-col sm:flex-row gap-space-sm">
        <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className={PRIMARY_CLASS}>
          {isSubmitting ? CADASTRO_SUBMIT.submittingLabel : CADASTRO_SUBMIT.businessLabel}
        </button>
        <button type="button" onClick={onBack} disabled={isSubmitting} className={GHOST_CLASS}>
          {CADASTRO_SUBMIT.backLabel}
        </button>
      </div>
    </form>
  )
}
