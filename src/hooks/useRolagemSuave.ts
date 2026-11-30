import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { registrarRolagem } from '@/lib/rolagem'
import { prefereMenosMovimento } from '@/utils/movimento'

/**
 * Scroll suave do site inteiro. O Lenis roda no relógio do GSAP, então scroll,
 * ScrollTrigger e WebGL andam no mesmo quadro. Os links internos (#contato...)
 * são tratados em useEnderecoLimpo, que rola sem sujar o endereço.
 */
export function useRolagemSuave() {
  useEffect(() => {
    if (prefereMenosMovimento()) return

    const lenis = new Lenis({ autoRaf: false })
    const aoRolar = () => ScrollTrigger.update()
    const aCadaQuadro = (tempo: number) => lenis.raf(tempo * 1000)

    lenis.on('scroll', aoRolar)
    gsap.ticker.add(aCadaQuadro)
    gsap.ticker.lagSmoothing(0)
    registrarRolagem(lenis)

    return () => {
      registrarRolagem(null)
      gsap.ticker.remove(aCadaQuadro)
      lenis.off('scroll', aoRolar)
      lenis.destroy()
    }
  }, [])
}
