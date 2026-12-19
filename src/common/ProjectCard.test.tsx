import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { getAllProjectsDTO } from '@/utils/adapter'
import { firstSentence } from './firstSentence'
import { ProjectCard } from './ProjectCard'

const [project] = getAllProjectsDTO()

describe('ProjectCard', () => {
  it('shows the name, sector and status', () => {
    if (!project) throw new Error('missing project fixture')
    render(<ProjectCard project={project} />)
    expect(screen.getByText(project.displayName)).toBeInTheDocument()
    expect(screen.getByText(project.sectorLabel)).toBeInTheDocument()
    expect(screen.getByText(project.statusLabel)).toBeInTheDocument()
  })

  it('shows only the first sentence of the summary', () => {
    if (!project) throw new Error('missing project fixture')
    const { container } = render(<ProjectCard project={project} />)
    const first = firstSentence(project.summary)
    expect(screen.getByText(first)).toBeInTheDocument()
    const rest = project.summary.slice(first.length).trim()
    if (rest) expect(container).not.toHaveTextContent(rest.slice(0, 40))
  })

  it('hides technology tags on the commercial home page', () => {
    if (!project) throw new Error('missing project fixture')
    const { container } = render(<ProjectCard project={project} />)
    const tags = container.querySelectorAll('ul > li')
    expect(tags.length).toBe(0)
  })

  it('renders the project logo when available', () => {
    const logoOnly = getAllProjectsDTO().find((p) => p.logo && !p.video)
    if (!logoOnly) throw new Error('missing logo-only project fixture')
    render(<ProjectCard project={logoOnly} />)
    expect(screen.getByAltText(`Logo ${logoOnly.displayName}`)).toBeInTheDocument()
  })

  it('renders the fallback icon when project has no logo', () => {
    if (!project) throw new Error('missing project fixture')
    render(<ProjectCard project={{ ...project, logo: undefined, video: undefined }} />)
    expect(screen.getByText('Sistema Sob Medida')).toBeInTheDocument()
  })

  it('renders internal project urls as same-tab links', () => {
    const lp = getAllProjectsDTO().find((p) => p.url === '/omni-saude')
    if (!lp) throw new Error('missing internal project fixture')
    render(<ProjectCard project={lp} />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link).toHaveAttribute('href', '/omni-saude')
      expect(link).not.toHaveAttribute('target', '_blank')
    }
    expect(screen.getByText('Ver landing page')).toBeInTheDocument()
  })

  it('keeps external project urls opening in a new tab', () => {
    const external = getAllProjectsDTO().find((p) => p.url !== undefined && !p.url.startsWith('/'))
    if (!external) throw new Error('missing external project fixture')
    render(<ProjectCard project={external} />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
    expect(screen.getByText('Acessar plataforma')).toBeInTheDocument()
  })
})
