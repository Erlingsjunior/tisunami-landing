import { useLayoutEffect, useRef } from 'react'

/** Maior aumento para palavras curtas (a vaga tem altura para isso). */
const MAXIMO = 1.45
/** Folga de cada lado da palavra dentro da vaga. */
const FOLGA = 0.94

/**
 * Pensa a vaga do título que gira: mede cada palavra no tamanho normal e
 * calcula quanto ela cresce ou encolhe (--encaixe) para caber na largura da
 * vaga, sem quebrar linha. Refaz quando a vaga muda de largura (girar o
 * celular, mudar a janela) e quando as fontes terminam de carregar.
 */
export function useEncaixeDaPalavra<T extends HTMLElement>(maximo = MAXIMO) {
  const vagaRef = useRef<T>(null)

  useLayoutEffect(() => {
    const vaga = vagaRef.current
    if (!vaga) return
    const medir = () => {
      const largura = vaga.clientWidth * FOLGA
      for (const palavra of vaga.querySelectorAll<HTMLElement>(
        '[data-palavra]',
      )) {
        palavra.style.setProperty('--encaixe', '1')
        const natural = palavra.scrollWidth || 1
        const encaixe = Math.min(maximo, largura / natural)
        palavra.style.setProperty('--encaixe', encaixe.toFixed(3))
      }
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(vaga)
    document.fonts?.ready.then(medir)
    return () => observador.disconnect()
  }, [maximo])

  return vagaRef
}
