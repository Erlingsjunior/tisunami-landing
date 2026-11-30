/** Quanto um painel fora de destaque encolhe (1 = tamanho cheio). */
export const ESCALA_MENOR = 0.62

const limitar = (v: number) => Math.min(1, Math.max(0, v))
const suave = (t: number) => t * t * (3 - 2 * t)

/**
 * Dá a volta: a corrente não tem fim, depois do último painel vem o primeiro.
 * Devolve a distância até o destaque já no intervalo [-total/2, total/2).
 */
export function voltaNaCorrente(distancia: number, total: number) {
  const metade = total / 2
  return ((((distancia + metade) % total) + total) % total) - metade
}

/** Índice (0 a total-1) do painel que está em destaque numa posição qualquer. */
export function painelEmDestaque(posicao: number, total: number) {
  return ((Math.round(posicao) % total) + total) % total
}

export type FormaNaCorrente = {
  /** Distância horizontal do centro do painel até o ponto de destaque, em px. */
  x: number
  /** Sobe e desce da boia, em px. */
  y: number
  escala: number
  giro: number
  opacidade: number
  /** 1 no painel em destaque, 0 nos demais: usado para revelar os detalhes. */
  foco: number
  camada: number
}

/**
 * Como fica um painel a `p` posições do destaque (0 = em destaque, positivo =
 * ainda vem, negativo = já passou). O painel em foco é grande e firme; os
 * outros encolhem, boiam e balançam, e os que já passaram vão sumindo.
 */
export function formaNaCorrente(
  p: number,
  largura: number,
  vao: number,
  tempo: number,
): FormaNaCorrente {
  const distancia = Math.abs(p)
  const perto = Math.min(distancia, 1)
  const longe = suave(perto)
  const escala = 1 - (1 - ESCALA_MENOR) * longe
  // Integral da largura de cada painel até aqui: encosta um no outro sem buraco.
  const corrida =
    largura *
      (ESCALA_MENOR * distancia +
        (1 - ESCALA_MENOR) * (perto - perto ** 3 + perto ** 4 / 2)) +
    vao * distancia
  const fase = p * 1.3 - tempo * 0.8
  const passou = p < 0 ? suave(limitar((-p - 0.3) / 1.5)) : 0

  return {
    x: Math.sign(p) * corrida,
    y: Math.sin(fase) * 22 * longe,
    escala,
    giro: Math.cos(fase) * 1.4 * longe,
    opacidade: (1 - 0.3 * longe) * (1 - 0.75 * passou),
    foco: 1 - longe,
    camada: 10 - Math.round(distancia * 2),
  }
}
