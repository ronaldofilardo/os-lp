import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { LabsIntegrationShowcase } from './LabsIntegrationShowcase'

describe('LabsIntegrationShowcase', () => {
  it('starts on the API portal screen', () => {
    render(<LabsIntegrationShowcase />)
    const apiTab = screen.getByRole('tab', { name: 'Integração via API (LIS)' })
    expect(apiTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('img', { name: /Portal de Envio/ })).toHaveAttribute(
      'src',
      '/omni-saude/portal-envio.webp'
    )
  })

  it('switches to manual batch sending on click', () => {
    render(<LabsIntegrationShowcase />)
    const manualTab = screen.getByRole('tab', { name: 'Envio manual em lote' })
    fireEvent.click(manualTab)
    expect(manualTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('img', { name: /Envios em lote/ })).toHaveAttribute(
      'src',
      '/omni-saude/envios-lote.webp'
    )
  })
})
