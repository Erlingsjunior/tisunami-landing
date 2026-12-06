import {
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { vitrineDeNegociosDataSchema } from '@/components/VitrineDeNegocios/VitrineDeNegocios.schema'
import type { VitrineDeNegociosProps } from '@/components/VitrineDeNegocios/VitrineDeNegocios.types'
import { useAguaDaVitrine } from '@/hooks/useAguaDaVitrine'
import { useTrilhoQueDesliza } from '@/hooks/useTrilhoQueDesliza'
import { prefereMenosMovimento } from '@/utils/movimento'
import {
  type FaseDoFluxo,
  girar,
  passoInicial,
  progressoDaCena,
  quadroDoFluxo,
} from '@/utils/vitrine'

/** Quanto o cliente "demora" para responder. */
const FALA_DO_CLIENTE_MS = 1300
/** Quanto o bot fica "digitando" antes da resposta aparecer. */
const BOT_DIGITANDO_MS = 1100
/** Pausa entre uma fala e a próxima. */
const ENTRE_FALAS_MS = 900
/** Tempo com a cena completa na tela antes de ir para o próximo negócio. */
const CENA_COMPLETA_MS = 5200
/** Quanto dura a saída da cena antes de a próxima entrar. */
const SAIDA_MS = 340
/** Da entrada da cena até a primeira seta acender. */
const ACENDER_MS = 350
/** Da confirmação no chat até a gota sair para a Suíte. */
const CONFIRMOU_MS = 500
/** Quanto a gota leva para correr uma seta (a SetaViva usa o mesmo tempo). */
const GOTA_MS = 900
/** Quanto o dedo precisa andar para contar como deslizar. */
const DESLIZE_MINIMO_PX = 48

// useLayoutEffect avisa no servidor; lá não há o que medir.
const useMedida = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Coreografia da vitrine: cada negócio é um fluxo que se monta na tela. O
 * cliente pede no chat; quando o pedido confirma, uma gota corre pela seta até
 * a Suíte (o item novo entra), e outra corre até a equipe (o aviso chega, o
 * sino balança). O cartão da vez cresce e os outros recuam. Só anda com a
 * seção na tela e sem pausa; com o mouse em cima ou o foco dentro, a cena
 * segue mas não troca de negócio. Com "reduzir movimento", tudo aparece já
 * montado, com as setas paradas.
 */
export function useVitrineDeNegocios(props: VitrineDeNegociosProps) {
  const dados = useMemo(() => vitrineDeNegociosDataSchema.parse(props), [props])
  const { cenas } = dados
  const raizRef = useRef<HTMLElement>(null)
  const abasRef = useRef<HTMLDivElement>(null)
  const trilhoRef = useTrilhoQueDesliza<HTMLDivElement>()
  const pontosRef = useRef<HTMLDivElement>(null)
  const conversaRef = useRef<HTMLOListElement>(null)
  const palcoRef = useRef<HTMLDivElement>(null)
  const cartazRef = useRef<HTMLDivElement>(null)
  const aparelhoRef = useRef<HTMLDivElement>(null)
  const janelaRef = useRef<HTMLDivElement>(null)
  const avisoRef = useRef<HTMLDivElement>(null)
  const sinoRef = useRef<HTMLSpanElement>(null)
  const toqueRef = useRef<{ x: number; y: number } | null>(null)
  const trocaRef = useRef<number | undefined>(undefined)
  /** Cena na tela. */
  const [indice, setIndice] = useState(0)
  /** Negócio escolhido (a água já corre para ele enquanto a cena sai). */
  const [escolhido, setEscolhido] = useState(0)
  const [saindo, setSaindo] = useState(false)
  const [passo, setPasso] = useState(() => passoInicial(cenas[0]))
  const [fase, setFase] = useState<FaseDoFluxo>(-1)
  const [digitando, setDigitando] = useState(false)
  const [pausado, setPausado] = useState(false)
  const [segurando, setSegurando] = useState(false)
  const [naTela, setNaTela] = useState(false)
  const [menosMovimento, setMenosMovimento] = useState(false)
  const [pilula, setPilula] = useState<{ x: number; largura: number } | null>(
    null,
  )
  const [luz, setLuz] = useState<{
    esq: number
    dir: number
    paraDireita: boolean
  } | null>(null)

  const cena = cenas[indice] ?? cenas[0]
  const ultimo = cena.conversa.length - 1
  const gatilho = cena.aviso.noPasso
  const passoVisto = menosMovimento ? ultimo : passo
  const faseVista: FaseDoFluxo = menosMovimento ? 3 : fase

  useEffect(() => {
    setMenosMovimento(prefereMenosMovimento())
  }, [])

  useEffect(() => {
    const raiz = raizRef.current
    if (!raiz || typeof IntersectionObserver === 'undefined') return
    // No celular a seção é bem mais alta que a tela: conta como "na tela"
    // quando ela ocupa a faixa do meio da janela.
    const observador = new IntersectionObserver(
      ([e]) => setNaTela(Boolean(e?.isIntersecting)),
      { threshold: 0, rootMargin: '-20% 0px -20% 0px' },
    )
    observador.observe(raiz)
    return () => observador.disconnect()
  }, [])

  // Água simples (CSS) das abas, enquanto a água viva não liga: mede a aba
  // escolhida e leva a pílula até ela.
  useMedida(() => {
    const lista = abasRef.current
    if (!lista) return
    const medir = () => {
      const aba = lista.querySelectorAll<HTMLElement>('[role="tab"]')[escolhido]
      if (aba) setPilula({ x: aba.offsetLeft, largura: aba.offsetWidth })
    }
    medir()
    if (typeof ResizeObserver === 'undefined') return
    const observador = new ResizeObserver(medir)
    observador.observe(lista)
    return () => observador.disconnect()
  }, [escolhido])

  // A barra de luz dos pontinhos: mede o ponto da vez e anda até ele.
  useMedida(() => {
    const lista = pontosRef.current
    if (!lista) return
    const medir = () => {
      const ponto =
        lista.querySelectorAll<HTMLElement>('[data-ponto]')[escolhido]
      if (!ponto) return
      const esq = ponto.offsetLeft + 8
      const dir = lista.clientWidth - (ponto.offsetLeft + ponto.offsetWidth) + 8
      setLuz((antes) => ({
        esq,
        dir,
        paraDireita: antes ? esq >= antes.esq : true,
      }))
    }
    medir()
    if (typeof ResizeObserver === 'undefined') return
    const observador = new ResizeObserver(medir)
    observador.observe(lista)
    return () => observador.disconnect()
  }, [escolhido])

  // Quando a fileira rola de lado (celular), centraliza o negócio escolhido
  // sem mexer na rolagem da página.
  useEffect(() => {
    const lista = abasRef.current
    const trilho = lista?.parentElement
    const aba = lista?.querySelectorAll<HTMLElement>('[role="tab"]')[escolhido]
    if (!lista || !trilho || !aba) return
    if (trilho.scrollWidth <= trilho.clientWidth) return
    trilho.scrollTo({
      left:
        lista.offsetLeft +
        aba.offsetLeft -
        (trilho.clientWidth - aba.offsetWidth) / 2,
      behavior: prefereMenosMovimento() ? 'auto' : 'smooth',
    })
  }, [escolhido])

  // A telinha rola como um chat de verdade: a fala nova aparece embaixo.
  useEffect(() => {
    const lista = conversaRef.current
    if (!lista || indice < 0) return
    lista.scrollTo({
      top: digitando || passoVisto >= 0 ? lista.scrollHeight : 0,
      behavior: prefereMenosMovimento() ? 'auto' : 'smooth',
    })
  }, [passoVisto, digitando, indice])

  // Na chegada do aviso, o sino balança.
  useEffect(() => {
    if (menosMovimento) return
    if (fase === 3) {
      sinoRef.current?.animate?.(
        [
          { rotate: '0deg' },
          { rotate: '-18deg' },
          { rotate: '14deg' },
          { rotate: '-9deg' },
          { rotate: '5deg' },
          { rotate: '0deg' },
        ],
        { duration: 700, easing: 'ease-out' },
      )
    }
  }, [fase, menosMovimento])

  /** Troca de negócio: a cena atual sai, depois a nova entra. */
  const irPara = useCallback(
    (i: number) => {
      window.clearTimeout(trocaRef.current)
      setEscolhido(i)
      setDigitando(false)
      const entrar = () => {
        setIndice(i)
        setPasso(passoInicial(cenas[i] ?? cenas[0]))
        setFase(-1)
        setSaindo(false)
      }
      if (prefereMenosMovimento()) {
        entrar()
        return
      }
      setSaindo(true)
      trocaRef.current = window.setTimeout(entrar, SAIDA_MS)
    },
    [cenas],
  )

  useEffect(() => () => window.clearTimeout(trocaRef.current), [])

  const proximaEhDoBot = cena.conversa[passo + 1]?.de === 'bot'
  const andando = naTela && !pausado && !menosMovimento && !saindo

  useEffect(() => {
    if (!andando) {
      setDigitando(false)
      return
    }
    const timers: number[] = []
    const depois = (ms: number, f: () => void) =>
      timers.push(window.setTimeout(f, ms))

    if (fase < 0) {
      // A cena entrou: a primeira seta (cliente → chat) acende.
      depois(ACENDER_MS, () => setFase(0))
    } else if (fase < 3 && passo >= gatilho) {
      // O pedido confirmou: a gota vai para a Suíte e depois para a equipe.
      depois(fase === 0 ? CONFIRMOU_MS : GOTA_MS, () =>
        setFase((f) => (f < 3 ? ((f + 1) as FaseDoFluxo) : f)),
      )
    } else if (passo >= ultimo) {
      // Mouse em cima ou foco dentro: a pessoa está lendo, não troca de negócio.
      if (segurando) return
      depois(CENA_COMPLETA_MS, () => irPara(girar(indice, cenas.length, 1)))
    } else if (proximaEhDoBot) {
      depois(ENTRE_FALAS_MS, () => {
        setDigitando(true)
        depois(BOT_DIGITANDO_MS, () => {
          setDigitando(false)
          setPasso((p) => p + 1)
        })
      })
    } else {
      depois(FALA_DO_CLIENTE_MS, () => setPasso((p) => p + 1))
    }
    return () => {
      for (const t of timers) window.clearTimeout(t)
    }
  }, [
    andando,
    segurando,
    fase,
    passo,
    gatilho,
    ultimo,
    proximaEhDoBot,
    indice,
    cenas.length,
    irPara,
  ])

  const anterior = useCallback(
    () => irPara(girar(escolhido, cenas.length, -1)),
    [escolhido, cenas.length, irPara],
  )
  const proximo = useCallback(
    () => irPara(girar(escolhido, cenas.length, 1)),
    [escolhido, cenas.length, irPara],
  )

  /** Setas, Home e End trocam de negócio na lista de abas, como pede o padrão de abas. */
  const aoTeclarAbas = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      const mapa: Record<string, number> = {
        ArrowRight: girar(escolhido, cenas.length, 1),
        ArrowLeft: girar(escolhido, cenas.length, -1),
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
    [escolhido, cenas.length, irPara],
  )

  /** Deslizar o dedo na cena troca de negócio (só gesto mais horizontal que vertical). */
  const aoComecarToque = useCallback((e: TouchEvent<HTMLElement>) => {
    const t = e.touches[0]
    toqueRef.current = t ? { x: t.clientX, y: t.clientY } : null
  }, [])
  const aoTerminarToque = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      const inicio = toqueRef.current
      const t = e.changedTouches[0]
      toqueRef.current = null
      if (!inicio || !t) return
      const dx = t.clientX - inicio.x
      const dy = t.clientY - inicio.y
      if (Math.abs(dx) < DESLIZE_MINIMO_PX || Math.abs(dx) < Math.abs(dy) * 1.4)
        return
      if (dx < 0) proximo()
      else anterior()
    },
    [anterior, proximo],
  )

  const quadro = useMemo(
    () => quadroDoFluxo(cena, passoVisto, digitando, faseVista),
    [cena, passoVisto, digitando, faseVista],
  )

  const progresso = saindo ? 1 : progressoDaCena(cena, passoVisto, faseVista)
  const aguaDasAbas = useAguaDaVitrine(abasRef, escolhido)

  /**
   * Barra de luz dos pontinhos: onde fica, quanto já encheu e qual borda sai
   * primeiro (a da frente; a de trás vem um pouco depois, e a luz estica).
   */
  const estiloDaLuz = (
    luz
      ? {
          '--esq': `${luz.esq}px`,
          '--dir': `${luz.dir}px`,
          '--atraso-esq': luz.paraDireita ? '140ms' : '0ms',
          '--atraso-dir': luz.paraDireita ? '0ms' : '140ms',
          '--progresso': String(progresso),
        }
      : {}
  ) as CSSProperties

  /** Posição e largura da água simples das abas, em variáveis CSS. */
  const estiloDaPilula = (
    pilula ? { '--x': `${pilula.x}px`, '--largura': `${pilula.largura}px` } : {}
  ) as CSSProperties

  /**
   * As três setas do fluxo, ligando elementos de verdade: a foto ao chat; a
   * fala que confirma o pedido ao item novo da Suíte; a Suíte ao aviso da
   * equipe (dando a volta por fora). No celular, `lado` alterna para a seta
   * ir balançando de um lado para o outro.
   */
  const setas = [
    {
      // Do tablet para cima a seta sai da foto; no celular, do cartão inteiro
      // (a foto tem o texto embaixo e a seta passaria por cima dele).
      de: () =>
        window.matchMedia('(min-width: 768px)').matches
          ? cartazRef.current?.firstElementChild
          : cartazRef.current,
      para: () => aparelhoRef.current,
      acesa: faseVista >= 0,
      lado: 1 as const,
    },
    {
      de: () =>
        conversaRef.current?.querySelector(`[data-fala="${gatilho}"]`) ??
        aparelhoRef.current,
      dentroDe: () => conversaRef.current,
      para: () =>
        janelaRef.current?.querySelector('[data-chegada="true"]') ??
        janelaRef.current,
      acesa: faseVista >= 1,
      lado: -1 as const,
    },
    {
      de: () => janelaRef.current,
      para: () => avisoRef.current,
      acesa: faseVista >= 2,
      lado: 1 as const,
      forma: 'contorno' as const,
    },
  ].map((seta) => ({ ...seta, duracaoMs: GOTA_MS }))

  return {
    dados,
    raizRef,
    abasRef,
    trilhoRef,
    pontosRef,
    conversaRef,
    palcoRef,
    cartazRef,
    aparelhoRef,
    janelaRef,
    avisoRef,
    sinoRef,
    indice,
    escolhido,
    saindo,
    cena,
    quadro,
    fase: faseVista,
    setas,
    pausado,
    menosMovimento,
    pilulaPronta: pilula !== null,
    estiloDaPilula,
    aguaDasAbas,
    estiloDaLuz,
    luzPronta: luz !== null,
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
    aoComecarToque,
    aoTerminarToque,
  }
}

/**
 * Botão redondo do carrossel: vidro laminado de luz, sem água. No clique,
 * um pulso de luz rápido se abre do centro.
 */
export function useBotaoRedondo(aoClicar: () => void) {
  const ondaRef = useRef<HTMLSpanElement>(null)
  const clicar = () => {
    if (!prefereMenosMovimento()) {
      ondaRef.current?.animate?.(
        [
          { opacity: 0.7, scale: '0.2' },
          { opacity: 0, scale: '1.6' },
        ],
        { duration: 450, easing: 'cubic-bezier(0.22,1,0.36,1)' },
      )
    }
    aoClicar()
  }
  return { ondaRef, clicar }
}
