import { useRef } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap'

/** Rotação máxima (graus) do cartão inclinado pelo ponteiro. */
const INCLINACAO = 6

/**
 * Dá vida a uma página de produto, guiada pela rolagem. Os componentes só se
 * marcam; quem anima é este hook, no painel (aba) aberto:
 * - títulos (h1, h2) surgem palavra por palavra ao entrar na tela;
 * - `.cartao-vivo` entram em cascata; com mouse, a luz segue o ponteiro
 *   (--bx/--by, desenhada no CSS) e o cartão inclina um pouco em 3D;
 * - `.chip-vivo` (chips e botões) entram em cascata, com um leve salto;
 * - `[data-paralaxe="n"]` anda com a rolagem em outra velocidade: n > 0 fica
 *   para trás (mais fundo), n < 0 vai à frente.
 * Com "reduzir movimento", nada disso liga: o conteúdo já está todo à vista.
 */
export function useVidaDaPagina(ativa: string) {
  const raizRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const raiz = raizRef.current
      const painel = raiz?.querySelector<HTMLElement>(`[data-aba="${ativa}"]`)
      if (!painel) return
      const mm = gsap.matchMedia()

      mm.add(
        {
          movimento: '(prefers-reduced-motion: no-preference)',
          mouse: '(hover: hover) and (pointer: fine)',
        },
        (contexto) => {
          if (!contexto.conditions?.movimento) return
          const limpezas: Array<() => void> = []

          // Títulos: cada palavra sobe de dentro de uma máscara. (Quem já anima as
          // próprias palavras, como a ChamadaFinal, marca data-palavras.)
          for (const titulo of painel.querySelectorAll<HTMLElement>(
            'h1:not([data-palavras]), h2:not([data-palavras])',
          )) {
            SplitText.create(titulo, {
              type: 'words',
              mask: 'words',
              onSplit: (partes) =>
                gsap.from(partes.words, {
                  yPercent: 110,
                  duration: 0.9,
                  ease: 'power4.out',
                  stagger: 0.045,
                  scrollTrigger: {
                    trigger: titulo,
                    start: 'top 88%',
                    once: true,
                  },
                }),
            })
          }

          // Cartões e chips: entram em cascata, em lotes, ao chegar na tela.
          const cascata = (
            seletor: string,
            de: gsap.TweenVars,
            para: gsap.TweenVars,
          ) => {
            const itens = painel.querySelectorAll<HTMLElement>(seletor)
            if (!itens.length) return
            gsap.set(itens, de)
            ScrollTrigger.batch(itens, {
              start: 'top 92%',
              once: true,
              onEnter: (lote) => gsap.to(lote, { ...para, overwrite: 'auto' }),
            })
          }
          cascata(
            '.cartao-vivo',
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.09,
            },
          )
          cascata(
            '.chip-vivo',
            { autoAlpha: 0, y: 14, scale: 0.92 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              ease: 'back.out(2)',
              stagger: 0.05,
              clearProps: 'scale',
            },
          )

          // Paralaxe: cada camada anda com a rolagem na sua velocidade.
          for (const camada of painel.querySelectorAll<HTMLElement>(
            '[data-paralaxe]',
          )) {
            const fator = Number(camada.dataset.paralaxe) || 0
            const trecho = camada.closest('section') ?? camada
            gsap.fromTo(
              camada,
              { y: () => -fator * window.innerHeight * 0.2 },
              {
                y: () => fator * window.innerHeight * 0.2,
                ease: 'none',
                scrollTrigger: {
                  trigger: trecho,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            )
          }

          // Com mouse: a luz segue o ponteiro e o cartão inclina de leve.
          if (contexto.conditions.mouse) {
            for (const cartao of painel.querySelectorAll<HTMLElement>(
              '.cartao-vivo',
            )) {
              gsap.set(cartao, { transformPerspective: 900 })
              const girarX = gsap.quickTo(cartao, 'rotationX', {
                duration: 0.5,
                ease: 'power3.out',
              })
              const girarY = gsap.quickTo(cartao, 'rotationY', {
                duration: 0.5,
                ease: 'power3.out',
              })
              const mover = (evento: PointerEvent) => {
                const caixa = cartao.getBoundingClientRect()
                const x = (evento.clientX - caixa.left) / caixa.width
                const y = (evento.clientY - caixa.top) / caixa.height
                cartao.style.setProperty('--bx', `${(x * 100).toFixed(1)}%`)
                cartao.style.setProperty('--by', `${(y * 100).toFixed(1)}%`)
                girarY((x - 0.5) * INCLINACAO)
                girarX((0.5 - y) * INCLINACAO)
              }
              const sair = () => {
                girarX(0)
                girarY(0)
              }
              cartao.addEventListener('pointermove', mover)
              cartao.addEventListener('pointerleave', sair)
              limpezas.push(() => {
                cartao.removeEventListener('pointermove', mover)
                cartao.removeEventListener('pointerleave', sair)
              })
            }
          }

          // O painel acabou de aparecer: as medidas da rolagem mudaram.
          ScrollTrigger.refresh()
          return () => {
            for (const limpar of limpezas) limpar()
          }
        },
      )

      return () => mm.revert()
    },
    { scope: raizRef, dependencies: [ativa], revertOnUpdate: true },
  )

  return raizRef
}
