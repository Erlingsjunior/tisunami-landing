import { useEffect, useRef } from 'react'
import type { Agua, LugarDaAgua } from '@/lib/agua/criarAgua'
import { prefereMenosMovimento } from '@/utils/movimento'

/**
 * Pensa as abas de água: liga a água em WebGL ao canvas da ampola e manda a
 * água escorrer até a aba aberta. A física mora em src/utils/fisicaDaAgua.ts.
 *
 * Enquanto o WebGL não chega (ou se o aparelho não tiver), fica a água simples
 * em CSS: este hook põe nela a posição da aba aberta (--x e --largura).
 */
export function useAbasDeAgua(ativa: string) {
  const listaRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reservaRef = useRef<HTMLSpanElement>(null)
  const aguaRef = useRef<Agua | null>(null)
  const ativaRef = useRef(ativa)
  ativaRef.current = ativa

  // Onde está a aba aberta, em px dentro da ampola.
  const medir = (): LugarDaAgua | null => {
    const aba = listaRef.current?.querySelector<HTMLElement>(
      '[role="tab"][aria-selected="true"]',
    )
    if (!aba) return null
    return {
      esquerda: aba.offsetLeft,
      direita: aba.offsetLeft + aba.offsetWidth,
      topo: aba.offsetTop,
      base: aba.offsetTop + aba.offsetHeight,
    }
  }

  const posicionarReserva = (lugar: LugarDaAgua) => {
    const reserva = reservaRef.current
    if (!reserva) return
    reserva.style.setProperty('--x', `${lugar.esquerda}px`)
    reserva.style.setProperty(
      '--largura',
      `${lugar.direita - lugar.esquerda}px`,
    )
    reserva.dataset.pronto = 'true'
  }

  // Liga a água uma vez; mede de novo quando a ampola muda de tamanho.
  // biome-ignore lint/correctness/useExhaustiveDependencies: medir lê só refs
  useEffect(() => {
    const lista = listaRef.current
    const canvas = canvasRef.current
    if (!lista || !canvas) return

    let cancelado = false
    let visivel = new IntersectionObserver(() => {})

    const ajustar = () => {
      const lugar = medir()
      if (!lugar) return
      posicionarReserva(lugar)
      aguaRef.current?.definirTamanho(lista.clientWidth, lista.clientHeight)
      aguaRef.current?.definirLugar(lugar, true)
    }
    ajustar()
    const tamanho = new ResizeObserver(ajustar)
    tamanho.observe(lista)

    const aoMudarVisibilidade = () => {
      if (document.hidden) aguaRef.current?.pausar()
      else aguaRef.current?.iniciar()
    }

    import('@/lib/agua/criarAgua')
      .then(({ criarAgua }) => {
        if (cancelado) return
        const agua = criarAgua(canvas, { movimento: !prefereMenosMovimento() })
        aguaRef.current = agua
        ajustar()
        // Fora da tela, a água para de desenhar.
        visivel = new IntersectionObserver(([entrada]) => {
          if (entrada?.isIntersecting) agua.iniciar()
          else agua.pausar()
        })
        visivel.observe(lista)
        document.addEventListener('visibilitychange', aoMudarVisibilidade)
        lista.dataset.agua = 'viva'
      })
      .catch(() => {
        // Sem WebGL2: fica a água simples do CSS.
      })

    return () => {
      cancelado = true
      tamanho.disconnect()
      visivel.disconnect()
      document.removeEventListener('visibilitychange', aoMudarVisibilidade)
      aguaRef.current?.destruir()
      aguaRef.current = null
      delete lista.dataset.agua
    }
  }, [])

  // Trocou de aba: a água escorre até lá.
  // biome-ignore lint/correctness/useExhaustiveDependencies: a medida depende da aba ativa no DOM
  useEffect(() => {
    const lugar = medir()
    if (!lugar) return
    posicionarReserva(lugar)
    aguaRef.current?.definirLugar(lugar)
  }, [ativa])

  return { listaRef, canvasRef, reservaRef }
}
