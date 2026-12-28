import { describe, it, expect } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { MobileStickyCta } from './MobileStickyCta'
import { setIntersecting } from '@/test/mocks'

function scrollTo(y: number): void {
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
    window.dispatchEvent(new Event('scroll'))
  })
}

function renderWithFooter(): HTMLElement {
  render(
    <>
      <MobileStickyCta />
      <footer>Rodapé</footer>
    </>
  )
  return screen.getByLabelText('Ações rápidas de contato')
}

describe('MobileStickyCta', () => {
  it('stays hidden and inert at the top of the page', () => {
    const bar = renderWithFooter()
    scrollTo(0)
    expect(bar).toHaveAttribute('aria-hidden', 'true')
    expect(bar).toHaveAttribute('inert')
  })

  it('shows after the hero', () => {
    const bar = renderWithFooter()
    scrollTo(600)
    expect(bar).toHaveAttribute('aria-hidden', 'false')
  })

  it('hides again when the footer enters the screen', () => {
    const bar = renderWithFooter()
    scrollTo(600)
    setIntersecting(true)
    expect(bar).toHaveAttribute('aria-hidden', 'true')
  })
})
