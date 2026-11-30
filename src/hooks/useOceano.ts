import { useEffect, useRef } from 'react'
import type { Oceano } from '@/lib/oceano/criarOceano'
import { aparelhoModesto, prefereMenosMovimento } from '@/utils/movimento'

type OpcoesUseOceano = {
  progresso: number
  aoCriar?: (oceano: Oceano) => void
}

/**
 * Liga o mar em WebGL a um <canvas>. O Three.js só é baixado no navegador e
 * fora do pacote inicial; se o WebGL falhar, o fundo estático em CSS continua lá.
 */
export function useOceano({ progresso, aoCriar }: OpcoesUseOceano) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const oceanoRef = useRef<Oceano | null>(null)
  const inicialRef = useRef({ progresso, aoCriar })
  inicialRef.current = { progresso, aoCriar }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelado = false
    let oceano: Oceano | null = null
    let observador: IntersectionObserver | null = null

    const aoMoverPonteiro = (evento: PointerEvent) => {
      oceano?.definirPonteiro(
        (evento.clientX / window.innerWidth) * 2 - 1,
        (evento.clientY / window.innerHeight) * 2 - 1,
      )
    }
    const aoMudarVisibilidade = () => {
      if (document.hidden) oceano?.pausar()
      else oceano?.iniciar()
    }

    import('@/lib/oceano/criarOceano')
      .then(({ criarOceano }) => {
        if (cancelado) return
        oceano = criarOceano(canvas, {
          movimento: !prefereMenosMovimento(),
          economico: aparelhoModesto(),
        })
        oceanoRef.current = oceano
        oceano.definirProgresso(inicialRef.current.progresso)
        inicialRef.current.aoCriar?.(oceano)

        // Fora da tela, o mar para de desenhar.
        observador = new IntersectionObserver(([entrada]) => {
          if (entrada?.isIntersecting) oceano?.iniciar()
          else oceano?.pausar()
        })
        observador.observe(canvas)
        window.addEventListener('pointermove', aoMoverPonteiro, {
          passive: true,
        })
        document.addEventListener('visibilitychange', aoMudarVisibilidade)
        canvas.dataset.pronto = 'true'
      })
      .catch(() => {
        // Sem WebGL: fica o horizonte estático do CSS.
      })

    return () => {
      cancelado = true
      observador?.disconnect()
      window.removeEventListener('pointermove', aoMoverPonteiro)
      document.removeEventListener('visibilitychange', aoMudarVisibilidade)
      oceano?.destruir()
      oceanoRef.current = null
      delete canvas.dataset.pronto
    }
  }, [])

  useEffect(() => {
    oceanoRef.current?.definirProgresso(progresso)
  }, [progresso])

  return { canvasRef }
}
