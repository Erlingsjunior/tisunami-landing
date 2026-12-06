import { type RefObject, useEffect, useRef, useState } from 'react'
import type { Agua, LugarDaAgua } from '@/lib/agua/criarAgua'
import { prefereMenosMovimento } from '@/utils/movimento'

/**
 * A mesma água das abas da página (src/lib/agua/criarAgua: WebGL + física)
 * dentro de uma ampola da vitrine: nas abas de negócio e nos pontinhos do
 * carrossel. A água escorre até o item ativo (marcado com data-gota) e
 * balança ao chegar. `progresso` (0 a 1) enche o item aos poucos, como uma
 * barra de tempo feita de água. Sem WebGL2, fica a água simples do CSS.
 */
export function useAguaDaVitrine(
  listaRef: RefObject<HTMLElement | null>,
  ativo: number,
  progresso = 1,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const aguaRef = useRef<Agua | null>(null)
  const [viva, setViva] = useState(false)
  const atual = useRef({ ativo, progresso })
  atual.current = { ativo, progresso }

  // Onde a água deve estar: o item ativo, cheio até onde o progresso manda.
  const medir = (): LugarDaAgua | null => {
    const lista = listaRef.current
    const alvo =
      lista?.querySelectorAll<HTMLElement>('[data-gota]')[atual.current.ativo]
    if (!alvo) return null
    const largura = alvo.offsetWidth
    const minimo = Math.min(largura, alvo.offsetHeight)
    return {
      esquerda: alvo.offsetLeft,
      direita:
        alvo.offsetLeft + minimo + (largura - minimo) * atual.current.progresso,
      topo: alvo.offsetTop,
      base: alvo.offsetTop + alvo.offsetHeight,
    }
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: medir lê só refs
  useEffect(() => {
    const lista = listaRef.current
    const canvas = canvasRef.current
    if (!lista || !canvas) return

    let cancelado = false
    let vista: IntersectionObserver | null = null

    const ajustar = () => {
      const lugar = medir()
      if (!lugar) return
      aguaRef.current?.definirTamanho(lista.clientWidth, lista.clientHeight)
      aguaRef.current?.definirLugar(lugar, true)
    }
    const tamanho = new ResizeObserver(ajustar)
    tamanho.observe(lista)

    const aoMudarVisibilidade = () => {
      if (document.hidden) aguaRef.current?.pausar()
      else aguaRef.current?.iniciar()
    }

    import('@/lib/agua/criarAgua')
      .then(({ criarAgua }) => {
        if (cancelado) return
        aguaRef.current = criarAgua(canvas, {
          movimento: !prefereMenosMovimento(),
        })
        ajustar()
        vista = new IntersectionObserver(([e]) => {
          if (e?.isIntersecting) aguaRef.current?.iniciar()
          else aguaRef.current?.pausar()
        })
        vista.observe(lista)
        document.addEventListener('visibilitychange', aoMudarVisibilidade)
        setViva(true)
      })
      .catch(() => {
        // Sem WebGL2: fica a água simples do CSS.
      })

    return () => {
      cancelado = true
      tamanho.disconnect()
      vista?.disconnect()
      document.removeEventListener('visibilitychange', aoMudarVisibilidade)
      aguaRef.current?.destruir()
      aguaRef.current = null
      setViva(false)
    }
  }, [])

  // Trocou o item ativo (ou o tempo andou): a água escorre até lá.
  // biome-ignore lint/correctness/useExhaustiveDependencies: a medida lê o DOM do item ativo
  useEffect(() => {
    const lugar = medir()
    if (lugar) aguaRef.current?.definirLugar(lugar)
  }, [ativo, progresso])

  return { canvasRef, viva }
}
