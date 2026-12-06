import {
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Quanto tempo cada celular fica na frente antes de o leque girar. */
const TEMPO_NA_FRENTE = 4200
/** Depois que o mouse sai, espera isso para voltar a girar sozinho. */
const VOLTA_DEPOIS_DO_MOUSE = 2000
/** Depois que o dedo solta, espera isso para voltar a girar sozinho. */
const VOLTA_DEPOIS_DO_DEDO = 3500
/** Mouse parado em cima de um celular por isso já traz ele à frente. */
const INTENCAO = 160
/** Enquanto o leque se rearruma, o mouse não troca de novo (evita cascata). */
const REARRUMANDO = 650
/** Deslize mínimo do dedo, em px, para trocar de celular. */
const DESLIZE_MINIMO = 40

/**
 * O leque de celulares do Boraí:
 * - gira sozinho, trazendo o próximo celular à frente a cada poucos segundos;
 * - com o mouse, o foco ou o dedo nele, para de girar por completo e quem
 *   escolhe é a pessoa: passar o mouse (ou clicar) num celular de lado ou num
 *   pontinho traz aquele à frente; no celular, o deslize do dedo troca; no
 *   teclado, as setas trocam;
 * - ao sair, volta a girar sozinho depois de uns segundos, a partir do
 *   celular que ficou na frente;
 * - não gira fora da tela nem com "reduzir movimento".
 * Devolve a posição de cada celular em relação ao da frente (-2 a 2), que o
 * CSS transforma em leque (de lado, girado, menor e desfocado).
 */
export function useLequeDoBorai(total: number) {
  const [ativo, setAtivo] = useState(0)
  const [segurando, setSegurando] = useState(false)
  const [visivel, setVisivel] = useState(false)
  const raizRef = useRef<HTMLElement>(null)
  const toque = useRef<{ x: number; y: number } | null>(null)
  const volta = useRef(0)
  const intencao = useRef(0)
  const ultimaTroca = useRef(0)

  // Só gira quando está na tela.
  useEffect(() => {
    const raiz = raizRef.current
    if (!raiz) return
    const observador = new IntersectionObserver(([e]) =>
      setVisivel(e?.isIntersecting ?? false),
    )
    observador.observe(raiz)
    return () => observador.disconnect()
  }, [])

  // O relógio recomeça a cada troca: o celular escolhido fica o tempo inteiro.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `ativo` reinicia o relógio de propósito.
  useEffect(() => {
    if (!visivel || segurando || prefereMenosMovimento()) return
    const relogio = window.setTimeout(
      () => setAtivo((a) => (a + 1) % total),
      TEMPO_NA_FRENTE,
    )
    return () => window.clearTimeout(relogio)
  }, [visivel, segurando, total, ativo])

  useEffect(
    () => () => {
      window.clearTimeout(volta.current)
      window.clearTimeout(intencao.current)
    },
    [],
  )

  const irPara = useCallback(
    (i: number) => {
      const alvo = ((i % total) + total) % total
      setAtivo((a) => {
        if (a !== alvo) ultimaTroca.current = performance.now()
        return alvo
      })
    },
    [total],
  )

  const segurar = useCallback(() => {
    window.clearTimeout(volta.current)
    setSegurando(true)
  }, [])
  const soltarDepois = useCallback((espera: number) => {
    window.clearTimeout(volta.current)
    window.clearTimeout(intencao.current)
    volta.current = window.setTimeout(() => setSegurando(false), espera)
  }, [])

  /** Mouse em cima de um celular ou pontinho: traz à frente sem cascata. */
  const mirar = (i: number) => {
    window.clearTimeout(intencao.current)
    const espera = Math.max(
      INTENCAO,
      REARRUMANDO - (performance.now() - ultimaTroca.current),
    )
    intencao.current = window.setTimeout(() => irPara(i), espera)
  }
  const desmirar = () => window.clearTimeout(intencao.current)

  /** Posição em relação ao da frente: 0 é a frente, negativo à esquerda. */
  const posicao = (i: number) => {
    let p = (((i - ativo) % total) + total) % total
    if (p > total / 2) p -= total
    return p
  }

  /** Variáveis que o CSS usa para abrir o leque. */
  const estilo = (i: number) => {
    const p = posicao(i)
    return { '--pos': p, '--abs': Math.abs(p) } as CSSProperties
  }

  const aoComecarToque = (e: TouchEvent) => {
    segurar()
    const t = e.touches[0]
    toque.current = t ? { x: t.clientX, y: t.clientY } : null
  }
  const aoTerminarToque = (e: TouchEvent) => {
    soltarDepois(VOLTA_DEPOIS_DO_DEDO)
    const inicio = toque.current
    const t = e.changedTouches[0]
    toque.current = null
    if (!inicio || !t) return
    const dx = t.clientX - inicio.x
    const dy = t.clientY - inicio.y
    if (Math.abs(dx) < DESLIZE_MINIMO || Math.abs(dx) < Math.abs(dy) * 1.3)
      return
    irPara(ativo + (dx < 0 ? 1 : -1))
  }

  /** Setas (e Home/End) trocam de celular; o foco acompanha o pontinho. */
  const aoTeclar = (e: KeyboardEvent<HTMLElement>) => {
    const mapa: Record<string, number> = {
      ArrowRight: ativo + 1,
      ArrowLeft: ativo - 1,
      Home: 0,
      End: total - 1,
    }
    const alvo = mapa[e.key]
    if (alvo === undefined) return
    e.preventDefault()
    const i = ((alvo % total) + total) % total
    irPara(i)
    e.currentTarget
      .querySelectorAll<HTMLElement>('[data-ponto]')
      [i]?.focus({ preventScroll: true })
  }

  return {
    raizRef,
    ativo,
    posicao,
    estilo,
    irPara,
    mirar,
    desmirar,
    segurar,
    soltar: () => soltarDepois(VOLTA_DEPOIS_DO_MOUSE),
    aoComecarToque,
    aoTerminarToque,
    aoTeclar,
  }
}
