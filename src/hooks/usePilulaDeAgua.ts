import { useEffect, useRef } from 'react'
import type { AguaDaPilula } from '@/lib/agua/aguaDasPilulas'
import { prefereMenosMovimento } from '@/utils/movimento'

/**
 * Liga a água de verdade (o mesmo mar da pílula das abas) ao canvas de uma
 * PilulaDeAgua. O canvas cobre o elemento que o contém (o botão): é dele que
 * vêm o tamanho e os eventos. Passar o mouse, focar ou tocar balança a água;
 * fora da tela, ela para de desenhar.
 */
export function usePilulaDeAgua() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const dono = canvas?.parentElement
    if (!canvas || !dono) return

    let cancelado = false
    let agua: AguaDaPilula | null = null
    let tamanho: ResizeObserver | null = null
    let vista: IntersectionObserver | null = null

    const entrar = () => agua?.agitar(34)
    const tocar = () => agua?.agitar(22)

    import('@/lib/agua/aguaDasPilulas')
      .then(({ registrarPilula }) => {
        if (cancelado) return
        agua = registrarPilula(canvas, { movimento: !prefereMenosMovimento() })
        const medir = () =>
          agua?.definirTamanho(dono.offsetWidth, dono.offsetHeight)
        medir()
        tamanho = new ResizeObserver(medir)
        tamanho.observe(dono)
        vista = new IntersectionObserver(([entrada]) =>
          agua?.definirVisivel(entrada?.isIntersecting ?? false),
        )
        vista.observe(dono)
        dono.addEventListener('pointerenter', entrar)
        dono.addEventListener('focus', entrar)
        dono.addEventListener('pointerdown', tocar)
        dono.dataset.agua = 'viva'
      })
      .catch(() => {
        // Sem WebGL2: fica a água simples do CSS.
      })

    return () => {
      cancelado = true
      tamanho?.disconnect()
      vista?.disconnect()
      dono.removeEventListener('pointerenter', entrar)
      dono.removeEventListener('focus', entrar)
      dono.removeEventListener('pointerdown', tocar)
      agua?.remover()
      delete dono.dataset.agua
    }
  }, [])

  return canvasRef
}
