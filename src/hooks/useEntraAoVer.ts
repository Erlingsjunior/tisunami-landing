import { useEffect, useRef } from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Tempo máximo esperando o bloco entrar na tela antes de mostrar assim mesmo. */
const ESPERA_MAXIMA = 2500
/** Tempo para todas as falas terminarem de surgir (até ~7 falas). */
const TEMPO_DA_ANIMACAO = 7000

/**
 * Marca um bloco com data-visivel="nao" até ele entrar na tela, e então "sim":
 * o CSS (classe fala-surge em styles.css) faz as falas aparecerem uma a uma.
 *
 * O conteúdo nunca fica preso escondido: sem JavaScript, com "reduzir
 * movimento" ou com a aba do navegador em segundo plano, ele já nasce visível;
 * e se o observador não avisar a tempo, ele aparece assim mesmo.
 */
export function useEntraAoVer<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const bloco = ref.current
    if (!bloco || prefereMenosMovimento() || document.hidden) return

    let fim = 0
    const mostrar = () => {
      bloco.dataset.visivel = 'sim'
      observador.disconnect()
      clearTimeout(espera)
      // Depois do tempo da animação, tudo fica à vista de vez (mesmo que o
      // navegador não tenha tocado a animação, com a página em segundo plano).
      fim = window.setTimeout(() => {
        bloco.dataset.visivel = 'fim'
      }, TEMPO_DA_ANIMACAO)
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) mostrar()
      },
      { threshold: 0.15 },
    )

    bloco.dataset.visivel = 'nao'
    observador.observe(bloco)
    // Já na tela ao abrir a página (ex.: a abertura): anima sem esperar rolagem.
    const espera = window.setTimeout(mostrar, ESPERA_MAXIMA)
    return () => {
      observador.disconnect()
      clearTimeout(espera)
      clearTimeout(fim)
    }
  }, [])

  return ref
}
