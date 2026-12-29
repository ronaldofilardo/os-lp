import { tokens } from '@/tokens'

export interface ThreePalette {
  readonly primary: string
  readonly primarySoft: string
  readonly secondary: string
  readonly error: string
  readonly outline: string
  readonly outlineVariant: string
  readonly surfaceLow: string
  readonly surfaceHigh: string
}

export const PALETTE: ThreePalette = {
  primary: tokens.colors['primary-container'],
  primarySoft: tokens.colors.primary,
  secondary: tokens.colors.secondary,
  error: tokens.colors.error,
  outline: tokens.colors.outline,
  outlineVariant: tokens.colors['outline-variant'],
  surfaceLow: tokens.colors['surface-container-low'],
  surfaceHigh: tokens.colors['surface-container-high'],
} as const

export const LIGHT_PALETTE: ThreePalette = {
  primary: '#0284c7',
  primarySoft: '#38bdf8',
  secondary: '#15803d',
  error: '#be123c',
  outline: '#94a3b8',
  outlineVariant: '#cbd5e1',
  surfaceLow: '#dbeafe',
  surfaceHigh: '#e2e8f0',
} as const

export function getThreePalette(isDark: boolean): ThreePalette {
  return isDark ? PALETTE : LIGHT_PALETTE
}
