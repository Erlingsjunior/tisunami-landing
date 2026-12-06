import { useEffect, useRef } from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Inclinação máxima, em graus, para cada lado. */
const INCLINACAO = 10
/** Força da mola (quanto do caminho anda por quadro) e amortecimento. */
const MOLA = 0.08
const FREIO = 0.78

/**
 * Pensa um objeto 3D que flutua: inclina seguindo o mouse (ou o giroscópio,
 * no celular) com uma mola suave e, sem nada disso, balança sozinho devagar.
 * Escreve só variáveis CSS no elemento (--rx, --ry em graus e --luz-x de 0 a
 * 100); o desenho (perspectiva, camadas, brilho, sombra) fica no CSS.
 * Para quando sai da tela ou a aba fica em segundo plano; com "reduzir
 * movimento", não mexe.
 */
export function useObjetoFlutuante<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const objeto = ref.current
    if (!objeto || prefereMenosMovimento()) return

    const alvo = { x: 0, y: 0 }
    const atual = { x: 0, y: 0 }
    const vel = { x: 0, y: 0 }
    let ultimoToque = 0
    let quadro = 0
    let visivel = true

    const mirar = (nx: number, ny: number) => {
      // nx, ny de -1 a 1: o lado para onde o objeto vira.
      alvo.y = Math.max(-1, Math.min(1, nx)) * INCLINACAO
      alvo.x = Math.max(-1, Math.min(1, ny)) * -INCLINACAO
      ultimoToque = performance.now()
    }

    const aoMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = objeto.getBoundingClientRect()
      mirar(
        (e.clientX - (r.left + r.width / 2)) / (r.width / 2 + 160),
        (e.clientY - (r.top + r.height / 2)) / (r.height / 2 + 160),
      )
    }
    const aoGirar = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      // celular em pé: beta perto de 45°; inclinar 20° já vira tudo
      mirar(e.gamma / 20, (e.beta - 45) / 20)
    }

    const passo = (agora: number) => {
      quadro = 0
      if (!visivel || document.hidden) return
      // Sem mouse nem giroscópio há 2,5 s: balança sozinho, bem devagar.
      if (agora - ultimoToque > 2500) {
        alvo.y = Math.sin(agora / 2600) * INCLINACAO * 0.55
        alvo.x = Math.cos(agora / 3400) * INCLINACAO * 0.35
      }
      for (const eixo of ['x', 'y'] as const) {
        vel[eixo] = (vel[eixo] + (alvo[eixo] - atual[eixo]) * MOLA) * FREIO
        atual[eixo] += vel[eixo]
      }
      objeto.style.setProperty('--rx', `${atual.x.toFixed(2)}deg`)
      objeto.style.setProperty('--ry', `${atual.y.toFixed(2)}deg`)
      objeto.style.setProperty(
        '--luz-x',
        `${(50 + (atual.y / INCLINACAO) * 45).toFixed(1)}`,
      )
      quadro = requestAnimationFrame(passo)
    }
    const ligar = () => {
      if (!quadro && visivel && !document.hidden)
        quadro = requestAnimationFrame(passo)
    }

    const observador = new IntersectionObserver(([entrada]) => {
      visivel = entrada?.isIntersecting ?? false
      ligar()
    })
    observador.observe(objeto)
    window.addEventListener('pointermove', aoMover, { passive: true })
    window.addEventListener('deviceorientation', aoGirar)
    document.addEventListener('visibilitychange', ligar)
    objeto.dataset.flutua = 'sim'
    ligar()

    return () => {
      cancelAnimationFrame(quadro)
      observador.disconnect()
      window.removeEventListener('pointermove', aoMover)
      window.removeEventListener('deviceorientation', aoGirar)
      document.removeEventListener('visibilitychange', ligar)
    }
  }, [])

  return ref
}
