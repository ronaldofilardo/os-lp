import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { CadastroShell } from './CadastroShell'
import { OMNISAUDE_APP_LOGIN } from '@/omni-saude/data/navigation'

function openBusinessForm(): void {
  render(<CadastroShell />)
  fireEvent.click(screen.getByRole('button', { name: /Quero integrar/ }))
}

function fillValidBusinessForm(): void {
  fireEvent.change(screen.getByLabelText('Nome da empresa ou razão social'), { target: { value: 'Laboratório Dias' } })
  fireEvent.change(screen.getByLabelText('Nome do responsável'), { target: { value: 'Roberto Dias' } })
  fireEvent.change(screen.getByLabelText('E-mail corporativo'), { target: { value: 'roberto@labdias.com.br' } })
  fireEvent.change(screen.getByLabelText('Telefone ou WhatsApp com DDD'), { target: { value: '(41) 97777-6666' } })
  fireEvent.click(screen.getByRole('checkbox'))
}

describe('CadastroShell', () => {
  it('shows the profile split with both choices', () => {
    render(<CadastroShell />)
    expect(screen.getByRole('heading', { level: 2, name: 'Você é paciente ou emissor?' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Sou Paciente/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Sou Emissor/ })).toBeInTheDocument()
  })

  it('personal flow sends the patient to the app without collecting data', () => {
    render(<CadastroShell />)
    fireEvent.click(screen.getByRole('button', { name: /Começar/ }))
    expect(screen.getByRole('link', { name: 'Criar conta no app' })).toHaveAttribute('href', OMNISAUDE_APP_LOGIN)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('business flow links the LGPD consent to the privacy policy and terms', () => {
    openBusinessForm()
    expect(screen.getByRole('link', { name: 'Política de Privacidade' })).toHaveAttribute('href', '/omni-saude/politica-de-privacidade.pdf')
    expect(screen.getByRole('link', { name: 'Termos de Uso' })).toHaveAttribute('href', '/omni-saude/termos-de-uso.pdf')
  })

  it('blocks an empty submit, marks fields invalid and focuses the first one', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    openBusinessForm()
    fireEvent.click(screen.getByRole('button', { name: 'Solicitar Integração' }))
    const company = screen.getByLabelText('Nome da empresa ou razão social')
    await waitFor(() => expect(company).toHaveFocus())
    expect(company).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('É necessário aceitar o tratamento de dados (LGPD) para enviar.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('posts a valid lead to the API and shows the confirmation', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) })
    vi.stubGlobal('fetch', fetchMock)
    openBusinessForm()
    fillValidBusinessForm()
    fireEvent.click(screen.getByRole('button', { name: 'Solicitar Integração' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Solicitação recebida')
    expect(fetchMock).toHaveBeenCalledWith('/api/omni-saude/leads', expect.objectContaining({ method: 'POST' }))
    expect(JSON.parse(String(fetchMock.mock.calls.at(0)?.[1]?.body))).toMatchObject({ source: 'omni_saude_cadastro', company: 'Laboratório Dias', lgpdConsent: true })
    expect(screen.getByRole('link', { name: /Conversar no WhatsApp/ })).toHaveAttribute('target', '_blank')
  })

  it('keeps the typed data and shows the server error when the API fails', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, json: async () => ({ error: 'Falha interna ao registrar lead do Omni Saúde.' }) })
    vi.stubGlobal('fetch', fetchMock)
    openBusinessForm()
    fillValidBusinessForm()
    fireEvent.click(screen.getByRole('button', { name: 'Solicitar Integração' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Falha interna ao registrar lead do Omni Saúde.')
    expect(screen.getByLabelText('Nome da empresa ou razão social')).toHaveValue('Laboratório Dias')
  })
})
