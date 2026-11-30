/** Quantos cartões aparecem empilhados ao mesmo tempo. */
export const CARTOES_VISIVEIS = 3

/** Posição do cartão na pilha: 0 é o da frente. */
export function posicaoNaPilha(indice: number, ativo: number, total: number) {
  return (indice - ativo + total) % total
}

export type AlvoDaPilha = {
  x: number
  y: number
  scale: number
  rotation: number
  autoAlpha: number
  filter: string
  zIndex: number
}

/** Para onde vai um cartão em cada posição da pilha. */
export function alvoDaPosicao(posicao: number): AlvoDaPilha {
  if (posicao === 0) {
    return {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      autoAlpha: 1,
      filter: 'brightness(1)',
      zIndex: 30,
    }
  }
  if (posicao === 1) {
    return {
      x: 28,
      y: 16,
      scale: 0.97,
      rotation: 5,
      autoAlpha: 1,
      filter: 'brightness(0.8)',
      zIndex: 20,
    }
  }
  if (posicao === 2) {
    return {
      x: -32,
      y: 30,
      scale: 0.94,
      rotation: -6.5,
      autoAlpha: 1,
      filter: 'brightness(0.6)',
      zIndex: 10,
    }
  }
  return {
    x: 0,
    y: 60,
    scale: 0.88,
    rotation: 0,
    autoAlpha: 0,
    filter: 'brightness(0.4)',
    zIndex: 0,
  }
}
