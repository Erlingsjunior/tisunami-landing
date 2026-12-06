import { useEffect, useState } from 'react'
import { ABRE_CONTATO } from '@/content/atalhos'

/**
 * Liga os links "Falar com uma pessoa" (href = ABRE_CONTATO) à janela de
 * contato: o clique abre a janela em vez de sair da página.
 */
export function useAbreContato() {
  const [aberta, setAberta] = useState(false)

  useEffect(() => {
    const aoClicar = (evento: MouseEvent) => {
      const link = (evento.target as Element | null)?.closest?.('a[href]')
      if (link?.getAttribute('href') !== ABRE_CONTATO) return
      evento.preventDefault()
      setAberta(true)
    }
    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
  }, [])

  return {
    aberta,
    abrir: () => setAberta(true),
    fechar: () => setAberta(false),
  }
}
