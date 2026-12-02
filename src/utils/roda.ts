/**
 * Geometria da roda de produtos (SVG com o centro em 0,0).
 * Funções puras: nada de DOM aqui.
 */

export const RAIO_RODA = 290
export const RAIO_MIOLO = 64

const rad = (graus: number) => (graus * Math.PI) / 180
const arred = (n: number) => Math.round(n * 100) / 100

/** Ponto a partir do ângulo (0° = direita, sentido horário) e do raio. */
export function ponto(graus: number, raio: number) {
  return {
    x: arred(Math.cos(rad(graus)) * raio),
    y: arred(Math.sin(rad(graus)) * raio),
  }
}

/** A primeira fatia começa no topo (−90°) e as outras seguem no sentido horário. */
export function angulosDaFatia(indice: number, total: number) {
  const passo = 360 / total
  const inicio = -90 + indice * passo
  return { inicio, fim: inicio + passo, meio: inicio + passo / 2 }
}

/** Caminho da fatia: do miolo até a borda, como um anel cortado. */
export function caminhoDaFatia(
  indice: number,
  total: number,
  raio = RAIO_RODA,
  miolo = RAIO_MIOLO,
) {
  const { inicio, fim } = angulosDaFatia(indice, total)
  const a = ponto(inicio, miolo)
  const b = ponto(inicio, raio)
  const c = ponto(fim, raio)
  const d = ponto(fim, miolo)
  const grande = fim - inicio > 180 ? 1 : 0
  return `M${a.x} ${a.y} L${b.x} ${b.y} A${raio} ${raio} 0 ${grande} 1 ${c.x} ${c.y} L${d.x} ${d.y} A${miolo} ${miolo} 0 ${grande} 0 ${a.x} ${a.y}Z`
}

/** Quanto a fatia ativa "salta" para fora, na direção do seu meio. */
export function deslocamentoDaFatia(
  indice: number,
  total: number,
  distancia: number,
) {
  return ponto(angulosDaFatia(indice, total).meio, distancia)
}

/** Anel ondulado: um círculo cujo raio sobe e desce como a superfície da água. */
export function anelOndulado(
  raio: number,
  amplitude: number,
  ondas: number,
  pontos = 240,
) {
  let d = ''
  for (let i = 0; i <= pontos; i++) {
    const graus = (i / pontos) * 360
    const r = raio + amplitude * Math.sin(rad(graus) * ondas)
    const p = ponto(graus, r)
    d += `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`
  }
  return `${d}Z`
}

/** Divisa entre fatias: um fio d'água que serpenteia do miolo à borda. */
export function fioDaDivisa(
  graus: number,
  raio = RAIO_RODA,
  miolo = RAIO_MIOLO,
  amplitude = 7,
  curvas = 3,
) {
  const passos = 40
  let d = ''
  for (let i = 0; i <= passos; i++) {
    const t = i / passos
    const r = miolo + (raio - miolo) * t
    // desvio perpendicular ao raio: a água não corre em linha reta
    const desvio = amplitude * Math.sin(t * Math.PI * 2 * curvas)
    const base = ponto(graus, r)
    const lado = ponto(graus + 90, desvio)
    d += `${i === 0 ? 'M' : 'L'}${arred(base.x + lado.x)} ${arred(base.y + lado.y)}`
  }
  return d
}

/** Retângulo que cobre a fatia (para a imagem de fundo ficar enquadrada nela). */
export function quadroDaFatia(indice: number, total: number, raio = RAIO_RODA) {
  const centro = ponto(angulosDaFatia(indice, total).meio, raio * 0.5)
  const lado = raio * 2.1
  return {
    x: arred(centro.x - lado / 2),
    y: arred(centro.y - lado / 2),
    largura: arred(lado),
    altura: arred(lado),
  }
}
