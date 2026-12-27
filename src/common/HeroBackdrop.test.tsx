import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { installMatchMedia } from '@/test/mocks'
import { HeroBackdrop } from './HeroBackdrop'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

describe('HeroBackdrop', () => {
  it('renders the hero background video muted, looping and inline', () => {
    const { container } = render(<HeroBackdrop />)
    const video = container.querySelector('video')
    expect(video).toBeInTheDocument()
    expect(video).toHaveAttribute('src', '/hero-bg.mp4')
    expect(video).toHaveProperty('muted', true)
    expect(video).toHaveProperty('loop', true)
    expect(video).toHaveAttribute('playsinline')
  })

  it('is decorative: hidden from assistive tech and ignores pointer events', () => {
    const { container } = render(<HeroBackdrop />)
    const layer = container.firstElementChild
    expect(layer).toHaveAttribute('aria-hidden', 'true')
    expect(layer).toHaveClass('pointer-events-none')
  })

  it('disables autoplay when prefers-reduced-motion is active', () => {
    installMatchMedia({ [REDUCED_MOTION_QUERY]: true })
    const { container } = render(<HeroBackdrop />)
    const video = container.querySelector('video')
    expect(video).toHaveProperty('autoplay', false)
  })
})
