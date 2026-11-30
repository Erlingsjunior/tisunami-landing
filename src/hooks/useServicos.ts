import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import {
  formaNaCorrente,
  painelEmDestaque,
  voltaNaCorrente,
} from '@/utils/corrente'

/** Quanto a corrente demora para alcançar o comando: é o que dá peso de água. */
const INERCIA = 0.1
/** Margem de cada lado da tela (fração da largura) em que a roda continua rolando a página. */
const MARGEM_LIVRE = 0.08
/** Quantos painéis a corrente anda por pixel de roda. */
const PASSO_DA_RODA = 0.0026
/** Tempo parado até a corrente assentar no painel mais próximo. */
const ASSENTA_EM_MS = 170

/**
 * Movimento da seção de serviços.
 * Tela larga: uma corrente sem fim. Um painel por vez fica em destaque, grande
 * e firme; os outros ficam menores, boiando sobre os fios de água; depois do
 * último vem o primeiro de novo. Quem move é a pessoa: roda do mouse ou arrasto
 * sobre a faixa dos painéis, ou as setas. Com o mouse fora dessa faixa (ou nas
 * margens laterais), a roda continua rolando a página normalmente.
 * Celular: os painéis ficam empilhados e sobem ao entrar na tela.
 * Com "reduzir movimento" nada roda: é uma lista comum.
 */
export function useServicos() {
  const raizRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const raiz = raizRef.current
      if (!raiz) return
      const mm = gsap.matchMedia(raiz)

      mm.add(
        {
          corrente:
            '(prefers-reduced-motion: no-preference) and (min-width: 1024px)',
          empilhado:
            '(prefers-reduced-motion: no-preference) and (max-width: 1023.98px)',
        },
        (contexto) => {
          const paineis = Array.from(
            raiz.querySelectorAll<HTMLElement>('[data-servico]'),
          )
          const zona = raiz.querySelector<HTMLElement>('[data-servicos-zona]')
          if (paineis.length === 0 || !zona) return
          const total = paineis.length

          gsap.from('[data-servicos-entra]', {
            autoAlpha: 0,
            y: 36,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: raiz, start: 'top 72%' },
          })

          if (contexto.conditions?.empilhado) {
            for (const painel of paineis) {
              gsap.from(painel, {
                autoAlpha: 0,
                y: 48,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: painel, start: 'top 88%' },
              })
            }
            return
          }

          const bases = paineis.map((painel) =>
            painel.querySelector<HTMLElement>('[data-servico-base]'),
          )
          const cabecalho = raiz.querySelector('[data-servicos-cabecalho]')
          const letreiro = raiz.querySelector('[data-servicos-letreiro]')
          const progresso = raiz.querySelector('[data-servicos-progresso]')
          const contador = raiz.querySelector('[data-servicos-contador]')
          const anterior = raiz.querySelector('[data-servicos-anterior]')
          const proximo = raiz.querySelector('[data-servicos-proximo]')

          // Medidas do leito: refeitas sempre que o tamanho muda.
          const leito = { largura: 0, vao: 0, foco: 0, centros: [] as number[] }
          const medir = () => {
            leito.largura = paineis[0].offsetWidth
            leito.centros = paineis.map((p) => p.offsetLeft + p.offsetWidth / 2)
            leito.vao =
              total > 1
                ? paineis[1].offsetLeft - paineis[0].offsetLeft - leito.largura
                : 0
            // O painel em destaque estaciona alinhado com o título da seção.
            const coluna = cabecalho?.getBoundingClientRect().left ?? 0
            const respiro = Number.parseFloat(
              getComputedStyle(paineis[0].parentElement ?? raiz).paddingLeft,
            )
            leito.foco = coluna + respiro + leito.largura / 2
          }

          // Posição da corrente em painéis. Não tem limite: quem dá a volta é o desenho.
          const corrente = { alvo: 0, atual: 0, destaque: -1 }
          let naTela = false
          let assentar: ReturnType<typeof setTimeout> | undefined

          const assentarDepois = () => {
            clearTimeout(assentar)
            assentar = setTimeout(() => {
              corrente.alvo = Math.round(corrente.alvo)
            }, ASSENTA_EM_MS)
          }
          const andar = (passos: number) => {
            clearTimeout(assentar)
            corrente.alvo = Math.round(corrente.alvo) + passos
          }

          const desenhar = (forcar = false) => {
            if (!naTela && !forcar) return
            corrente.atual += (corrente.alvo - corrente.atual) * INERCIA
            const tempo = gsap.ticker.time

            paineis.forEach((painel, indice) => {
              const forma = formaNaCorrente(
                voltaNaCorrente(indice - corrente.atual, total),
                leito.largura,
                leito.vao,
                tempo,
              )
              gsap.set(painel, {
                x: leito.foco + forma.x - leito.centros[indice],
                y: forma.y,
                scale: forma.escala,
                rotation: forma.giro,
                opacity: forma.opacidade,
                zIndex: forma.camada,
              })
              // Os detalhes só aparecem no painel que está em destaque.
              gsap.set(bases[indice], { opacity: forma.foco })
              painel.dataset.emFoco = forma.foco > 0.6 ? 'true' : 'false'
            })

            const volta = (corrente.atual / total) * Math.PI * 2
            gsap.set(letreiro, { xPercent: -21 - 21 * Math.cos(volta) })

            const destaque = painelEmDestaque(corrente.atual, total)
            if (destaque !== corrente.destaque) {
              corrente.destaque = destaque
              gsap.to(progresso, {
                scaleX: (destaque + 1) / total,
                duration: 0.6,
                ease: 'power3.out',
              })
              if (contador) {
                contador.textContent = `${String(destaque + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
              }
            }
          }

          // A roda só vira corrente com o mouse sobre a faixa dos painéis e
          // fora das margens laterais; no resto ela rola a página.
          const aoRodar = (evento: WheelEvent) => {
            const margem = window.innerWidth * MARGEM_LIVRE
            if (
              evento.clientX < margem ||
              evento.clientX > window.innerWidth - margem
            )
              return
            const delta =
              Math.abs(evento.deltaX) > Math.abs(evento.deltaY)
                ? evento.deltaX
                : evento.deltaY
            evento.preventDefault()
            evento.stopPropagation()
            corrente.alvo += Math.max(
              -0.5,
              Math.min(0.5, delta * PASSO_DA_RODA),
            )
            assentarDepois()
          }

          // Arrastar com o mouse (ou o dedo, em telas grandes de toque).
          const arrasto = { ativo: false, x: 0, alvo: 0 }
          const aoPegar = (evento: PointerEvent) => {
            arrasto.ativo = true
            arrasto.x = evento.clientX
            arrasto.alvo = corrente.alvo
            clearTimeout(assentar)
            zona.setPointerCapture(evento.pointerId)
          }
          const aoArrastar = (evento: PointerEvent) => {
            if (!arrasto.ativo) return
            corrente.alvo =
              arrasto.alvo -
              (evento.clientX - arrasto.x) / (leito.largura * 0.7)
          }
          const aoSoltar = () => {
            if (!arrasto.ativo) return
            arrasto.ativo = false
            corrente.alvo = Math.round(corrente.alvo)
          }
          const voltar = () => andar(-1)
          const avancar = () => andar(1)

          medir()
          const observador = new ResizeObserver(medir)
          observador.observe(raiz)
          observador.observe(paineis[0])
          // Só gasta quadro enquanto a seção está na tela.
          ScrollTrigger.create({
            trigger: raiz,
            start: 'top bottom',
            end: 'bottom top',
            onRefresh: medir,
            onToggle: (self) => {
              naTela = self.isActive
            },
          })

          zona.addEventListener('wheel', aoRodar, { passive: false })
          zona.addEventListener('pointerdown', aoPegar)
          zona.addEventListener('pointermove', aoArrastar)
          zona.addEventListener('pointerup', aoSoltar)
          zona.addEventListener('pointercancel', aoSoltar)
          anterior?.addEventListener('click', voltar)
          proximo?.addEventListener('click', avancar)

          const quadro = () => desenhar()
          desenhar(true)
          gsap.ticker.add(quadro)

          return () => {
            gsap.ticker.remove(quadro)
            clearTimeout(assentar)
            observador.disconnect()
            zona.removeEventListener('wheel', aoRodar)
            zona.removeEventListener('pointerdown', aoPegar)
            zona.removeEventListener('pointermove', aoArrastar)
            zona.removeEventListener('pointerup', aoSoltar)
            zona.removeEventListener('pointercancel', aoSoltar)
            anterior?.removeEventListener('click', voltar)
            proximo?.removeEventListener('click', avancar)
            gsap.killTweensOf(progresso)
            gsap.set([...paineis, ...bases, letreiro, progresso], {
              clearProps: 'all',
            })
            for (const painel of paineis) delete painel.dataset.emFoco
          }
        },
      )

      return () => mm.revert()
    },
    { scope: raizRef },
  )

  return { raizRef }
}
