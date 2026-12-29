import { describe, it, expect, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { AppScreensCarousel } from './AppScreensCarousel'

describe('AppScreensCarousel', () => {
  afterEach(() => {
    vi.useRealTimers()
  })
  it('starts focused on the timeline screen', () => {
    render(<AppScreensCarousel />)
    const timelineButton = screen.getByRole('button', { name: 'Ver tela Timeline familiar' })
    expect(timelineButton).toHaveAttribute('aria-current', 'true')
    expect(screen.getByText('Todos os exames e consultas em linha do tempo')).toBeInTheDocument()
  })

  it('navigates forward and backward with the arrow buttons', () => {
    render(<AppScreensCarousel />)
    fireEvent.click(screen.getByRole('button', { name: 'Próxima tela' }))
    expect(screen.getByRole('button', { name: 'Ver tela Repositório de arquivos' })).toHaveAttribute(
      'aria-current',
      'true'
    )

    fireEvent.click(screen.getByRole('button', { name: 'Tela anterior' }))
    expect(screen.getByRole('button', { name: 'Ver tela Timeline familiar' })).toHaveAttribute(
      'aria-current',
      'true'
    )
  })

  it('focuses a side screen when clicked directly', () => {
    render(<AppScreensCarousel />)
    const lgpdButton = screen.getByRole('button', { name: 'Ver tela Privacidade e LGPD' })
    fireEvent.click(lgpdButton)
    expect(lgpdButton).toHaveAttribute('aria-current', 'true')
  })

  it('rotates clockwise automatically every 1.5 seconds', () => {
    vi.useFakeTimers()
    render(<AppScreensCarousel />)
    act(() => vi.advanceTimersByTime(1500))
    expect(screen.getByRole('button', { name: 'Ver tela Repositório de arquivos' })).toHaveAttribute(
      'aria-current',
      'true'
    )
    act(() => vi.advanceTimersByTime(1500))
    expect(screen.getByRole('button', { name: 'Ver tela Família e auditoria' })).toHaveAttribute(
      'aria-current',
      'true'
    )
  })
})
