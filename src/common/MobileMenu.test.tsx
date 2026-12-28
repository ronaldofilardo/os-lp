import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MobileMenu } from './MobileMenu'
import { NAV_LINKS } from './navLinks'

function openMenu(): HTMLElement {
  render(<MobileMenu />)
  const trigger = screen.getByRole('button', { name: 'Abrir menu' })
  fireEvent.click(trigger)
  return trigger
}

describe('MobileMenu', () => {
  it('starts closed without a dialog in the page', () => {
    render(<MobileMenu />)
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens a modal dialog and moves focus to the first link', () => {
    openMenu()
    const dialog = screen.getByRole('dialog', { name: 'Menu de navegação' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('link', { name: NAV_LINKS[0]?.label ?? '' })).toHaveFocus()
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('lists every navigation link plus the call to action', () => {
    openMenu()
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'))
    expect(hrefs).toEqual(expect.arrayContaining(NAV_LINKS.map((link) => link.href)))
    expect(screen.getByRole('link', { name: /Diagnóstico/ })).toHaveAttribute('href', '#contato')
  })

  it('closes after tapping a link and returns focus to the trigger', () => {
    const trigger = openMenu()
    fireEvent.click(screen.getByRole('link', { name: 'Projetos' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(document.body.style.overflow).toBe('')
  })

  it('closes with the Escape key', () => {
    openMenu()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps Tab inside the dialog', () => {
    openMenu()
    const links = screen.getAllByRole('link')
    links.at(-1)?.focus()
    fireEvent.keyDown(window, { key: 'Tab' })
    expect(links.at(0)).toHaveFocus()
  })

  it('ignores other keys', () => {
    openMenu()
    fireEvent.keyDown(window, { key: 'Enter' })
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })
})
