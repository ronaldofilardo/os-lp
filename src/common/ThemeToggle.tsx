'use client'

import { useEffect, useState } from 'react'
import { AppIcon, type IconName } from '@/common/icons'

export type ThemePreference = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'omni-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const NEXT_THEME: Record<ThemePreference, ThemePreference> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
}

const THEME_META: Record<ThemePreference, { icon: IconName; label: string }> = {
  system: { icon: 'monitor', label: 'Tema: Sistema (clique para modo claro)' },
  light: { icon: 'sun', label: 'Tema: Claro (clique para modo escuro)' },
  dark: { icon: 'moon', label: 'Tema: Escuro (clique para seguir o sistema)' },
}

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    return 'system'
  }
  return 'system'
}

function applyTheme(preference: ThemePreference): void {
  const prefersDark = window.matchMedia?.(DARK_QUERY).matches ?? false
  const useDark = preference === 'dark' || (preference === 'system' && prefersDark)
  const root = document.documentElement
  root.classList.toggle('dark', useDark)
  root.classList.toggle('light', !useDark)
  root.style.colorScheme = useDark ? 'dark' : 'light'
}

interface ThemeToggleProps {
  readonly className?: string
}

export function ThemeToggle({ className = '' }: ThemeToggleProps): React.JSX.Element {
  const [preference, setPreference] = useState<ThemePreference>('system')

  useEffect(() => {
    const initial = readPreference()
    setPreference(initial)
    applyTheme(initial)

    const media = window.matchMedia?.(DARK_QUERY)
    if (!media) return undefined
    const handleChange = (): void => {
      if (readPreference() === 'system') applyTheme('system')
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const cycleTheme = (): void => {
    const next = NEXT_THEME[preference]
    setPreference(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage indisponível (aba privada ou restrição do navegador).
    }
    applyTheme(next)
  }

  const meta = THEME_META[preference]

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={meta.label}
      title={meta.label}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-outline-variant dark:bg-surface-container/80 dark:text-on-surface dark:hover:bg-surface-container-high transition-colors shrink-0 ${className}`}
    >
      <AppIcon name={meta.icon} className="text-[18px]" />
    </button>
  )
}
