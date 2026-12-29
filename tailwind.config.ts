import type { Config } from 'tailwindcss'
import { tokens } from './src/tokens'
import { themeColors } from './src/themeColors'

export default {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: themeColors,
      fontFamily: {
        display: ['var(--font-heading)', 'system-ui', '-apple-system', 'sans-serif'],
        'headline-sm': ['var(--font-heading)', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
        'code-sm': ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
        'code-md': ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
        'label-caps': ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em', fontWeight: '600' }],
        'headline-lg-mobile': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.015em', fontWeight: '600' }],
        'headline-sm': ['18px', { lineHeight: '26px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '26px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '18px', fontWeight: '400' }],
        'code-lg': ['14px', { lineHeight: '22px', letterSpacing: '-0.01em', fontWeight: '500' }],
        'code-md': ['13px', { lineHeight: '20px', letterSpacing: '0em', fontWeight: '400' }],
        'code-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '400' }],
        'label-caps': ['10px', { lineHeight: '14px', letterSpacing: '0.08em', fontWeight: '600' }],
        'icon-sm': ['12px', { lineHeight: '12px' }],
        'icon-md': ['16px', { lineHeight: '16px' }],
        'icon-lg': ['20px', { lineHeight: '20px' }],
        'icon-xl': ['32px', { lineHeight: '32px' }],
      },
      borderRadius: tokens.rounded,
      spacing: tokens.spacing,
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
} satisfies Config
