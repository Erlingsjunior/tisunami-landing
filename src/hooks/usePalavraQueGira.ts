import { useEffect, useState } from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Tempo padrão que cada palavra fica à vista antes de dar a vez à próxima. */
const INTERVALO = 2200

/**
 * Índice da palavra da vez, que gira sem parar (a palavra-chave da chamada
 * final). Com "reduzir movimento" fica na primeira; com a aba do navegador em
 * segundo plano, não gasta nada.
 */
export function usePalavraQueGira(total: number, intervalo = INTERVALO) {
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    if (total < 2 || prefereMenosMovimento()) return
    const relogio = window.setInterval(() => {
      if (!document.hidden) setAtual((i) => (i + 1) % total)
    }, intervalo)
    return () => window.clearInterval(relogio)
  }, [total, intervalo])

  return atual
}
