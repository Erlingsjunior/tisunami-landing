import {
  agitarAgua,
  avancarAgua,
  criarEstadoDaAgua,
  type EstadoDaAgua,
} from '@/utils/fisicaDaAgua'
import { NIVEL_CHEIO } from './criarAgua'
import { fragmentoAgua, verticeAgua } from './shaders'

/**
 * A água das pílulas (botões, controles): o MESMO mar da pílula das abas
 * (mesmo shader, mesma física), sempre cheia até a borda. Todas as pílulas da
 * página dividem um único contexto WebGL: cada uma é desenhada nele e copiada
 * para o próprio canvas 2D. Só as que estão na tela são desenhadas.
 */
export type AguaDaPilula = {
  definirTamanho: (largura: number, altura: number) => void
  definirVisivel: (visivel: boolean) => void
  /** Balança a superfície (mouse passando, foco, toque). */
  agitar: (forca?: number) => void
  remover: () => void
}

type Item = {
  ctx: CanvasRenderingContext2D
  destino: HTMLCanvasElement
  largura: number
  altura: number
  densidade: number
  estado: EstadoDaAgua
  visivel: boolean
}

type Motor = {
  gl: WebGL2RenderingContext
  fonte: HTMLCanvasElement
  u: Record<string, WebGLUniformLocation | null>
}

const itens = new Set<Item>()
let motor: Motor | null = null
let movimento = true
let quadro = 0
let ultimo = 0
let tempo = 3

function compilar(gl: WebGL2RenderingContext, tipo: number, codigo: string) {
  const shader = gl.createShader(tipo)
  if (!shader) throw new Error('shader')
  gl.shaderSource(shader, codigo)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader')
  }
  return shader
}

function ligarMotor(): Motor {
  if (motor) return motor
  const fonte = document.createElement('canvas')
  const gl = fonte.getContext('webgl2', {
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
  gl.bindVertexArray(gl.createVertexArray())
  const u: Motor['u'] = {}
  for (const nome of [
    'uTela',
    'uDensidade',
    'uCorpo',
    'uModos',
    'uTempo',
    'uCalma',
    'uNivel',
    'uVivo',
  ]) {
    u[nome] = gl.getUniformLocation(programa, nome)
  }
  motor = { gl, fonte, u }
  return motor
}

/** Desenha a água de uma pílula no WebGL compartilhado e copia para o canvas dele. */
function desenhar(item: Item) {
  const { gl, fonte, u } = ligarMotor()
  const w = item.destino.width
  const h = item.destino.height
  if (fonte.width < w) fonte.width = w
  if (fonte.height < h) fonte.height = h
  gl.viewport(0, 0, w, h)
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform2f(u.uTela, w, h)
  gl.uniform1f(u.uDensidade, item.densidade)
  // A pílula ocupa o botão inteiro (1px de folga para a borda de vidro).
  gl.uniform4f(u.uCorpo, 1, item.largura - 1, 1, item.altura - 1)
  gl.uniform3f(
    u.uModos,
    item.estado.modos[0],
    item.estado.modos[1],
    item.estado.modos[2],
  )
  gl.uniform1f(u.uTempo, tempo)
  gl.uniform1f(u.uCalma, movimento ? 0 : 1)
  gl.uniform1f(u.uNivel, NIVEL_CHEIO)
  gl.uniform1f(u.uVivo, 1)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  // O desenho fica no canto de baixo do canvas compartilhado.
  item.ctx.clearRect(0, 0, w, h)
  item.ctx.drawImage(fonte, 0, fonte.height - h, w, h, 0, 0, w, h)
}

function laco(agora: number) {
  quadro = 0
  const dt = ultimo ? Math.min((agora - ultimo) / 1000, 0.1) : 1 / 60
  ultimo = agora
  tempo += dt
  let algumVisivel = false
  for (const item of itens) {
    if (!item.visivel) continue
    algumVisivel = true
    avancarAgua(item.estado, { esquerda: 0, direita: item.largura }, dt)
    desenhar(item)
  }
  if (algumVisivel && movimento && !document.hidden) {
    quadro = requestAnimationFrame(laco)
  }
}

function acordar() {
  if (!movimento || quadro || document.hidden) return
  ultimo = 0
  quadro = requestAnimationFrame(laco)
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', acordar)
}

/** Registra o canvas de uma pílula. Sem WebGL2, lança erro (fica a água do CSS). */
export function registrarPilula(
  destino: HTMLCanvasElement,
  opcoes: { movimento: boolean },
): AguaDaPilula {
  ligarMotor()
  movimento = opcoes.movimento
  const ctx = destino.getContext('2d')
  if (!ctx) throw new Error('sem 2d')
  const item: Item = {
    ctx,
    destino,
    largura: 1,
    altura: 1,
    densidade: 1,
    estado: criarEstadoDaAgua(0, 1, 1),
    visivel: false,
  }
  itens.add(item)

  return {
    definirTamanho(largura, altura) {
      item.densidade = Math.min(window.devicePixelRatio || 1, 2)
      item.largura = largura
      item.altura = altura
      item.estado = criarEstadoDaAgua(0, largura, altura)
      destino.width = Math.max(1, Math.round(largura * item.densidade))
      destino.height = Math.max(1, Math.round(altura * item.densidade))
      desenhar(item)
    },
    definirVisivel(visivel) {
      item.visivel = visivel
      if (visivel) {
        desenhar(item)
        acordar()
      }
    },
    agitar(forca = 26) {
      if (!movimento) return
      agitarAgua(item.estado, forca)
      acordar()
    },
    remover() {
      itens.delete(item)
    },
  }
}
