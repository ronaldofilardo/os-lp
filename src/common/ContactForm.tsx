'use client'

import { useContactForm } from '@/hooks'
import { CONTACT_INTEREST_OPTIONS, ContactFormSuccess } from './ContactFormFeedback'

const INPUT_CLASS =
  'skeuo-input w-full h-11 px-3 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a2f51]'
const LABEL_CLASS = 'text-xs font-semibold text-slate-700'

export function ContactForm(): React.JSX.Element {
  const { formData, isSubmitting, submitError, submitSuccess, handleChange, handleSubmit } = useContactForm({
    redirectTo: '/obrigado',
  })

  if (submitSuccess) {
    return <ContactFormSuccess />
  }

  return (
    <form onSubmit={handleSubmit} className="skeuo-card flex flex-col gap-space-xs p-space-md md:p-space-lg rounded-2xl">
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-name" className={LABEL_CLASS}>Nome completo</label>
        <input
          id="contact-name" name="fullName" type="text"
          value={formData.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          className={INPUT_CLASS} placeholder="Ex.: Lucas Mendes" required
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-email" className={LABEL_CLASS}>E-mail corporativo</label>
          <input
            id="contact-email" name="email" type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={INPUT_CLASS} placeholder="lucas@suaempresa.com.br" required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-whatsapp" className={LABEL_CLASS}>WhatsApp / Telefone direto</label>
          <input
            id="contact-whatsapp" name="whatsapp" type="tel"
            value={formData.whatsapp}
            onChange={(e) => handleChange('whatsapp', e.target.value)}
            className={INPUT_CLASS} placeholder="(41) 99999-9999" required
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-interest" className={LABEL_CLASS}>Tipo de demanda principal</label>
        <select
          id="contact-interest" name="interestType" aria-label="Tipo de demanda principal"
          value={formData.interestType}
          onChange={(e) => handleChange('interestType', e.target.value)}
          className={INPUT_CLASS}
        >
          {CONTACT_INTEREST_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-message" className={LABEL_CLASS}>Qual o principal gargalo operacional da sua empresa hoje?</label>
        <textarea
          id="contact-message" name="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          rows={5} className={`${INPUT_CLASS} h-auto py-3 resize-none`}
          placeholder="Descreva brevemente sua operação, sistemas atuais ou processos manuais que estão travando o crescimento do negócio..."
          required
        />
      </div>
      <label htmlFor="contact-lgpd" className="flex items-start gap-2 py-1 cursor-pointer">
        <input
          id="contact-lgpd" name="lgpdConsent" type="checkbox"
          checked={formData.lgpdConsent}
          onChange={(e) => handleChange('lgpdConsent', e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600 focus-visible:outline-2 focus-visible:outline-[#0a2f51]"
          required
        />
        <span className="text-xs text-slate-600 leading-relaxed">
          Autorizo o contato da Omni Sistemas e o tratamento dos meus dados conforme a LGPD, apenas para responder sobre este diagnóstico técnico.
        </span>
      </label>
      {submitError && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">{submitError}</div>
      )}
      <button
        type="submit" disabled={isSubmitting}
        className="skeuo-button-primary w-full h-11 px-space-md py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? 'Enviando Dados...' : 'Solicitar Diagnóstico Técnico de Viabilidade'}
      </button>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
        <span>Triagem técnica por Arquiteto Sênior</span>
        <span>Sem compromisso</span>
        <span>Sigilo garantido</span>
      </div>
    </form>
  )
}
