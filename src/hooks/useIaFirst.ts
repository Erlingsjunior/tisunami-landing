import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

/**
 * Movimento da seção IA first, guiado pelo scroll:
 * 1. o cabeçalho sobe ao entrar na tela;
 * 2. a corrente enche o trilho e destrava o cadeado de cada estação, na ordem
 *    (IA, especialista, produção);
 * 3. no fecho, as duas metades da frase vêm de lados opostos e se juntam.
 * Com "reduzir movimento" nada disso roda: a seção já nasce completa.
 */
export function useIaFirst() {
  const raizRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const raiz = raizRef.current
      if (!raiz) return
      const mm = gsap.matchMedia(raiz)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-ia-entra]', {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '[data-ia-cabecalho]', start: 'top 80%' },
        })

        const etapas = Array.from(
          raiz.querySelectorAll<HTMLElement>('[data-ia-etapa]'),
        )
        const esteira = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: '[data-ia-esteira]',
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        })
        esteira.fromTo(
          '[data-ia-corrente]',
          { '--fluxo': 0 },
          { '--fluxo': 1, duration: 1 },
          0,
        )
        // Cada estação acende quando a corrente chega nela.
        // No desktop o trilho vai de ponta a ponta da tela; no celular ele desce ao lado das estações.
        const trilho = raiz
          .querySelector('[data-ia-trilho]')
          ?.getBoundingClientRect()
        const deitado = trilho ? trilho.width > trilho.height : true
        etapas.forEach((etapa, indice) => {
          // Cada estação destrava na hora em que a corrente passa por ela:
          // a posição do nó ao longo do trilho vira o instante na linha do tempo.
          const no = etapa
            .querySelector('[data-ia-no]')
            ?.getBoundingClientRect()
          const quando =
            no && trilho
              ? Math.min(
                  0.94,
                  Math.max(
                    0,
                    deitado
                      ? (no.left + no.width / 2 - trilho.left) / trilho.width
                      : (no.top + no.height / 2 - trilho.top) / trilho.height,
                  ),
                )
              : (indice / etapas.length) * 0.92
          esteira.fromTo(
            etapa,
            { autoAlpha: 0.2, y: 30 },
            { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.24 },
            quando,
          )
          // O cadeado da estação destrava quando a corrente chega nela.
          esteira.fromTo(
            etapa.querySelector('[data-ia-no]'),
            { color: '#5f7684', borderColor: 'rgba(234, 246, 247, 0.25)' },
            { color: '#2ff0de', borderColor: '#2ff0de', duration: 0.08 },
            quando + 0.08,
          )
          esteira.fromTo(
            etapa.querySelector('[data-ia-arco]'),
            { rotation: 0, y: 2 },
            {
              rotation: 28,
              y: 0,
              transformOrigin: '100% 100%',
              ease: 'back.out(4)',
              duration: 0.1,
            },
            quando + 0.08,
          )
        })

        const linhas = Array.from(
          raiz.querySelectorAll<HTMLElement>('[data-ia-fecho-linha]'),
        )
        const fecho = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: '[data-ia-fecho]',
            start: 'top 95%',
            // Termina cedo: a frase precisa fechar mesmo sendo o fim da página.
            end: 'bottom 90%',
            scrub: 0.6,
          },
        })
        linhas.forEach((linha, indice) => {
          fecho.fromTo(
            linha,
            { xPercent: indice % 2 === 0 ? -22 : 22, autoAlpha: 0 },
            { xPercent: 0, autoAlpha: 1 },
            0,
          )
        })
      })

      return () => mm.revert()
    },
    { scope: raizRef },
  )

  return { raizRef }
}
