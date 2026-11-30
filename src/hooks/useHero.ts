import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import type { Oceano } from '@/lib/oceano/criarOceano'
import { rolarAte } from '@/lib/rolagem'

/** Quanto se rola (em fração da altura da tela) só com o mar, antes de o título entrar. */
const ROLAGEM_ATE_O_TITULO = 0.1
/** Ponto do scroll do hero (0 a 1) em que a onda começa a nascer. */
const INICIO_DA_ONDA = 0.24

/** Segundos que a cena leva para tocar inteira quando a pessoa clica no botão. */
const DURACAO_DA_CENA = 7.5
/** Para onde cada linha do título é arremessada quando a cena começa. */
const RUMOS = [{ y: '-110vh' }, { x: '-110vw' }, { x: '110vw' }, { y: '110vh' }]

const limitar = (v: number) => Math.min(1, Math.max(0, v))

/**
 * Coreografia do hero, toda guiada pelo scroll:
 * 1. só o mar e a lua;
 * 2. o título entra (e sai, se a pessoa voltar ao topo);
 * 3. o título sobe e some, a onda nasce enorme lá no horizonte;
 * 4. enquanto ela vem, surge a frase;
 * 5. a onda chega, se ergue e quebra sobre quem olha.
 * O palco fica preso por `position: sticky`; aqui só lemos o progresso.
 */
export function useHero() {
  const raizRef = useRef<HTMLElement>(null)
  const oceanoRef = useRef<Oceano | null>(null)
  const progressoRef = useRef(0)

  const registrarOceano = (oceano: Oceano) => {
    oceanoRef.current = oceano
    oceano.definirProgresso(progressoRef.current)
  }

  useGSAP(
    () => {
      const raiz = raizRef.current
      if (!raiz) return
      const mm = gsap.matchMedia()

      mm.add(
        {
          movimento: '(prefers-reduced-motion: no-preference)',
          telaLarga: '(min-width: 1024px)',
        },
        (contexto) => {
          // Com "reduzir movimento", o título já está na tela desde o início.
          if (!contexto.conditions?.movimento) return
          // No celular a palavra estica menos, para caber na largura da tela.
          const larguraFinal = contexto.conditions.telaLarga ? '125%' : '108%'

          const entrada = gsap
            .timeline({ paused: true, defaults: { ease: 'power4.out' } })
            .from('[data-hero-sombra]', { autoAlpha: 0, duration: 1.2 }, 0)
            .from(
              '[data-hero-linha]',
              { yPercent: 140, duration: 1.05, stagger: 0.09 },
              0,
            )
            // A palavra-chave chega espremida e abre até a largura cheia. Sem
            // mola: a largura final já é o limite da fonte, e o repique batia
            // nesse teto e voltava aos trancos.
            .fromTo(
              '[data-hero-destaque]',
              { fontStretch: '62%' },
              { fontStretch: larguraFinal, duration: 1.15, ease: 'expo.out' },
              0.3,
            )
            .from(
              '[data-hero-apoio]',
              { autoAlpha: 0, y: 26, duration: 0.9, stagger: 0.08 },
              0.55,
            )

          // A partir daqui quem esconde o conteúdo é o estado inicial acima.
          for (const el of raiz.querySelectorAll('.aguarda-js')) {
            el.classList.remove('aguarda-js')
          }

          // Primeiro só o mar; o título entra quando a pessoa começa a rolar
          // e recolhe se ela voltar ao topo.
          ScrollTrigger.create({
            trigger: raiz,
            start: () =>
              `top+=${Math.round(window.innerHeight * ROLAGEM_ATE_O_TITULO)} top`,
            end: 'bottom top',
            invalidateOnRefresh: true,
            onEnter: () => entrada.timeScale(1).play(),
            onLeaveBack: () => entrada.timeScale(2.4).reverse(),
          })

          gsap.from('[data-hero-dica-texto]', {
            autoAlpha: 0,
            duration: 0.9,
            delay: 0.8,
          })

          // Clicou no botão: a cena toca sozinha. O texto sai, o mar fica
          // calmo, a onda nasce, vem, quebra sobre a pessoa e ela cai na
          // seção seguinte. É o mesmo scroll, só que conduzido.
          const acao = raiz.querySelector<HTMLAnchorElement>('[data-hero-acao]')
          // No clique o texto sai na hora, cada linha para um lado, para a
          // pessoa entender que algo começou; o mar fica livre para a onda.
          const arremessarTexto = () => {
            const mascaras = raiz.querySelectorAll('[data-hero-titulo] > span')
            const linhas = Array.from(
              raiz.querySelectorAll<HTMLElement>('[data-hero-linha]'),
            )
            gsap.set(mascaras, { overflow: 'visible' })
            linhas.forEach((linha, indice) => {
              gsap.to(linha, {
                ...RUMOS[indice % RUMOS.length],
                rotation: indice % 2 === 0 ? -7 : 7,
                duration: 0.7,
                delay: indice * 0.05,
                ease: 'power3.in',
              })
            })
            gsap.to('[data-hero-apoio]', {
              autoAlpha: 0,
              duration: 0.3,
              ease: 'power2.in',
            })
            // Quando o scroll já escondeu o bloco, tudo volta ao lugar para
            // quem subir de novo ao topo encontrar o título inteiro.
            gsap.delayedCall(4, () => {
              gsap.set(linhas, { x: 0, y: 0, rotation: 0 })
              gsap.set(mascaras, { clearProps: 'overflow' })
              gsap.set('[data-hero-apoio]', { autoAlpha: 1 })
            })
          }
          const tocarCena = (evento: MouseEvent) => {
            const destino = document.querySelector<HTMLElement>(
              acao?.getAttribute('href') ?? '',
            )
            if (!destino) return
            evento.preventDefault()
            evento.stopPropagation()
            arremessarTexto()
            // Um pulso elétrico varre o mar antes de a onda nascer.
            oceanoRef.current?.dispararPulso()
            rolarAte(destino, DURACAO_DA_CENA)
          }
          acao?.addEventListener('click', tocarCena)

          return () => acao?.removeEventListener('click', tocarCena)
        },
      )

      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: raiz,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            onUpdate: (self) => {
              // O mar só começa a mudar depois que o título teve seu momento.
              const onda = limitar(
                (self.progress - INICIO_DA_ONDA) / (1 - INICIO_DA_ONDA),
              )
              progressoRef.current = onda
              oceanoRef.current?.definirProgresso(onda)
            },
          },
        })
        .to('[data-hero-dica]', { autoAlpha: 0, duration: 0.05 }, 0.26)
        // O título sobe e some; a sombra de leitura sai junto e libera o mar.
        .fromTo(
          '[data-hero-conteudo]',
          { yPercent: 0, autoAlpha: 1 },
          {
            yPercent: -16,
            autoAlpha: 0,
            ease: 'power1.in',
            duration: 0.12,
            immediateRender: false,
          },
          0.3,
        )
        .fromTo(
          '[data-hero-sombra]',
          { opacity: 1 },
          { opacity: 0, duration: 0.12, immediateRender: false },
          0.3,
        )
        // Com a onda vindo, a frase surge; some antes de a onda se erguer de vez.
        .fromTo(
          '[data-hero-manifesto]',
          { autoAlpha: 0, scale: 0.88, yPercent: 8 },
          {
            autoAlpha: 1,
            scale: 1,
            yPercent: 0,
            ease: 'power2.out',
            duration: 0.1,
          },
          0.5,
        )
        .to(
          '[data-hero-manifesto]',
          { autoAlpha: 0, scale: 1.1, ease: 'power2.in', duration: 0.07 },
          0.72,
        )
        // A quebra em si acontece no WebGL; o véu só emenda com a próxima seção.
        .to(
          '[data-hero-veu]',
          { opacity: 1, ease: 'power1.in', duration: 0.04 },
          0.96,
        )

      return () => mm.revert()
    },
    { scope: raizRef },
  )

  return { raizRef, registrarOceano }
}
