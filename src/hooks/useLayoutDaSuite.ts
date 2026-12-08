import {
  type KeyboardEvent,
  type PointerEvent as PointerDoReact,
  useEffect,
  useRef,
  useState,
} from 'react'

export type ModoDoAtendente = 'lado' | 'flutuante' | 'fechada'

const CHAVE = 'tisunami-suite-layout-v1'
// menu: abaixo de ESTREITO vira só ícones; o resto vai de FINO a LARGO
const MENU = { icones: 64, estreito: 112, fino: 152, padrao: 224, largo: 320 }
const ATENDENTE = { min: 280, padrao: 384, max: 640 }
const PASSO = 16
const MARGEM = 8

const entre = (valor: number, min: number, max: number) =>
  Math.min(max, Math.max(min, valor))

const larguraDoMenu = (valor: number) =>
  valor < MENU.estreito ? MENU.icones : entre(valor, MENU.fino, MENU.largo)

type Guardado = {
  menu?: number
  atendente?: number
  modo?: ModoDoAtendente
  ultimo?: Exclude<ModoDoAtendente, 'fechada'>
  posicao?: { direita: number; baixo: number }
}

/**
 * O jeito da suíte na tela, que a pessoa ajusta e fica guardado no navegador:
 * a largura do menu (puxando a borda; bem fino vira só ícones), a largura do
 * atendente, e se ele fica preso ao lado, flutuando (dá para arrastar) ou fechado.
 */
export function useLayoutDaSuite() {
  const [menu, setMenu] = useState(MENU.padrao)
  const [atendente, setAtendente] = useState(ATENDENTE.padrao)
  const [modo, setModo] = useState<ModoDoAtendente>('lado')
  const [ultimo, setUltimo] =
    useState<Exclude<ModoDoAtendente, 'fechada'>>('lado')
  const [posicao, setPosicao] = useState({ direita: 16, baixo: 16 })
  const [arrastando, setArrastando] = useState(false)
  const lido = useRef(false)

  // lê o jeito guardado uma vez; no celular o atendente começa fechada
  useEffect(() => {
    try {
      const g = JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Guardado
      if (typeof g.menu === 'number') setMenu(larguraDoMenu(g.menu))
      if (typeof g.atendente === 'number')
        setAtendente(entre(g.atendente, ATENDENTE.min, ATENDENTE.max))
      if (g.modo) setModo(g.modo)
      if (g.ultimo) setUltimo(g.ultimo)
      if (g.posicao) setPosicao(g.posicao)
    } catch {
      // guardado quebrado: fica o padrão
    }
    if (window.matchMedia('(max-width: 1023px)').matches) setModo('fechada')
    lido.current = true
  }, [])

  useEffect(() => {
    if (!lido.current) return
    try {
      localStorage.setItem(
        CHAVE,
        JSON.stringify({ menu, atendente, modo, ultimo, posicao }),
      )
    } catch {
      // vale só nesta visita
    }
  }, [menu, atendente, modo, ultimo, posicao])

  /** Segue o ponteiro até soltar; enquanto isso as janelas de chat não roubam o arraste. */
  const arrastar = (
    evento: PointerDoReact<HTMLElement>,
    aoMover: (dx: number, dy: number) => void,
  ) => {
    if (evento.button !== 0) return
    evento.preventDefault()
    const alvo = evento.currentTarget
    alvo.setPointerCapture(evento.pointerId)
    const x0 = evento.clientX
    const y0 = evento.clientY
    setArrastando(true)
    const mover = (e: PointerEvent) => aoMover(e.clientX - x0, e.clientY - y0)
    const soltar = () => {
      alvo.removeEventListener('pointermove', mover)
      alvo.removeEventListener('pointerup', soltar)
      alvo.removeEventListener('pointercancel', soltar)
      setArrastando(false)
    }
    alvo.addEventListener('pointermove', mover)
    alvo.addEventListener('pointerup', soltar)
    alvo.addEventListener('pointercancel', soltar)
  }

  const porTeclado =
    (mudar: (delta: number) => void) => (evento: KeyboardEvent) => {
      if (evento.key === 'ArrowLeft') mudar(-PASSO)
      else if (evento.key === 'ArrowRight') mudar(PASSO)
      else return
      evento.preventDefault()
    }

  const mudarMenu = (delta: number) =>
    setMenu((antes) =>
      // pelo teclado, sair dos ícones volta direto para o fino
      antes === MENU.icones && delta > 0
        ? MENU.fino
        : larguraDoMenu(antes + delta),
    )
  // o atendente fica à direita: puxar a borda para a esquerda o deixa mais largo
  const mudarAtendente = (delta: number) =>
    setAtendente((antes) => entre(antes - delta, ATENDENTE.min, ATENDENTE.max))

  const abrirAtendente = (qual: Exclude<ModoDoAtendente, 'fechada'>) => {
    setModo(qual)
    setUltimo(qual)
  }

  return {
    arrastando,
    menu: {
      largura: menu,
      soIcones: menu === MENU.icones,
      puxar: (evento: PointerDoReact<HTMLElement>) => {
        const inicio = menu
        arrastar(evento, (dx) => setMenu(larguraDoMenu(inicio + dx)))
      },
      teclas: porTeclado(mudarMenu),
      alternar: () =>
        setMenu((antes) => (antes === MENU.icones ? MENU.padrao : MENU.icones)),
    },
    atendente: {
      largura: atendente,
      modo,
      aberto: modo !== 'fechada',
      posicao,
      puxar: (evento: PointerDoReact<HTMLElement>) => {
        const inicio = atendente
        arrastar(evento, (dx) =>
          setAtendente(entre(inicio - dx, ATENDENTE.min, ATENDENTE.max)),
        )
      },
      teclas: porTeclado(mudarAtendente),
      mover: (evento: PointerDoReact<HTMLElement>) => {
        // só a barra de cima move; os botões dela continuam clicáveis
        if ((evento.target as HTMLElement).closest('button')) return
        const inicio = posicao
        arrastar(evento, (dx, dy) =>
          setPosicao({
            direita: entre(
              inicio.direita - dx,
              MARGEM,
              window.innerWidth - 160,
            ),
            baixo: entre(inicio.baixo - dy, MARGEM, window.innerHeight - 120),
          }),
        )
      },
      alternar: () =>
        modo === 'fechada' ? abrirAtendente(ultimo) : setModo('fechada'),
      soltarOuPrender: () =>
        abrirAtendente(modo === 'flutuante' ? 'lado' : 'flutuante'),
      fechar: () => setModo('fechada'),
      abrir: () => {
        if (modo === 'fechada') abrirAtendente(ultimo)
      },
    },
  }
}
