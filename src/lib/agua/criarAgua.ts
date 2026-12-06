import {
  assentarAgua,
  avancarAgua,
  criarEstadoDaAgua,
  type EstadoDaAgua,
} from '@/utils/fisicaDaAgua'
import { fragmentoAgua, verticeAgua } from './shaders'

/** Superfície um pouco acima do vidro: a pílula fica cheia até a borda. */
export const NIVEL_CHEIO = -2.5

export type LugarDaAgua = {
  esquerda: number
  direita: number
  topo: number
  base: number
}

export type Agua = {
  /** Tamanho da ampola em px CSS. */
  definirTamanho: (largura: number, altura: number) => void
  /** Aba aberta. imediato = a água já aparece lá, sem escorrer. */
  definirLugar: (lugar: LugarDaAgua, imediato?: boolean) => void
  iniciar: () => void
  pausar: () => void
  destruir: () => void
}

export type OpcoesAgua = {
  /** false = respeita "reduzir movimento": a água troca de lugar sem escorrer nem balançar. */
  movimento: boolean
}

function compilar(gl: WebGL2RenderingContext, tipo: number, fonte: string) {
  const shader = gl.createShader(tipo)
  if (!shader) throw new Error('shader')
  gl.shaderSource(shader, fonte)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader')
  }
  return shader
}

/**
 * Liga a água das abas a um <canvas> em WebGL2 puro (leve: sem Three.js).
 * Sem WebGL2, lança erro e quem chamou mantém a água simples em CSS.
 */
export function criarAgua(
  canvas: HTMLCanvasElement,
  { movimento }: OpcoesAgua,
): Agua {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  })
  if (!gl) throw new Error('sem webgl2')

  const programa = gl.createProgram()
  gl.attachShader(programa, compilar(gl, gl.VERTEX_SHADER, verticeAgua))
  gl.attachShader(programa, compilar(gl, gl.FRAGMENT_SHADER, fragmentoAgua))
  gl.linkProgram(programa)
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(programa) ?? 'programa')
  }
  // biome-ignore lint/correctness/useHookAtTopLevel: é o WebGL, não um hook do React
  gl.useProgram(programa)
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)

  const local = (nome: string) => gl.getUniformLocation(programa, nome)
  const uTela = local('uTela')
  const uDensidade = local('uDensidade')
  const uCorpo = local('uCorpo')
  const uModos = local('uModos')
  const uTempo = local('uTempo')
  const uCalma = local('uCalma')
  const uNivel = local('uNivel')

  let densidade = 1
  let estado: EstadoDaAgua | null = null
  let alvo: LugarDaAgua | null = null
  let quadro = 0
  let ultimo = 0
  let tempo = 7
  let rodando = false
  let mexendo = false

  const desenhar = () => {
    if (!estado || !alvo) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(uTela, canvas.width, canvas.height)
    gl.uniform1f(uDensidade, densidade)
    gl.uniform4f(
      uCorpo,
      estado.esquerda.x,
      estado.direita.x,
      alvo.topo,
      alvo.base,
    )
    gl.uniform3f(uModos, estado.modos[0], estado.modos[1], estado.modos[2])
    gl.uniform1f(uTempo, tempo)
    gl.uniform1f(uCalma, movimento ? 0 : 1)
    gl.uniform1f(uNivel, NIVEL_CHEIO)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const laco = (agora: number) => {
    quadro = 0
    if (!rodando) return
    const dt = ultimo ? (agora - ultimo) / 1000 : 1 / 60
    ultimo = agora
    if (estado && alvo) {
      tempo += Math.min(dt, 0.1)
      mexendo = avancarAgua(estado, alvo, dt)
    }
    desenhar()
    // Com movimento, a água nunca para de todo (ondinhas e bolhas).
    if (movimento || mexendo) quadro = requestAnimationFrame(laco)
  }

  const acordar = () => {
    if (rodando && !quadro) {
      ultimo = 0
      quadro = requestAnimationFrame(laco)
    }
  }

  return {
    definirTamanho(largura, altura) {
      densidade = Math.min(window.devicePixelRatio || 1, 2.5)
      canvas.width = Math.max(1, Math.round(largura * densidade))
      canvas.height = Math.max(1, Math.round(altura * densidade))
      desenhar()
    },
    definirLugar(lugar, imediato = false) {
      const altura = lugar.base - lugar.topo
      if (!estado) {
        estado = criarEstadoDaAgua(lugar.esquerda, lugar.direita, altura)
      } else if (imediato || !movimento) {
        assentarAgua(estado, lugar.esquerda, lugar.direita, altura)
      }
      estado.altura = altura
      alvo = lugar
      desenhar()
      acordar()
    },
    iniciar() {
      rodando = true
      acordar()
    },
    pausar() {
      rodando = false
      cancelAnimationFrame(quadro)
      quadro = 0
    },
    destruir() {
      rodando = false
      cancelAnimationFrame(quadro)
      gl.deleteProgram(programa)
      gl.deleteVertexArray(vao)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
