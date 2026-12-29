'use client'

import { AppIcon } from '@/common/icons'
import { useThemeMode } from '@/hooks/useThemeMode'

interface ThemeToggleProps {
  readonly className?: string
}

const BUTTON_CLASS =
  'inline-flex items-center justify-center w-11 h-11 min-w-11 min-h-11 rounded-xl border border-slate-300 bg-white/90 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-outline-variant/60 dark:bg-surface-container/80 dark:text-on-surface dark:hover:bg-surface-container-high transition-colors shrink-0'

export function ThemeToggle({ className = '' }: ThemeToggleProps): React.JSX.Element {
  const { mode, toggleTheme } = useThemeMode()
  const isDark = mode === 'dark'
  const label = isDark ? 'Ativar modo claro' : 'Ativar modo escuro'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`${BUTTON_CLASS} ${className}`.trim()}
    >
      <span className="inline-flex dark:hidden">
        <AppIcon name="moon" className="text-[18px]" />
      </span>
      <span className="hidden dark:inline-flex">
        <AppIcon name="sun" className="text-[18px]" />
      </span>
    </button>
  )
}
