import { useState } from 'react'

/**
 * Cartões que abrem para mostrar mais: um aberto de cada vez. Clicar no que
 * já está aberto fecha. A animação de abrir mora no CSS (grade 0fr → 1fr).
 */
export function useCartoesQueAbrem() {
  const [aberto, setAberto] = useState<string | null>(null)
  const alternar = (id: string) =>
    setAberto((atual) => (atual === id ? null : id))
  return { aberto, alternar }
}
