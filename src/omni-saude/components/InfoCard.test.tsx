import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { InfoCard } from './InfoCard'

describe('InfoCard', () => {
  it('renders the title as h3 with the description', () => {
    render(<InfoCard icon="group" title="Timeline de Saúde" description="Visualize tudo." />)
    expect(screen.getByRole('heading', { level: 3, name: 'Timeline de Saúde' })).toBeInTheDocument()
    expect(screen.getByText('Visualize tudo.')).toBeInTheDocument()
  })

  it('keeps the icon accessible hygiene', () => {
    const { container } = render(<InfoCard icon="schedule" title="Título" />)
    const icon = container.querySelector('svg[aria-hidden="true"]')
    expect(icon).toBeInTheDocument()
    expect(icon).toHaveAttribute('stroke-width', '1.75')
  })

  it('lists every bullet with a check mark', () => {
    render(
      <InfoCard icon="folder" title="Arquivos" bullets={['Organização automática', 'Busca rápida']} />
    )
    expect(screen.getByText('Organização automática')).toBeInTheDocument()
    expect(screen.getByText('Busca rápida')).toBeInTheDocument()
  })

  it('applies the tone palette to the icon tile', () => {
    const { container } = render(<InfoCard icon="lock" tone="emerald" title="Segurança" />)
    const tile = container.querySelector('.bg-emerald-100')
    expect(tile).toBeInTheDocument()
    expect(tile?.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('renders children as the extra action area', () => {
    render(
      <InfoCard icon="cable" title="Com link">
        <a href="/omni-saude/seguranca">Ver segurança</a>
      </InfoCard>
    )
    expect(screen.getByRole('link', { name: 'Ver segurança' })).toHaveAttribute(
      'href',
      '/omni-saude/seguranca'
    )
  })
})
