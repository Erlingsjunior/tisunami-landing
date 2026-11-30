import {
  BackSide,
  DoubleSide,
  LinearMipmapLinearFilter,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from 'three'
import {
  fragmentoCeu,
  fragmentoCortina,
  fragmentoMar,
  verticeCeu,
  verticeCortina,
  verticeMar,
} from './shaders'

export type Oceano = {
  /** 0 = mar calmo; 1 = a onda gigante sobre a câmera. */
  definirProgresso: (valor: number) => void
  /** Solta um pulso elétrico que varre o mar de quem olha até o horizonte. */
  dispararPulso: () => void
  /** Posição do ponteiro, de -1 a 1 em cada eixo. */
  definirPonteiro: (x: number, y: number) => void
  iniciar: () => void
  pausar: () => void
  destruir: () => void
}

export type OpcoesOceano = {
  /** false = respeita "reduzir movimento": o mar fica parado e só redesenha quando o progresso muda. */
  movimento: boolean
  /** true = aparelho modesto: menos pixels e menos detalhe. */
  economico: boolean
}

const limitar = (v: number) => Math.min(1, Math.max(0, v))

/** Segundos que o pulso elétrico do clique leva para cruzar o mar. */
const DURACAO_DO_PULSO = 1.7

/** smoothstep do GLSL, para a câmera acompanhar as curvas do shader. */
function suave(inicio: number, fim: number, v: number) {
  const t = limitar((v - inicio) / (fim - inicio))
  return t * t * (3 - 2 * t)
}

export function criarOceano(
  canvas: HTMLCanvasElement,
  { movimento, economico }: OpcoesOceano,
): Oceano {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: !economico,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, economico ? 1.25 : 1.75),
  )

  const cena = new Scene()
  const camera = new PerspectiveCamera(46, 1, 0.1, 1800)
  const alvo = new Vector3()

  const luz = new Vector3()
  // Atlas de caracteres do mar digital. Com mipmaps e filtro anisotrópico o
  // código miúdo não serrilha na água vista de lado.
  const glifos = new TextureLoader().load('/texturas/glifos.png')
  glifos.minFilter = LinearMipmapLinearFilter
  glifos.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  const uniformes = {
    uTempo: { value: movimento ? 0 : 12 },
    uProgresso: { value: 0 },
    uLuz: { value: luz },
    uProporcao: { value: 1 },
    // Silhueta da arraia vista de cima; vira sombra sob a água calma.
    uArraia: { value: new TextureLoader().load('/texturas/arraia.png') },
    // Atlas de caracteres do mar digital.
    uGlifos: { value: glifos },
    uPulso: { value: -1 },
    uGrao: { value: 0.001 },
  }

  // Mar grande o bastante para a onda ser vista nascendo a centenas de metros.
  const malha = economico ? [200, 360] : [300, 520]
  const geometriaMar = new PlaneGeometry(760, 540, malha[0], malha[1])
  geometriaMar.rotateX(-Math.PI / 2)
  const materialMar = new ShaderMaterial({
    uniforms: uniformes,
    vertexShader: verticeMar,
    fragmentShader: fragmentoMar,
    defines: { OITAVAS: economico ? 2 : 3 },
    side: DoubleSide,
  })
  const mar = new Mesh(geometriaMar, materialMar)
  mar.position.z = -240
  mar.frustumCulled = false
  cena.add(mar)

  const geometriaCeu = new SphereGeometry(800, 32, 16)
  const materialCeu = new ShaderMaterial({
    uniforms: uniformes,
    vertexShader: verticeCeu,
    fragmentShader: fragmentoCeu,
    side: BackSide,
    depthWrite: false,
  })
  const ceu = new Mesh(geometriaCeu, materialCeu)
  ceu.renderOrder = -1
  ceu.frustumCulled = false
  cena.add(ceu)

  // A quebra da onda: um retângulo em tela cheia desenhado por cima de tudo.
  const geometriaCortina = new PlaneGeometry(2, 2)
  const materialCortina = new ShaderMaterial({
    uniforms: uniformes,
    vertexShader: verticeCortina,
    fragmentShader: fragmentoCortina,
    defines: { OITAVAS: economico ? 3 : 4 },
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
  const cortina = new Mesh(geometriaCortina, materialCortina)
  cortina.renderOrder = 10
  cortina.frustumCulled = false
  cena.add(cortina)

  let fovBase = 46
  let progressoAlvo = 0
  let progresso = 0
  let ponteiroAlvoX = 0
  let ponteiroAlvoY = 0
  let ponteiroX = 0
  let ponteiroY = 0
  let rodando = false
  let pulso = -1
  let quadro = 0
  let ultimo = 0

  // Quanto de ângulo cabe em um pixel: muda com a altura da tela e com a lente.
  function medirGrao() {
    const foco =
      (canvas.clientHeight || 1) / 2 / Math.tan((camera.fov * Math.PI) / 360)
    uniformes.uGrao.value = 1 / foco
  }

  function ajustarTamanho() {
    const largura = canvas.clientWidth || 1
    const altura = canvas.clientHeight || 1
    renderer.setSize(largura, altura, false)
    camera.aspect = largura / altura
    uniformes.uProporcao.value = camera.aspect
    // Em tela em pé o campo de visão abre, para o horizonte não ficar estreito.
    const emPe = camera.aspect < 1
    fovBase = emPe ? 62 : 46
    camera.fov = fovBase
    camera.updateProjectionMatrix()
    medirGrao()
    // A lua acompanha o formato da tela: sempre rente à borda direita,
    // fora do caminho do título.
    // Em pé a tela enxerga uma faixa estreita do mar: a malha encolhe na
    // largura e ganha densidade onde importa.
    mar.scale.x = emPe ? 0.45 : 1
    const meiaLargura = Math.tan((camera.fov * Math.PI) / 360) * camera.aspect
    luz.set(meiaLargura * 0.84, 0.13, -1).normalize()
  }

  function posicionarCamera() {
    const p = progresso
    // Mesmas curvas do shader: onde a crista está e que altura ela tem.
    const chegada = suave(0.1, 1, p)
    const quebra = suave(0.84, 1, p)
    const cristaZ = -400 + 366 * chegada ** 1.5
    const cristaY = 88 * suave(0.04, 0.6, p)
    // Começa do alto, vendo longe; conforme a onda chega, a câmera abaixa
    // até rente à água e o olhar sobe até a crista.
    const descida = suave(0.25, 0.9, p)
    const altura = 7 - 5.4 * descida
    const horizonte = altura + 6.2
    const olhar = suave(0.45, 0.9, p)
    camera.position.set(ponteiroX * 1.6, altura + ponteiroY * 0.5, 16)
    // Na quebra o chão treme: um balanço curto, só para quem aceita movimento.
    const tremor = movimento ? quebra * (1 - quebra) * 4 : 0
    const t = uniformes.uTempo.value
    camera.position.x += Math.sin(t * 31) * 0.35 * tremor
    camera.position.y += Math.sin(t * 43 + 1.7) * 0.28 * tremor
    alvo.set(
      ponteiroX * 6,
      horizonte + (cristaY * 0.72 - horizonte) * olhar,
      -80 + (cristaZ + 80) * olhar,
    )
    camera.lookAt(alvo)
    // A lente abre no final e a onda parece ainda maior.
    const fov = fovBase + 14 * quebra
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov
      camera.updateProjectionMatrix()
      medirGrao()
    }
  }

  function desenhar() {
    uniformes.uProgresso.value = progresso
    posicionarCamera()
    renderer.render(cena, camera)
  }

  function ciclo(agora: number) {
    if (!rodando) return
    const dt = Math.min(0.05, (agora - ultimo) / 1000 || 0)
    ultimo = agora
    uniformes.uTempo.value += dt
    // O pulso do clique cruza o mar em pouco mais de um segundo e meio.
    if (pulso >= 0) {
      pulso += dt / DURACAO_DO_PULSO
      if (pulso >= 1) pulso = -1
      uniformes.uPulso.value = pulso
    }
    const suaviza = Math.min(1, dt * 7)
    progresso += (progressoAlvo - progresso) * suaviza
    ponteiroX += (ponteiroAlvoX - ponteiroX) * Math.min(1, dt * 3)
    ponteiroY += (ponteiroAlvoY - ponteiroY) * Math.min(1, dt * 3)
    desenhar()
    quadro = requestAnimationFrame(ciclo)
  }

  const observador = new ResizeObserver(() => {
    ajustarTamanho()
    if (!rodando) desenhar()
  })
  observador.observe(canvas)
  ajustarTamanho()
  desenhar()

  return {
    definirProgresso(valor) {
      progressoAlvo = limitar(valor)
      if (!movimento) {
        progresso = progressoAlvo
        desenhar()
      }
    },
    dispararPulso() {
      if (movimento) pulso = 0
    },
    definirPonteiro(x, y) {
      if (!movimento) return
      ponteiroAlvoX = x
      ponteiroAlvoY = y
    },
    iniciar() {
      if (rodando || !movimento) return
      rodando = true
      ultimo = performance.now()
      quadro = requestAnimationFrame(ciclo)
    },
    pausar() {
      rodando = false
      cancelAnimationFrame(quadro)
    },
    destruir() {
      rodando = false
      cancelAnimationFrame(quadro)
      observador.disconnect()
      geometriaMar.dispose()
      materialMar.dispose()
      geometriaCeu.dispose()
      materialCeu.dispose()
      geometriaCortina.dispose()
      materialCortina.dispose()
      uniformes.uArraia.value.dispose()
      glifos.dispose()
      renderer.dispose()
    },
  }
}
