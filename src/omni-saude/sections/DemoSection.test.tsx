import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { DemoSection } from './DemoSection'
import { SITE } from '@/config/site'

describe('DemoSection', () => {
  it('renders the demo heading and every form field', () => {
    render(<DemoSection />)
    expect(screen.getByRole('heading', { level: 2, name: 'Solicitar demonstração' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nome Completo')).toBeInTheDocument()
    expect(screen.getByLabelText('E-mail Corporativo')).toBeInTheDocument()
    expect(screen.getByLabelText('Mensagem (Opcional)')).toBeInTheDocument()
  })

  it('is anchored to the solicitar-demo section', () => {
    const { container } = render(<DemoSection />)
    expect(container.querySelector('section')).toHaveAttribute('id', 'solicitar-demo')
  })

  it('dispatches lead with LGPD consent and opens WhatsApp after API succeeds', async () => {
    const open = vi.fn()
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    Object.defineProperty(window, 'open', { value: open, writable: true, configurable: true })
    vi.stubGlobal('fetch', fetchMock)

    render(<DemoSection />)
    fireEvent.change(screen.getByLabelText('Nome Completo'), { target: { value: 'João' } })
    fireEvent.change(screen.getByLabelText('E-mail Corporativo'), { target: { value: 'joao@lab.com.br' } })
    fireEvent.change(screen.getByLabelText(/WhatsApp|Telefone/i), { target: { value: '(41) 99999-8888' } })
    fireEvent.change(screen.getByLabelText(/Laboratório|Instituição|Empresa/i), { target: { value: 'Lab Vida' } })
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: /Solicitar Demonstração/ }))

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1))
    const [url] = open.mock.calls[0] as [string]
    expect(url.startsWith(`${SITE.whatsapp.url}?text=`)).toBe(true)
    expect(decodeURIComponent(url)).toContain('João')
    expect(decodeURIComponent(url)).toContain('joao@lab.com.br')

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/omni-saude/leads',
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('"lgpdConsent":true'),
      })
    )
  })
})
