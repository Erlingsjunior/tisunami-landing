import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { prefereMenosMovimento } from '@/utils/movimento'
import { alvoDaPosicao, posicaoNaPilha } from '@/utils/pilha'

type OpcoesNumerosDeck = {
  total: number
  intervaloMs: number
}

/** Distância (px) a partir da qual soltar o cartão conta como arremesso. */
const LIMIAR_ARREMESSO = 80
/** Abaixo disto (px) o gesto foi um clique, não um arraste. */
const LIMIAR_CLIQUE = 6

/**
 * Toda a lógica do deck de números: giro automático, saída rápida e entrada
 * elástica, inclinação com o ponteiro, arraste, contagem e pausas.
 */
export function useNumerosDeck({ total, intervaloMs }: OpcoesNumerosDeck) {
  const raizRef = useRef<HTMLElement>(null)
  const [ativo, setAtivo] = useState(0)
  const [pausado, setPausado] = useState(false)

  /** Para que lado o cartão que sai é arremessado: 1 direita, -1 esquerda. */
  const ladoSaidaRef = useRef<1 | -1>(1)
  /** 1 = avançou; -1 = voltou. */
  const sentidoRef = useRef<1 | -1>(1)
  const anteriorRef = useRef(0)
  const montadoRef = useRef(false)
  const cicloRef = useRef<gsap.core.Tween | null>(null)
  const sobreRef = useRef(false)
  const visivelRef = useRef(false)
  const pausadoRef = useRef(false)
  pausadoRef.current = pausado

  const deveGirar = () =>
    !pausadoRef.current && !sobreRef.current && visivelRef.current

  const sincronizarCiclo = () => {
    const ciclo = cicloRef.current
    if (!ciclo) return
    if (deveGirar()) ciclo.play()
    else ciclo.pause()
  }

  const proximo = () => {
    sentidoRef.current = 1
    setAtivo((atual) => (atual + 1) % total)
  }

  const anterior = () => {
    sentidoRef.current = -1
    setAtivo((atual) => (atual - 1 + total) % total)
  }

  const irPara = (indice: number) => {
    setAtivo((atual) => {
      sentidoRef.current = indice >= atual ? 1 : -1
      return indice
    })
  }

  const alternarPausa = () => setPausado((valor) => !valor)

  // Pilha: cada troca de `ativo` reposiciona os cartões.
  useGSAP(
    () => {
      const cartoes = gsap.utils.toArray<HTMLElement>('[data-cartao]')
      const reduzido = prefereMenosMovimento()
      const saiu = anteriorRef.current
      const sentido = sentidoRef.current
      const lado = ladoSaidaRef.current
      const primeiraVez = !montadoRef.current

      cartoes.forEach((cartao, indice) => {
        const alvo = alvoDaPosicao(posicaoNaPilha(indice, ativo, total))

        if (primeiraVez || reduzido) {
          gsap.set(cartao, { ...alvo, xPercent: 0, yPercent: 0 })
          return
        }

        gsap.killTweensOf(cartao)

        if (sentido === 1 && indice === saiu && indice !== ativo) {
          // Sai rápido, arremessado para o lado, e reaparece no fundo da pilha.
          gsap
            .timeline()
            .set(cartao, { zIndex: 40 })
            .to(cartao, {
              xPercent: 125 * lado,
              yPercent: -8,
              rotation: 18 * lado,
              autoAlpha: 0,
              duration: 0.3,
              ease: 'power3.in',
            })
            .set(cartao, { ...alvo, xPercent: 0, yPercent: 0, autoAlpha: 0 })
            .to(cartao, { autoAlpha: alvo.autoAlpha, duration: 0.4 })
          return
        }

        if (sentido === -1 && indice === ativo) {
          // Voltando: o cartão entra pelo lado e assenta com elástico.
          gsap.fromTo(
            cartao,
            {
              ...alvo,
              zIndex: 40,
              xPercent: -125,
              yPercent: -8,
              rotation: -18,
              autoAlpha: 0,
            },
            {
              xPercent: 0,
              yPercent: 0,
              rotation: 0,
              autoAlpha: 1,
              duration: 1.1,
              ease: 'elastic.out(1, 0.6)',
              onComplete: () => gsap.set(cartao, { zIndex: alvo.zIndex }),
            },
          )
          return
        }

        const naFrente = alvo.zIndex === 30
        gsap.set(cartao, { zIndex: alvo.zIndex })
        gsap.to(cartao, {
          x: alvo.x,
          y: alvo.y,
          scale: alvo.scale,
          rotation: alvo.rotation,
          autoAlpha: alvo.autoAlpha,
          filter: alvo.filter,
          xPercent: 0,
          yPercent: 0,
          // Quem assume a frente entra com elástico; o resto só se ajeita.
          duration: naFrente ? 1.15 : 0.7,
          ease: naFrente ? 'elastic.out(1, 0.5)' : 'power3.out',
          delay: naFrente ? 0.14 : 0.06,
        })
      })

      // O número do cartão da frente conta de zero até o valor.
      const valor = raizRef.current?.querySelector<HTMLElement>(
        `[data-cartao="${ativo}"] [data-valor]`,
      )
      if (valor && !reduzido && !primeiraVez) {
        const fim = Number(valor.dataset.valor)
        const contador = { n: 0 }
        gsap.to(contador, {
          n: fim,
          duration: 0.9,
          delay: 0.2,
          ease: 'power2.out',
          onUpdate: () => {
            valor.textContent = String(Math.round(contador.n))
          },
        })
      }

      // Tira a inclinação de quem foi para trás.
      gsap.to('[data-inclina]', {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        overwrite: 'auto',
      })

      montadoRef.current = true
      anteriorRef.current = ativo
      ladoSaidaRef.current = 1
    },
    { scope: raizRef, dependencies: [ativo, total] },
  )

  // Relógio do giro: a barra do cartão ativo enche e, no fim, chama o próximo.
  useGSAP(
    () => {
      const barra = `[data-preenchimento="${ativo}"]`
      gsap.set('[data-preenchimento]', { scaleX: 0 })

      if (prefereMenosMovimento()) {
        gsap.set(barra, { scaleX: 1 })
        return
      }

      const ciclo = gsap.fromTo(
        barra,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: intervaloMs / 1000,
          ease: 'none',
          paused: true,
          onComplete: proximo,
        },
      )
      cicloRef.current = ciclo
      sincronizarCiclo()

      return () => {
        ciclo.kill()
        cicloRef.current = null
      }
    },
    {
      scope: raizRef,
      dependencies: [ativo, pausado, intervaloMs],
      revertOnUpdate: true,
    },
  )

  // Uma vez só: entrada da seção, visibilidade e gestos do palco.
  useGSAP(
    (_contexto, contextSafe) => {
      const raiz = raizRef.current
      const palco = raiz?.querySelector<HTMLElement>('[data-deck-palco]')
      if (!raiz || !palco || !contextSafe) return

      const reduzido = prefereMenosMovimento()

      ScrollTrigger.create({
        trigger: raiz,
        start: 'top 70%',
        end: 'bottom 20%',
        onToggle: (self) => {
          visivelRef.current = self.isActive
          sincronizarCiclo()
        },
      })

      if (!reduzido) {
        gsap.from('[data-deck-entra]', {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: raiz, start: 'top 72%' },
        })
        gsap.from(palco, {
          autoAlpha: 0,
          y: 120,
          scale: 0.86,
          duration: 1.3,
          ease: 'elastic.out(1, 0.7)',
          scrollTrigger: { trigger: palco, start: 'top 85%' },
        })
      }

      const cartaoDaFrente = () =>
        palco.querySelector<HTMLElement>(
          `[data-cartao="${anteriorRef.current}"]`,
        )

      // Inclinação 3D e reflexo seguindo o ponteiro.
      const inclinar = contextSafe((evento: PointerEvent) => {
        if (reduzido || evento.pointerType === 'touch') return
        const area = palco.getBoundingClientRect()
        const nx = ((evento.clientX - area.left) / area.width) * 2 - 1
        const ny = ((evento.clientY - area.top) / area.height) * 2 - 1
        const alvo =
          cartaoDaFrente()?.querySelector<HTMLElement>('[data-inclina]')
        if (!alvo) return
        gsap.to(alvo, {
          rotationY: nx * 9,
          rotationX: -ny * 7,
          '--bx': `${(nx + 1) * 50}%`,
          '--by': `${(ny + 1) * 50}%`,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })

      const desinclinar = contextSafe(() => {
        gsap.to('[data-inclina]', {
          rotationX: 0,
          rotationY: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto',
        })
      })

      // Arraste: o cartão segue o dedo; solto longe, é arremessado e vem o próximo.
      let arraste: { id: number; inicioX: number; dx: number } | null = null

      const pegar = contextSafe((evento: PointerEvent) => {
        if (evento.button !== 0) return
        arraste = { id: evento.pointerId, inicioX: evento.clientX, dx: 0 }
        palco.setPointerCapture(evento.pointerId)
      })

      const arrastar = contextSafe((evento: PointerEvent) => {
        if (!arraste || evento.pointerId !== arraste.id) return
        arraste.dx = evento.clientX - arraste.inicioX
        if (Math.abs(arraste.dx) < LIMIAR_CLIQUE) return
        const cartao = cartaoDaFrente()
        if (cartao) {
          gsap.set(cartao, { x: arraste.dx, rotation: arraste.dx * 0.04 })
        }
      })

      const soltar = contextSafe((evento: PointerEvent) => {
        if (!arraste || evento.pointerId !== arraste.id) return
        const { dx } = arraste
        arraste = null
        if (palco.hasPointerCapture(evento.pointerId)) {
          palco.releasePointerCapture(evento.pointerId)
        }

        if (Math.abs(dx) < LIMIAR_CLIQUE) {
          proximo()
          return
        }
        if (Math.abs(dx) > LIMIAR_ARREMESSO) {
          ladoSaidaRef.current = dx > 0 ? 1 : -1
          proximo()
          return
        }
        const cartao = cartaoDaFrente()
        if (cartao) {
          gsap.to(cartao, {
            x: 0,
            rotation: 0,
            duration: 0.9,
            ease: 'elastic.out(1, 0.5)',
          })
        }
      })

      const entrar = () => {
        sobreRef.current = true
        sincronizarCiclo()
      }
      const sair = () => {
        sobreRef.current = false
        sincronizarCiclo()
        desinclinar()
      }

      palco.addEventListener('pointermove', inclinar)
      palco.addEventListener('pointerdown', pegar)
      palco.addEventListener('pointermove', arrastar)
      palco.addEventListener('pointerup', soltar)
      palco.addEventListener('pointercancel', soltar)
      palco.addEventListener('pointerenter', entrar)
      palco.addEventListener('pointerleave', sair)

      return () => {
        palco.removeEventListener('pointermove', inclinar)
        palco.removeEventListener('pointerdown', pegar)
        palco.removeEventListener('pointermove', arrastar)
        palco.removeEventListener('pointerup', soltar)
        palco.removeEventListener('pointercancel', soltar)
        palco.removeEventListener('pointerenter', entrar)
        palco.removeEventListener('pointerleave', sair)
      }
    },
    { scope: raizRef },
  )

  return { raizRef, ativo, pausado, proximo, anterior, irPara, alternarPausa }
}
