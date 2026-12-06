/** Ponto ou direção, em px. */
export type Ponto = { x: number; y: number }

/** O retângulo de um elemento (o que getBoundingClientRect devolve). */
export type Retangulo = {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

/** Onde a seta sai, onde chega e em que direção anda em cada ponta. */
export type Ancoras = {
  inicio: Ponto
  fim: Ponto
  saida: Ponto
  chegada: Ponto
}

/** Para que lado a curva estufa (como o traço solto de quem desenha à mão). */
export type Lado = 1 | -1

/**
 * Jeito da seta: `auto` escolhe pelo lugar dos elementos; `contorno` sai pela
 * direita do primeiro, dá a volta por fora e entra pela direita do segundo
 * (para o que está um embaixo do outro, como a Suíte e o aviso da equipe).
 */
export type FormaDaSeta = 'auto' | 'contorno'

/** Até onde os pontos de controle vão (em px). */
export type Limites = { alcance: number; curva: number }

const LIMITES_PADRAO: Limites = { alcance: 190, curva: 96 }
/** No contorno a volta é curta, para não sair da tela. */
export const LIMITES_DO_CONTORNO: Limites = { alcance: 58, curva: 16 }

const r1 = (n: number) => Math.round(n * 10) / 10
const p = (ponto: Ponto) => `${r1(ponto.x)} ${r1(ponto.y)}`

/**
 * Onde a seta começa e termina entre dois elementos, já na conta do desenho
 * (`origem` = canto da área das setas). Um ao lado do outro: sai da direita e
 * entra pela esquerda. Um embaixo do outro (celular): sai de baixo e entra por
 * cima, de um lado para o outro conforme `lado`, para a seta ir balançando.
 */
export function ancorasEntre(
  a: Retangulo,
  b: Retangulo,
  origem: Ponto,
  lado: Lado,
  forma: FormaDaSeta = 'auto',
): Ancoras {
  const aqui = (x: number, y: number) => ({ x: x - origem.x, y: y - origem.y })
  if (forma === 'contorno') {
    return {
      inicio: aqui(a.right + 6, a.top + a.height * 0.72),
      fim: aqui(b.right + 6, b.top + b.height * 0.5),
      saida: { x: 1, y: 0 },
      chegada: { x: -1, y: 0 },
    }
  }
  if (b.left >= a.right - 12) {
    return {
      inicio: aqui(a.right + 6, a.top + a.height / 2),
      fim: aqui(b.left - 6, b.top + b.height / 2),
      saida: { x: 1, y: 0 },
      chegada: { x: 1, y: 0 },
    }
  }
  if (b.top >= a.bottom - 12) {
    const deA = lado === 1 ? 0.8 : 0.58
    const paraB = lado === 1 ? 0.6 : 0.82
    return {
      inicio: aqui(a.left + a.width * deA, a.bottom + 6),
      fim: aqui(b.left + b.width * paraB, b.top - 6),
      saida: { x: 0, y: 1 },
      chegada: { x: 0, y: 1 },
    }
  }
  const dx = b.left + b.width / 2 - (a.left + a.width / 2)
  const dy = b.top + b.height / 2 - (a.top + a.height / 2)
  const d = Math.hypot(dx, dy) || 1
  return {
    inicio: aqui(a.left + a.width / 2, a.top + a.height / 2),
    fim: aqui(b.left + b.width / 2, b.top + b.height / 2),
    saida: { x: dx / d, y: dy / d },
    chegada: { x: dx / d, y: dy / d },
  }
}

/**
 * Curva solta, como um traço feito à mão: uma bézier cúbica que sai na
 * direção de saída, estufa para um lado e chega na direção de chegada.
 * `tremor` mexe os pontos de controle (a curva "respira" como água).
 */
export function curvaDeMao(
  { inicio, fim, saida, chegada }: Ancoras,
  lado: Lado,
  tremor: Ponto = { x: 0, y: 0 },
  limites: Limites = LIMITES_PADRAO,
) {
  const dx = fim.x - inicio.x
  const dy = fim.y - inicio.y
  const distancia = Math.hypot(dx, dy) || 1
  const normal = { x: -dy / distancia, y: dx / distancia }
  const alcance = Math.min(Math.max(distancia * 0.5, 40), limites.alcance)
  const curva = Math.min(Math.max(distancia * 0.42, 12), limites.curva) * lado
  const c1 = {
    x: inicio.x + saida.x * alcance + normal.x * (curva + tremor.x),
    y: inicio.y + saida.y * alcance + normal.y * (curva + tremor.x),
  }
  const c2 = {
    x: fim.x - chegada.x * alcance + normal.x * (curva * 0.45 + tremor.y),
    y: fim.y - chegada.y * alcance + normal.y * (curva * 0.45 + tremor.y),
  }
  return `M${p(inicio)} C${p(c1)} ${p(c2)} ${p(fim)}`
}

/** Ponta macia da seta: um "v" de traço arredondado, virado para onde a curva chega. */
export function pontaMacia(fim: Ponto, antes: Ponto, tamanho = 8) {
  const dx = fim.x - antes.x
  const dy = fim.y - antes.y
  const d = Math.hypot(dx, dy) || 1
  const u = { x: dx / d, y: dy / d }
  const n = { x: -u.y, y: u.x }
  const asa = (s: number) => ({
    x: fim.x - u.x * tamanho + n.x * tamanho * 0.7 * s,
    y: fim.y - u.y * tamanho + n.y * tamanho * 0.7 * s,
  })
  return `M${p(asa(1))} Q${p({ x: fim.x - u.x * 2, y: fim.y - u.y * 2 })} ${p(fim)} Q${p({ x: fim.x - u.x * 2, y: fim.y - u.y * 2 })} ${p(asa(-1))}`
}

/** Aproxima `atual` de `alvo` (a seta segue o cartão com suavidade). */
export function seguir(atual: Ponto, alvo: Ponto, fator: number): Ponto {
  return {
    x: atual.x + (alvo.x - atual.x) * fator,
    y: atual.y + (alvo.y - atual.y) * fator,
  }
}

/**
 * Prende o retângulo dentro de uma caixa na vertical (a fala que rolou para
 * fora do chat continua soltando a seta da borda do chat).
 */
export function dentroDaCaixa(r: Retangulo, caixa?: Retangulo): Retangulo {
  if (!caixa) return r
  const top = Math.min(Math.max(r.top, caixa.top), caixa.bottom - 12)
  const bottom = Math.max(Math.min(r.bottom, caixa.bottom), top + 12)
  // DOMRect não se espalha com {...r}: os campos vêm um a um.
  return {
    left: r.left,
    right: r.right,
    width: r.width,
    top,
    bottom,
    height: bottom - top,
  }
}

/** Entra devagar, acelera e chega macio. */
export function suave(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}
