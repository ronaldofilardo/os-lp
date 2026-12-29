import { tokens } from './tokens'

const M3_COLOR_KEYS = [
  'surface',
  'surface-dim',
  'surface-bright',
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'on-surface',
  'on-surface-variant',
  'inverse-surface',
  'inverse-on-surface',
  'outline',
  'outline-variant',
  'surface-tint',
  'primary',
  'on-primary',
  'primary-container',
  'on-primary-container',
  'inverse-primary',
  'secondary',
  'on-secondary',
  'secondary-container',
  'on-secondary-container',
  'tertiary',
  'on-tertiary',
  'tertiary-container',
  'on-tertiary-container',
  'error',
  'on-error',
  'error-container',
  'on-error-container',
  'primary-fixed',
  'primary-fixed-dim',
  'on-primary-fixed',
  'on-primary-fixed-variant',
  'secondary-fixed',
  'secondary-fixed-dim',
  'on-secondary-fixed',
  'on-secondary-fixed-variant',
  'tertiary-fixed',
  'tertiary-fixed-dim',
  'on-tertiary-fixed',
  'on-tertiary-fixed-variant',
  'background',
  'on-background',
  'surface-variant',
] as const

type M3ColorKey = (typeof M3_COLOR_KEYS)[number]

function buildVariableColors(): Record<M3ColorKey, string> {
  const mapped = {} as Record<M3ColorKey, string>
  for (const key of M3_COLOR_KEYS) {
    mapped[key] = `rgb(var(--md-${key}) / <alpha-value>)`
  }
  return mapped
}

export const themeColors = {
  ...tokens.colors,
  ...buildVariableColors(),
}
