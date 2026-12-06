import { useEffect, useId, useRef } from 'react'
import type { SetaVivaProps } from '@/components/SetaViva/SetaViva.types'
import {
  type Ancoras,
  ancorasEntre,
  curvaDeMao,
  dentroDaCaixa,
  type FormaDaSeta,
  LIMITES_DO_CONTORNO,
  pontaMacia,
  seguir,
  suave,
} from '@/utils/curvaDeMao'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Raio da gota (primeiro) e das luzinhas do rastro atrás dela. */
export const RASTRO_DA_GOTA = [4.5, 3.6, 3, 2.5, 2, 1.6, 1.2] as const

/** Quanto do caminho separa uma luz do rastro da outra. */
const PASSO_DO_RASTRO = 0.028
/** Quanto a seta anda por quadro até o lugar novo (segue com suavidade). */
const SEGUIR = 0.2
/** Quanto a curva "respira" (px). */
const TREMOR_PX = 6
/** Quanto dura o respingo na chegada e a gota sumindo. */
const CHEGADA_MS = 480
/** Folga mínima à direita para dar a volta por fora; sem ela, desce direto. */
const FOLGA_DO_CONTORNO_PX = 72

/**
 * Pensa a SetaViva: a cada quadro mede os dois elementos, segue o lugar deles,
 * mexe de leve os pontos de controle e anda a gota quando a seta acende. Mexe
 * direto nos atributos do SVG (nada de render do React por quadro). Fora da
 * tela, para. Com "reduzir movimento", redesenha só quando algo muda.
 */
export function useSetaViva(props: SetaVivaProps) {
  const grupoRef = useRef<SVGGElement>(null)
  const propsRef = useRef(props)
  propsRef.current = props
  const acendeuEmRef = useRef<number | null>(null)
  const redesenharRef = useRef<(() => void) | null>(null)
  const filtroId = `seta-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  useEffect(() => {
    if (!props.acesa) acendeuEmRef.current = null
    else if (acendeuEmRef.current === null)
      acendeuEmRef.current = performance.now()
    redesenharRef.current?.()
  }, [props.acesa])

  // Com "reduzir movimento" não há laço: redesenha a cada render.
  useEffect(() => {
    redesenharRef.current?.()
  })

  useEffect(() => {
    const g = grupoRef.current
    const svg = g?.ownerSVGElement
    if (!g || !svg) return
    const caminho = (nome: string) =>
      g.querySelector<SVGPathElement>(`[data-parte="${nome}"]`)
    const circulo = (nome: string) =>
      g.querySelector<SVGCircleElement>(`[data-parte="${nome}"]`)
    const trilho = caminho('trilho')
    const halo = caminho('halo')
    const linha = caminho('linha')
    const brilho = caminho('brilho')
    const ponta = caminho('ponta')
    const respingo = circulo('respingo')
    const haloGota = circulo('halo-gota')
    const gotas = Array.from(
      g.querySelectorAll<SVGCircleElement>('[data-parte="gota"]'),
    )
    if (!trilho || !halo || !linha || !brilho || !ponta) return
    if (!respingo || !haloGota) return
    const menos = prefereMenosMovimento()
    let atual: Ancoras | null = null

    const esconder = () => {
      g.style.opacity = '0'
    }

    const desenhar = (agora: number) => {
      const p = propsRef.current
      const de = p.de()
      const para = p.para()
      if (!de || !para) return esconder()
      const caixa = p.dentroDe?.()?.getBoundingClientRect()
      const a = dentroDaCaixa(de.getBoundingClientRect(), caixa)
      const b = para.getBoundingClientRect()
      if (!a.width || !b.width) return esconder()
      g.style.opacity = ''

      // Contorno só se houver folga à direita; senão desce direto, balançando.
      let forma: FormaDaSeta = p.forma ?? 'auto'
      const folga = window.innerWidth - Math.max(a.right, b.right)
      if (forma === 'contorno' && folga < FOLGA_DO_CONTORNO_PX) forma = 'auto'
      const lado = p.lado ?? 1
      const o = svg.getBoundingClientRect()
      const alvo = ancorasEntre(a, b, { x: o.left, y: o.top }, lado, forma)
      atual =
        atual && !menos
          ? {
              ...alvo,
              inicio: seguir(atual.inicio, alvo.inicio, SEGUIR),
              fim: seguir(atual.fim, alvo.fim, SEGUIR),
            }
          : alvo

      const t = agora / 1000
      const tremor = menos
        ? { x: 0, y: 0 }
        : {
            x: Math.sin(t * 1.3) * TREMOR_PX,
            y: Math.sin(t * 1.7 + 1) * TREMOR_PX,
          }
      const d =
        forma === 'contorno'
          ? curvaDeMao(atual, -1, tremor, LIMITES_DO_CONTORNO)
          : curvaDeMao(atual, lado, tremor)
      for (const el of [trilho, halo, linha, brilho]) el.setAttribute('d', d)
      // O trilho apagado corre devagar, como água parada que ainda se mexe.
      trilho.style.strokeDashoffset = menos ? '' : String(-(t * 6) % 11)

      // Progresso da linha acesa (0 apagada, 1 inteira).
      const acendeu = acendeuEmRef.current
      const duracao = p.duracaoMs ?? 900
      const bruto =
        acendeu === null
          ? 0
          : menos
            ? 1
            : Math.min(1, (agora - acendeu) / duracao)
      const prog = suave(bruto)
      const depois = acendeu === null || menos ? -1 : agora - acendeu - duracao
      for (const el of [linha, halo]) {
        el.style.strokeDashoffset = String(1 - prog)
        el.style.opacity = prog > 0.002 ? '1' : '0'
      }

      // Medidas no trilho (o comprimento real, sem o pathLength=1).
      const comprimento = trilho.getTotalLength()
      const fim = trilho.getPointAtLength(comprimento)
      const antes = trilho.getPointAtLength(Math.max(0, comprimento - 14))
      ponta.setAttribute('d', pontaMacia(fim, antes, 9))
      ponta.dataset.acesa = String(bruto >= 0.94)

      // Depois de acesa, um brilho fica correndo pela linha.
      brilho.style.opacity =
        depois > 0 ? String(Math.min(1, depois / 600) * 0.85) : '0'
      brilho.style.strokeDashoffset = String(-((t * 0.32) % 1))

      // Respingo: uma onda se abre onde a gota chegou.
      if (depois > 0 && depois < CHEGADA_MS) {
        const k = depois / CHEGADA_MS
        respingo.setAttribute('cx', String(fim.x))
        respingo.setAttribute('cy', String(fim.y))
        respingo.setAttribute('r', String(4 + k * 18))
        respingo.style.opacity = String((1 - k) * 0.9)
      } else respingo.style.opacity = '0'

      // A gota com o rastro: corre enquanto a linha se desenha e some na chegada.
      const viva = acendeu !== null && !menos && depois < CHEGADA_MS
      const brilhoDaGota = depois > 0 ? Math.max(0, 1 - depois / CHEGADA_MS) : 1
      const cabeca = trilho.getPointAtLength(comprimento * prog)
      haloGota.setAttribute('cx', String(cabeca.x))
      haloGota.setAttribute('cy', String(cabeca.y))
      haloGota.style.opacity = viva ? String(brilhoDaGota) : '0'
      gotas.forEach((gota, i) => {
        if (!viva) {
          gota.style.opacity = '0'
          return
        }
        const onde = Math.max(0, prog - i * PASSO_DO_RASTRO)
        const ponto =
          i === 0 ? cabeca : trilho.getPointAtLength(comprimento * onde)
        gota.setAttribute('cx', String(ponto.x))
        gota.setAttribute('cy', String(ponto.y))
        gota.style.opacity = String(
          brilhoDaGota * (1 - i / gotas.length) * (onde > 0 ? 1 : 0),
        )
      })
    }

    if (menos) {
      const redesenhar = () => desenhar(performance.now())
      redesenharRef.current = redesenhar
      const caixa = propsRef.current.dentroDe?.()
      caixa?.addEventListener('scroll', redesenhar, { passive: true })
      window.addEventListener('resize', redesenhar)
      const observador =
        typeof ResizeObserver === 'undefined'
          ? null
          : new ResizeObserver(redesenhar)
      observador?.observe(svg)
      redesenhar()
      return () => {
        redesenharRef.current = null
        caixa?.removeEventListener('scroll', redesenhar)
        window.removeEventListener('resize', redesenhar)
        observador?.disconnect()
      }
    }

    let pedido = 0
    const laco = (agora: number) => {
      desenhar(agora)
      pedido = requestAnimationFrame(laco)
    }
    const ligar = () => {
      if (!pedido) pedido = requestAnimationFrame(laco)
    }
    const desligar = () => {
      cancelAnimationFrame(pedido)
      pedido = 0
    }
    if (typeof IntersectionObserver === 'undefined') {
      ligar()
      return desligar
    }
    const observador = new IntersectionObserver(([e]) =>
      e?.isIntersecting ? ligar() : desligar(),
    )
    observador.observe(svg)
    return () => {
      observador.disconnect()
      desligar()
    }
  }, [])

  return { grupoRef, filtroId }
}
