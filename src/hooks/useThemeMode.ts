'use client'

import { useEffect, useState } from 'react'
import { THEME_STORAGE_KEY } from '@/lib/themeInitScript'

export type ThemeMode = 'light' | 'dark'

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

function readStoredMode(): ThemeMode | null {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (raw === 'light' || raw === 'dark') return raw
  } catch {
    return null
  }
  return null
}

function resolveCurrentMode(): ThemeMode {
  const stored = readStoredMode()
  if (stored) return stored
  if (document.documentElement.classList.contains('dark')) return 'dark'
  return window.matchMedia?.(DARK_MEDIA_QUERY).matches ? 'dark' : 'light'
}

function applyModeToDocument(nextMode: ThemeMode): void {
  const isDark = nextMode === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
}

export interface ThemeModeControl {
  readonly mode: ThemeMode
  readonly toggleTheme: () => void
}

export function useThemeMode(): ThemeModeControl {
  const [mode, setMode] = useState<ThemeMode>('light')

  useEffect(() => {
    const initial = resolveCurrentMode()
    setMode(initial)
    applyModeToDocument(initial)

    const media = window.matchMedia?.(DARK_MEDIA_QUERY)
    const onMediaChange = (event: MediaQueryListEvent): void => {
      if (readStoredMode() !== null) return
      const prefersDark = typeof event.matches === 'boolean' ? event.matches : Boolean(media?.matches)
      const next: ThemeMode = prefersDark ? 'dark' : 'light'
      setMode(next)
      applyModeToDocument(next)
    }

    const onStorageChange = (event: StorageEvent): void => {
      if (event.key !== THEME_STORAGE_KEY) return
      const next = resolveCurrentMode()
      setMode(next)
      applyModeToDocument(next)
    }

    media?.addEventListener('change', onMediaChange)
    window.addEventListener('storage', onStorageChange)
    return () => {
      media?.removeEventListener('change', onMediaChange)
      window.removeEventListener('storage', onStorageChange)
    }
  }, [])

  const toggleTheme = (): void => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark'
    setMode(next)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ambientes com storage bloqueado mantêm alternância em memória.
    }
    applyModeToDocument(next)
  }

  return { mode, toggleTheme }
}
