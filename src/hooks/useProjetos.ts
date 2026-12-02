import { useState } from 'react'

/**
 * Tela dividida do "Feito em casa".
 * Um painel fica aberto por vez: o que recebeu o mouse, o toque ou o foco por
 * último. Ao sair, ele continua aberto, então a seção nunca fica sem destaque.
 */
export function useProjetos(total: number) {
  const [aberto, setAberto] = useState(0)

  return Array.from({ length: total }, (_, indice) => ({
    numero: String(indice + 1).padStart(2, '0'),
    aberto: indice === aberto,
    abrir: () => setAberto(indice),
  }))
}
