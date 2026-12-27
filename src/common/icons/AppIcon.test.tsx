import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { AppIcon, ICON_MAP } from './index'

describe('AppIcon', () => {
  it('renders a hidden decorative svg with default strokeWidth 1.75', () => {
    const { container } = render(<AppIcon name="shield_lock" className="text-[20px]" />)
    const svg = container.querySelector('svg')

    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('stroke-width', '1.75')
    expect(svg).toHaveClass('w-[1em]', 'h-[1em]', 'shrink-0', 'text-[20px]')
  })

  it('registers all 87 icon names', () => {
    expect(Object.keys(ICON_MAP)).toHaveLength(87)
  })
})
