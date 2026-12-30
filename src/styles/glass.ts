export const glassVariants = {
  glass_sm: 'backdrop-blur-sm border border-outline-variant/30 bg-surface-container-low/30',
  glass: 'backdrop-blur border-outline-variant/30 bg-surface-container-low/30',
  glass_lg: 'backdrop-blur-lg border-outline-variant/20 bg-surface-container-lowest/20',
} as const

export type GlassVariant = keyof typeof glassVariants