import {
  type FocusEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { vitrineDeNegociosDataSchema } from '@/components/VitrineDeNegocios/VitrineDeNegocios.schema'
import type { VitrineDeNegociosProps } from '@/components/VitrineDeNegocios/VitrineDeNegocios.types'
import { prefereMenosMovimento } from '@/utils/movimento'
import { girar, quadroDaCena } from '@/utils/vitrine'

/** Quanto o cliente "demora" para responder. */
const FALA_DO_CLIENTE_MS = 1300
/** Quanto o bot fica "digitando" antes da resposta aparecer. */
const BOT_DIGITANDO_MS = 1100
/** Pausa entre uma fala e a próxima. */
const ENTRE_FALAS_MS = 900
/** Tempo com a cena completa na tela antes de ir para o próximo negócio. */
const CENA_COMPLETA_MS = 5200

/**
 * Coreografia da vitrine: cada negócio é uma cena em que a conversa acontece
 * fala por fala, a Suíte se atualiza e a equipe é avisada; no fim, passa para o
 * próximo negócio. Só anda com a seção na tela e sem o botão de pausa; com o
 * mouse em cima ou o foco dentro, a conversa segue mas não troca de negócio.
 * Com "reduzir movimento", tudo aparece de uma vez e nada troca sozinho.
 */
export function useVitrineDeNegocios(props: VitrineDeNegociosProps) {
  const dados = useMemo(() => vitrineDeNegociosDataSchema.parse(props), [props])
  const { cenas } = dados
  const raizRef = useRef<HTMLElement>(null)
  const [indice, setIndice] = useState(0)
  const [passo, setPasso] = useState(-1)
  const [digitando, setDigitando] = useState(false)
  const [pausado, setPausado] = useState(false)
  const [segurando, setSegurando] = useState(false)
  const [naTela, setNaTela] = useState(false)
  const [menosMovimento, setMenosMovimento] = useState(false)

  const cena = cenas[indice] ?? cenas[0]
  const ultimo = cena.conversa.length - 1
  const passoVisto = menosMovimento ? ultimo : passo

  useEffect(() => {
    setMenosMovimento(prefereMenosMovimento())
  }, [])

  useEffect(() => {
    const raiz = raizRef.current
    if (!raiz || typeof IntersectionObserver === 'undefined') return
    const observador = new IntersectionObserver(
      ([e]) => setNaTela(Boolean(e?.isIntersecting)),
      {
        threshold: 0.35,
      },
    )
    observador.observe(raiz)
    return () => observador.disconnect()
  }, [])

  const proximaEhDoBot = cena.conversa[passo + 1]?.de === 'bot'
  const andando = naTela && !pausado && !menosMovimento

  useEffect(() => {
    if (!andando) {
      setDigitando(false)
      return
    }
    const timers: number[] = []
    const depois = (ms: number, f: () => void) =>
      timers.push(window.setTimeout(f, ms))

    if (passo >= ultimo) {
      // Mouse em cima ou foco dentro: a pessoa está lendo, não troca de negócio.
      if (segurando) return
      depois(CENA_COMPLETA_MS, () => {
        setIndice((i) => girar(i, cenas.length, 1))
        setPasso(-1)
      })
    } else if (proximaEhDoBot) {
      depois(ENTRE_FALAS_MS, () => {
        setDigitando(true)
        depois(BOT_DIGITANDO_MS, () => {
          setDigitando(false)
          setPasso((p) => p + 1)
        })
      })
    } else {
      depois(passo < 0 ? 500 : FALA_DO_CLIENTE_MS, () => setPasso((p) => p + 1))
    }
    return () => {
      for (const t of timers) window.clearTimeout(t)
    }
  }, [andando, segurando, passo, ultimo, proximaEhDoBot, cenas.length])

  const irPara = useCallback((i: number) => {
    setIndice(i)
    setPasso(-1)
    setDigitando(false)
  }, [])

  const anterior = useCallback(
    () => irPara(girar(indice, cenas.length, -1)),
    [indice, cenas.length, irPara],
  )
  const proximo = useCallback(
    () => irPara(girar(indice, cenas.length, 1)),
    [indice, cenas.length, irPara],
  )

  /** Setas, Home e End trocam de negócio na lista de abas, como pede o padrão de abas. */
  const aoTeclarAbas = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      const mapa: Record<string, number> = {
        ArrowRight: girar(indice, cenas.length, 1),
        ArrowLeft: girar(indice, cenas.length, -1),
        Home: 0,
        End: cenas.length - 1,
      }
      const alvo = mapa[e.key]
      if (alvo === undefined) return
      e.preventDefault()
      irPara(alvo)
      e.currentTarget
        .querySelectorAll<HTMLElement>('[role="tab"]')
        [alvo]?.focus()
    },
    [indice, cenas.length, irPara],
  )

  const quadro = useMemo(
    () => quadroDaCena(cena, passoVisto, digitando),
    [cena, passoVisto, digitando],
  )

  return {
    dados,
    raizRef,
    indice,
    cena,
    quadro,
    pausado,
    menosMovimento,
    alternarPausa: () => setPausado((p) => !p),
    segurar: () => setSegurando(true),
    soltar: () => setSegurando(false),
    /** Foco saiu da seção inteira (não só de um botão para outro dentro dela). */
    aoSairDoFoco: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null))
        setSegurando(false)
    },
    irPara,
    anterior,
    proximo,
    aoTeclarAbas,
  }
}
