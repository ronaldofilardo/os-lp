import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ProductScreenSwitcher } from './ProductScreenSwitcher'

describe('ProductScreenSwitcher', () => {
  it('shows the timeline screen by default', () => {
    render(<ProductScreenSwitcher />)
    const timelineTab = screen.getByRole('tab', { name: 'Timeline familiar' })
    expect(timelineTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('img', { name: /Minha Timeline/ })).toHaveAttribute(
      'src',
      '/omni-saude/screen-timeline.webp'
    )
  })

  it('switches to the repository and family screens on click', () => {
    render(<ProductScreenSwitcher />)
    const repoTab = screen.getByRole('tab', { name: 'Repositório de arquivos' })
    fireEvent.click(repoTab)
    expect(repoTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('img', { name: /Repositório de Arquivos/ })).toHaveAttribute(
      'src',
      '/omni-saude/screen-repositorio.webp'
    )

    const familyTab = screen.getByRole('tab', { name: 'Família e auditoria' })
    fireEvent.click(familyTab)
    expect(familyTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('img', { name: /tela Família/ })).toHaveAttribute(
      'src',
      '/omni-saude/screen-familia.webp'
    )
  })
})
