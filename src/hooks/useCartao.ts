import { useRef } from 'react'
import type { Oceano } from '@/lib/oceano/criarOceano'
import type { CartaoTemplateProps } from '@/templates/CartaoTemplate/CartaoTemplate.types'

/** Toda a lógica da tela Cartao mora aqui, não no TSX. */
export function useCartao(dados: CartaoTemplateProps) {
  const oceanoRef = useRef<Oceano | null>(null)

  const registrarOceano = (oceano: Oceano) => {
    oceanoRef.current = oceano
  }

  // A cada virada do cartão, um pulso elétrico cruza o mar.
  const pulsarOMar = () => oceanoRef.current?.dispararPulso()

  return { ...dados, registrarOceano, pulsarOMar }
}
