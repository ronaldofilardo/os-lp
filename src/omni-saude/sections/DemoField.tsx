function getFieldInputType(fieldKey: string): 'email' | 'tel' | 'text' {
  if (fieldKey === 'email') return 'email'
  if (fieldKey === 'phone') return 'tel'
  return 'text'
}

function getFieldAutoComplete(fieldKey: string): string | undefined {
  if (fieldKey === 'name') return 'name'
  if (fieldKey === 'email') return 'email'
  if (fieldKey === 'phone') return 'tel'
  if (fieldKey === 'company') return 'organization'
  return undefined
}

const REQUIRED_FIELDS = new Set(['name', 'email', 'phone', 'company'])

export function DemoField({
  fieldKey,
  label,
  placeholder,
  value,
  onChange,
}: {
  readonly fieldKey: string
  readonly label: string
  readonly placeholder: string
  readonly value: string
  readonly onChange: (nextValue: string) => void
}): React.JSX.Element {
  const id = `demo-${fieldKey}`
  const isMessage = fieldKey === 'message'
  const isRequired = REQUIRED_FIELDS.has(fieldKey)
  const classes = 'skeuo-input w-full px-4 py-3 rounded-xl text-body-md text-slate-900 dark:text-slate-100'

  return (
    <div className={`flex flex-col gap-space-xs ${isMessage ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className="font-label-caps text-label-caps uppercase tracking-wider text-slate-500 dark:text-slate-300">
        {label}
      </label>
      {isMessage ? (
        <textarea id={id} rows={3} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} className={classes} />
      ) : (
        <input
          id={id}
          type={getFieldInputType(fieldKey)}
          autoComplete={getFieldAutoComplete(fieldKey)}
          required={isRequired}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={classes}
        />
      )}
    </div>
  )
}
