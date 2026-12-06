/**
 * Física da água dentro da ampola das abas. Regra pura, sem React nem WebGL.
 *
 * O líquido é um corpo com duas bordas (esquerda e direita), cada uma presa por
 * uma mola ao lugar da aba aberta. Na troca, a borda da frente é mais rígida e
 * sai primeiro: a água se estica, escorre e a de trás vem atrás, como um fluido.
 *
 * A superfície balança nos três primeiros modos de um tanque retangular
 * (cos(nπu), u de 0 a 1 na largura): o modo 1 é a inclinação que vem da
 * aceleração do corpo, o modo 2 é o "abaulado" que vem do esticar e encolher.
 * Cada modo é um oscilador amortecido com a sua própria frequência.
 */

type Mola = { x: number; v: number; a: number }

export type EstadoDaAgua = {
  esquerda: Mola
  direita: Mola
  /** Amplitude (px) e velocidade de cada modo da superfície. */
  modos: [number, number, number]
  velocidades: [number, number, number]
  /** Altura do corpo de água (px), para limitar o balanço. */
  altura: number
}

/** Frequências naturais (Hz) dos três modos: a água "pequena" balança rápido. */
const FREQUENCIAS = [1.65, 2.9, 4.1] as const
/** Amortecimento de cada modo: o balanço morre em pouco mais de um segundo. */
const AMORTECIMENTO = [0.085, 0.11, 0.13] as const
/** Quanto a aceleração (modo 1) e o esticar (modo 2) empurram a superfície. */
const ACOPLAMENTO = [0.0026, 0.0016, 0.0009] as const

/** Mola da borda que vai na frente e da que vem atrás (rigidez, amortecimento). */
const FRENTE = { k: 210, c: 21 }
const TRAS = { k: 95, c: 17 }
/** Parada: abaixo disso tudo está em repouso e o desenho pode dormir. */
const REPOUSO = 0.02

export function criarEstadoDaAgua(
  esquerda: number,
  direita: number,
  altura: number,
): EstadoDaAgua {
  return {
    esquerda: { x: esquerda, v: 0, a: 0 },
    direita: { x: direita, v: 0, a: 0 },
    modos: [0, 0, 0],
    velocidades: [0, 0, 0],
    altura,
  }
}

/** Leva a água direto ao lugar, sem movimento (início, redimensionar, menos movimento). */
export function assentarAgua(
  estado: EstadoDaAgua,
  esquerda: number,
  direita: number,
  altura: number,
) {
  estado.esquerda = { x: esquerda, v: 0, a: 0 }
  estado.direita = { x: direita, v: 0, a: 0 }
  estado.modos = [0, 0, 0]
  estado.velocidades = [0, 0, 0]
  estado.altura = altura
}

function puxar(
  mola: Mola,
  alvo: number,
  { k, c }: { k: number; c: number },
  dt: number,
) {
  const a = k * (alvo - mola.x) - c * mola.v
  mola.v += a * dt
  mola.x += mola.v * dt
  mola.a = a
}

/**
 * Avança a simulação dt segundos em direção ao alvo (bordas da aba aberta).
 * Devolve true enquanto ainda há movimento visível.
 */
export function avancarAgua(
  estado: EstadoDaAgua,
  alvo: { esquerda: number; direita: number },
  dt: number,
): boolean {
  // Passos fixos e curtos: a mola fica estável mesmo se um quadro atrasar.
  const passo = 1 / 240
  let resta = Math.min(dt, 0.1)
  while (resta > 0) {
    const h = Math.min(passo, resta)
    resta -= h

    const indoParaDireita =
      alvo.esquerda + alvo.direita > estado.esquerda.x + estado.direita.x
    puxar(estado.esquerda, alvo.esquerda, indoParaDireita ? TRAS : FRENTE, h)
    puxar(estado.direita, alvo.direita, indoParaDireita ? FRENTE : TRAS, h)

    // O corpo acelera para um lado: a superfície inclina para o outro (inércia).
    const aceleracao = (estado.esquerda.a + estado.direita.a) / 2
    // Esticar e encolher: a água sobe no meio e desce nas pontas, e volta.
    const esticar = estado.direita.a - estado.esquerda.a
    const forcas = [-aceleracao, esticar, -aceleracao * 0.5]

    for (let n = 0; n < 3; n++) {
      const w = 2 * Math.PI * FREQUENCIAS[n]
      const z = AMORTECIMENTO[n]
      const a =
        -w * w * estado.modos[n] -
        2 * z * w * estado.velocidades[n] +
        ACOPLAMENTO[n] * forcas[n] * w
      estado.velocidades[n] += a * h
      estado.modos[n] += estado.velocidades[n] * h
    }
  }

  // A água não sai da ampola: o balanço tem teto proporcional à altura.
  const teto = estado.altura * 0.34
  for (let n = 0; n < 3; n++) {
    const limite = teto / (n + 1)
    if (Math.abs(estado.modos[n]) > limite) {
      estado.modos[n] = Math.sign(estado.modos[n]) * limite
      estado.velocidades[n] *= 0.5
    }
  }

  const parado =
    Math.abs(alvo.esquerda - estado.esquerda.x) < REPOUSO &&
    Math.abs(alvo.direita - estado.direita.x) < REPOUSO &&
    Math.abs(estado.esquerda.v) + Math.abs(estado.direita.v) < REPOUSO &&
    estado.modos.every((m) => Math.abs(m) < REPOUSO) &&
    estado.velocidades.every((v) => Math.abs(v) < REPOUSO * 4)
  return !parado
}

/**
 * Um toque na água parada (ex.: o mouse passou no botão): empurra os modos da
 * superfície e ela balança e volta a assentar sozinha. forca em px/s.
 */
export function agitarAgua(estado: EstadoDaAgua, forca: number) {
  estado.velocidades[0] += forca
  estado.velocidades[1] -= forca * 0.6
  estado.velocidades[2] += forca * 0.3
}
