'use client'

import { useEffect, useState } from 'react'

const SCROLL_THRESHOLD = 280

/**
 * A barra fixa aparece depois do hero e some quando o formulário (#contato)
 * ou o rodapé entram na tela, para não cobrir CNPJ e links legais.
 * Usa IntersectionObserver: sem leitura de layout a cada evento de rolagem.
 */
export function useStickyCtaVisibility(): boolean {
  const [isPastHero, setIsPastHero] = useState(false)
  const [isBlocked, setIsBlocked] = useState(false)

  useEffect(() => {
    const updateScroll = (): void => setIsPastHero(window.scrollY > SCROLL_THRESHOLD)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    const targets = [document.getElementById('contato'), document.querySelector('footer')].filter(
      (node): node is HTMLElement => node !== null
    )
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setIsBlocked(visible.size > 0)
    })
    for (const target of targets) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return isPastHero && !isBlocked
}
