import { CADASTRO_LGPD, type FormField } from '@/omni-saude/data/cadastro'
import { cadastroDomId } from '@/omni-saude/lib/cadastroLeadValidation'

const LINK_CLASS = 'font-semibold text-sky-800 dark:text-sky-300 underline underline-offset-2 hover:text-sky-900 dark:hover:text-sky-200'

function FieldError({ id, message }: { readonly id: string; readonly message?: string | undefined }): React.JSX.Element | null {
  if (!message) return null
  return (
    <p id={id} role="alert" className="text-body-sm text-rose-700 dark:text-rose-300">
      {message}
    </p>
  )
}

export function FieldRow({
  field,
  value,
  error,
  isDisabled,
  onChange,
}: {
  readonly field: FormField
  readonly value: string
  readonly error?: string | undefined
  readonly isDisabled: boolean
  readonly onChange: (next: string) => void
}): React.JSX.Element {
  const id = cadastroDomId(field.id)
  const errorId = `${id}-error`
  return (
    <div className="flex flex-col gap-space-xs">
      <label htmlFor={id} className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {field.label}
      </label>
      <input
        id={id}
        name={field.id}
        type={field.type}
        autoComplete={field.autoComplete}
        placeholder={field.placeholder}
        value={value}
        required
        disabled={isDisabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="skeuo-input w-full min-h-11 px-4 py-3 rounded-xl text-body-md text-slate-900 dark:text-slate-100"
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export function LgpdConsent({
  checked,
  error,
  isDisabled,
  onChange,
}: {
  readonly checked: boolean
  readonly error?: string | undefined
  readonly isDisabled: boolean
  readonly onChange: (checked: boolean) => void
}): React.JSX.Element {
  const id = cadastroDomId('lgpdConsent')
  const errorId = `${id}-error`
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-start gap-3 py-1">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          required
          disabled={isDisabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-500 accent-emerald-700"
        />
        <label htmlFor={id} className="text-body-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {CADASTRO_LGPD.intro}{' '}
          <a href={CADASTRO_LGPD.privacyHref} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {CADASTRO_LGPD.privacyLabel}
          </a>{' '}
          {CADASTRO_LGPD.joiner}{' '}
          <a href={CADASTRO_LGPD.termsHref} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {CADASTRO_LGPD.termsLabel}
          </a>
          .
        </label>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
