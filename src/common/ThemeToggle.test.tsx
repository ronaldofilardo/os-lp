import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { installMatchMedia } from '@/test/mocks'
import { ThemeToggle } from './ThemeToggle'

describe('ThemeToggle', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark', 'light')
  })

  it('adapts to OS dark preference on first visit', () => {
    installMatchMedia({ '(prefers-color-scheme: dark)': true })
    render(<ThemeToggle />)
    expect(document.documentElement).toHaveClass('dark')
    expect(screen.getByRole('button', { name: /Sistema/i })).toBeInTheDocument()
  })

  it('cycles system -> light -> dark -> system and persists choice', () => {
    installMatchMedia({ '(prefers-color-scheme: dark)': false })
    render(<ThemeToggle />)
    const button = screen.getByRole('button')

    fireEvent.click(button)
    expect(window.localStorage.getItem('omni-theme')).toBe('light')
    expect(document.documentElement).toHaveClass('light')

    fireEvent.click(button)
    expect(window.localStorage.getItem('omni-theme')).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')

    fireEvent.click(button)
    expect(window.localStorage.getItem('omni-theme')).toBe('system')
  })
})
