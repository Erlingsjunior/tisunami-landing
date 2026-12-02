import { useNavigate } from '@tanstack/react-router'
import type { MouseEvent, PointerEvent } from 'react'
import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { prefereMenosMovimento } from '@/utils/movimento'
import { deslocamentoDaFatia, RAIO_MIOLO, RAIO_RODA } from '@/utils/roda'

/** Quanto a fatia ativa salta para fora da roda (unidades do SVG). */
const SALTO = 24
/** Força máxima da ondulação da água na borda da fatia ativa. */
const RESPINGO = 22

type Link = { href: string; externo: boolean }

/**
 * Roda de produtos do "Feito em casa".
 * Mouse sobre uma fatia (ou foco pelo teclado): ela salta para fora com
 * balanço de água, a borda ondula e ondas saem do centro; as outras recuam.
 * No toque, o primeiro toque escolhe a fatia e o segundo abre o produto.
 * Com "reduzir movimento" a escolha acontece sem animação.
 */
export function useProjetos(links: Link[]) {
  const raizRef = useRef<HTMLElement>(null)
  const [ativo, setAtivo] = useState(0)
  const ultimoPonteiro = useRef<string>('mouse')
  const navegar = useNavigate()
  const total = links.length

  // Entrada: a roda chega girando e assenta como algo que bóia.
  useGSAP(
    () => {
      if (prefereMenosMovimento()) return
      gsap.from('[data-projetos-entra]', {
        autoAlpha: 0,
        y: 36,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: raizRef.current, start: 'top 72%' },
      })
      gsap.from('[data-roda]', {
        autoAlpha: 0,
        scale: 0.78,
        rotate: -50,
        duration: 1.8,
        ease: 'elastic.out(1, 0.72)',
        scrollTrigger: { trigger: '[data-roda]', start: 'top 80%' },
      })
    },
    { scope: raizRef },
  )

  // Toda troca de fatia ativa: salto, respingo, ondas e painel novo.
  useGSAP(
    () => {
      const raiz = raizRef.current
      if (!raiz) return
      const calmo = prefereMenosMovimento()
      const corpos = gsap.utils.toArray<SVGGElement>('[data-fatia-corpo]', raiz)

      corpos.forEach((corpo, indice) => {
        const eAtiva = indice === ativo
        const alvo = eAtiva
          ? deslocamentoDaFatia(indice, total, SALTO)
          : { x: 0, y: 0 }
        const estado = {
          x: alvo.x,
          y: alvo.y,
          scale: eAtiva ? 1.03 : 0.97,
          opacity: eAtiva ? 1 : 0.7,
          svgOrigin: '0 0',
        }
        if (calmo) gsap.set(corpo, estado)
        else
          gsap.to(corpo, {
            ...estado,
            duration: 1.2,
            ease: 'elastic.out(1, 0.55)',
            overwrite: 'auto',
          })
      })
      if (calmo) return

      // Respingo: a borda da fatia ativa ondula e assenta.
      const mapa = raiz.querySelector<SVGFEDisplacementMapElement>(
        `[data-respingo="${ativo}"]`,
      )
      if (mapa) {
        gsap.fromTo(
          mapa,
          { attr: { scale: 0 } },
          {
            attr: { scale: RESPINGO },
            duration: 0.32,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1,
            overwrite: true,
          },
        )
      }

      // Ondas concêntricas saindo do miolo.
      gsap.fromTo(
        gsap.utils.toArray<SVGCircleElement>('[data-onda-circular]', raiz),
        { attr: { r: RAIO_MIOLO }, opacity: 0.75 },
        {
          attr: { r: RAIO_RODA + 40 },
          opacity: 0,
          duration: 1.7,
          ease: 'power2.out',
          stagger: 0.22,
          overwrite: true,
        },
      )

      // O que flutua dentro da fatia ativa (ex.: balões de conversa) sobe e desce.
      gsap.killTweensOf('[data-flutua]')
      gsap.set('[data-flutua]', { y: 0 })
      gsap.to(`[data-fatia="${ativo}"] [data-flutua]`, {
        y: -9,
        duration: 1.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.25,
      })

      // Painel: o conteúdo novo entra com a corrente.
      gsap.fromTo(
        '[data-painel-conteudo] > *',
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.05,
          overwrite: true,
        },
      )
    },
    { scope: raizRef, dependencies: [ativo, total], revertOnUpdate: false },
  )

  const aoPressionar = (evento: PointerEvent) => {
    ultimoPonteiro.current = evento.pointerType
  }

  const aoEntrar = (indice: number, evento?: PointerEvent) => {
    if (evento && evento.pointerType !== 'mouse') return
    setAtivo(indice)
  }

  const aoClicar = (evento: MouseEvent, indice: number) => {
    // No toque, o primeiro toque só escolhe a fatia.
    if (ultimoPonteiro.current !== 'mouse' && indice !== ativo) {
      evento.preventDefault()
      setAtivo(indice)
      return
    }
    const link = links[indice]
    if (link && !link.externo) {
      evento.preventDefault()
      navegar({ to: link.href })
    }
  }

  return { raizRef, ativo, setAtivo, aoEntrar, aoClicar, aoPressionar }
}
