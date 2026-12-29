import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useThemeMode } from './useThemeMode'
import { installMatchMedia, setMedia } from '@/test/mocks'

const DARK_QUERY = '(prefers-color-scheme: dark)'

describe('useThemeMode', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
    document.documentElement.style.colorScheme = ''
  })

  it('starts in dark mode when the operating system prefers dark', () => {
    installMatchMedia({ [DARK_QUERY]: true })
    const { result } = renderHook(() => useThemeMode())
    expect(result.current.mode).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('toggles between light and dark and persists the explicit choice', () => {
    installMatchMedia({ [DARK_QUERY]: false })
    const { result } = renderHook(() => useThemeMode())
    expect(result.current.mode).toBe('light')

    act(() => result.current.toggleTheme())
    expect(result.current.mode).toBe('dark')
    expect(window.localStorage.getItem('omni-theme')).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    act(() => result.current.toggleTheme())
    expect(result.current.mode).toBe('light')
    expect(window.localStorage.getItem('omni-theme')).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('follows system changes only while no explicit preference is stored', () => {
    installMatchMedia({ [DARK_QUERY]: false })
    const { result } = renderHook(() => useThemeMode())
    setMedia(DARK_QUERY, true)
    expect(result.current.mode).toBe('dark')

    act(() => result.current.toggleTheme())
    expect(result.current.mode).toBe('light')
    setMedia(DARK_QUERY, false)
    setMedia(DARK_QUERY, true)
    expect(result.current.mode).toBe('light')
  })
})
