import { fragmentoFundo, verticeFundo } from './shaders'

export type Fundo = {
  definirTamanho: (largura: number, altura: number) => void
  definirRolagem: (px: number) => void
  definirPonteiro: (x: number, y: number) => void
  iniciar: () => void
  pausar: () => void
  destruir: () => void
}

export type OpcoesFundo = {
  /** false = respeita "reduzir movimento": um quadro só, parado. */
  movimento: boolean
  /** Aparelho modesto: desenha em resolução menor. */
  economico: boolean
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
 * Liga o fundo vivo a um <canvas> em WebGL2 puro (sem Three.js, para ser leve).
 * O fundo é suave e não precisa de nitidez: desenha em meia resolução e o
 * navegador amplia, o que mantém 60 quadros por segundo no celular.
 */
export function criarFundo(
  canvas: HTMLCanvasElement,
  { movimento, economico }: OpcoesFundo,
): Fundo {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  })
  if (!gl) throw new Error('sem webgl2')

  const programa = gl.createProgram()
  gl.attachShader(programa, compilar(gl, gl.VERTEX_SHADER, verticeFundo))
  gl.attachShader(programa, compilar(gl, gl.FRAGMENT_SHADER, fragmentoFundo))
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
  const uTempo = local('uTempo')
  const uRolagem = local('uRolagem')
  const uPonteiro = local('uPonteiro')
  const uCalma = local('uCalma')

  const escala = economico ? 0.35 : 0.5
  let rolagem = 0
  let alvoX = 0
  let alvoY = 0
  let ponteiroX = 0
  let ponteiroY = 0
  let tempo = 11
  let ultimo = 0
  let quadro = 0
  let rodando = false

  const desenhar = () => {
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uTela, canvas.width, canvas.height)
    gl.uniform1f(uTempo, tempo)
    // A rolagem chega em px CSS; o shader trabalha em px do canvas.
    gl.uniform1f(uRolagem, rolagem * escala)
    gl.uniform2f(uPonteiro, ponteiroX, ponteiroY)
    gl.uniform1f(uCalma, movimento ? 0 : 1)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const laco = (agora: number) => {
    quadro = 0
    if (!rodando) return
    const dt = ultimo ? Math.min((agora - ultimo) / 1000, 0.1) : 1 / 60
    ultimo = agora
    tempo += dt
    // O ponteiro puxa a luz com atraso, como água.
    ponteiroX += (alvoX - ponteiroX) * Math.min(1, dt * 2.5)
    ponteiroY += (alvoY - ponteiroY) * Math.min(1, dt * 2.5)
    desenhar()
    quadro = requestAnimationFrame(laco)
  }

  return {
    definirTamanho(largura, altura) {
      canvas.width = Math.max(1, Math.round(largura * escala))
      canvas.height = Math.max(1, Math.round(altura * escala))
      desenhar()
    },
    definirRolagem(px) {
      rolagem = px
      if (!movimento) desenhar()
    },
    definirPonteiro(x, y) {
      alvoX = x
      alvoY = y
    },
    iniciar() {
      if (!movimento) {
        desenhar()
        return
      }
      if (rodando) return
      rodando = true
      ultimo = 0
      quadro = requestAnimationFrame(laco)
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
