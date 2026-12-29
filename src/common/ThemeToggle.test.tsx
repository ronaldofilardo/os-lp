import { describe, it, expect, beforeEach } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { ThemeToggle } from './ThemeToggle'
import { installMatchMedia } from '@/test/mocks'

describe('ThemeToggle', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
    installMatchMedia({ '(prefers-color-scheme: dark)': false })
  })

  it('renders a 44x44 accessible toggle button in light mode by default', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: 'Ativar modo escuro' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveClass('w-11', 'h-11')
  })

  it('switches directly between light and dark on click', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: 'Ativar modo escuro' })

    fireEvent.click(button)
    expect(screen.getByRole('button', { name: 'Ativar modo claro' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('omni-theme')).toBe('dark')

    fireEvent.click(button)
    expect(screen.getByRole('button', { name: 'Ativar modo escuro' })).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('omni-theme')).toBe('light')
  })
})
