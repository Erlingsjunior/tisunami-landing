import type { CartaoTemplateProps } from '@/templates/CartaoTemplate/CartaoTemplate.types'

/** Toda a lógica da tela Cartao mora aqui, não no TSX. */
export function useCartao(dados: CartaoTemplateProps) {
  return { ...dados }
}
