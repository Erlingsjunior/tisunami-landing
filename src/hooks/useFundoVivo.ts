import { useEffect, useRef } from 'react'
import type { Fundo } from '@/lib/fundo/criarFundo'
import { aparelhoModesto, prefereMenosMovimento } from '@/utils/movimento'

/**
 * Liga o fundo vivo (WebGL) ao canvas fixo atrás da página. O código do shader
 * só é baixado no navegador; sem WebGL2, fica o degradê do CSS.
 * A rolagem e o ponteiro chegam ao shader para dar profundidade.
 */
export function useFundoVivo() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelado = false
    let fundo: Fundo | null = null

    const ajustar = () =>
      fundo?.definirTamanho(window.innerWidth, window.innerHeight)
    const aoRolar = () => fundo?.definirRolagem(window.scrollY)
    const aoMoverPonteiro = (evento: PointerEvent) =>
      fundo?.definirPonteiro(
        (evento.clientX / window.innerWidth) * 2 - 1,
        (evento.clientY / window.innerHeight) * 2 - 1,
      )
    const aoMudarVisibilidade = () => {
      if (document.hidden) fundo?.pausar()
      else fundo?.iniciar()
    }

    import('@/lib/fundo/criarFundo')
      .then(({ criarFundo }) => {
        if (cancelado) return
        fundo = criarFundo(canvas, {
          movimento: !prefereMenosMovimento(),
          economico: aparelhoModesto(),
        })
        ajustar()
        aoRolar()
        fundo.iniciar()
        window.addEventListener('resize', ajustar, { passive: true })
        window.addEventListener('scroll', aoRolar, { passive: true })
        window.addEventListener('pointermove', aoMoverPonteiro, {
          passive: true,
        })
        document.addEventListener('visibilitychange', aoMudarVisibilidade)
        canvas.dataset.pronto = 'true'
      })
      .catch(() => {
        // Sem WebGL2: o degradê do CSS continua por trás.
      })

    return () => {
      cancelado = true
      window.removeEventListener('resize', ajustar)
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('pointermove', aoMoverPonteiro)
      document.removeEventListener('visibilitychange', aoMudarVisibilidade)
      fundo?.destruir()
    }
  }, [])

  return { canvasRef }
}
