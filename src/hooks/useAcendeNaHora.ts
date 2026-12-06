import { type RefObject, useEffect, useState } from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Tempo máximo esperando o bloco entrar na tela antes de acender assim mesmo. */
const ESPERA_MAXIMA = 2500

/**
 * Acende coisas em sequência (ex.: as setas vivas de um fluxo) quando o bloco
 * entra na tela: cada uma no seu atraso, em segundos, contado a partir dali.
 * Com "reduzir movimento" ou a aba em segundo plano, tudo já nasce aceso.
 */
export function useAcendeNaHora(
  blocoRef: RefObject<HTMLElement | null>,
  atrasos: number[],
) {
  const total = atrasos.length
  const chave = atrasos.join(',')
  const [acesas, setAcesas] = useState<boolean[]>(() =>
    Array.from({ length: total }, () => false),
  )

  useEffect(() => {
    const bloco = blocoRef.current
    const segundos = chave ? chave.split(',').map(Number) : []
    if (!bloco || prefereMenosMovimento() || document.hidden) {
      setAcesas(segundos.map(() => true))
      return
    }
    const relogios: number[] = []
    let comecou = false
    const comecar = () => {
      if (comecou) return
      comecou = true
      observador.disconnect()
      segundos.forEach((s, i) => {
        relogios.push(
          window.setTimeout(() => {
            setAcesas((antes) => antes.map((v, j) => (j === i ? true : v)))
          }, s * 1000),
        )
      })
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) comecar()
      },
      { threshold: 0.15 },
    )
    observador.observe(bloco)
    relogios.push(window.setTimeout(comecar, ESPERA_MAXIMA))
    return () => {
      observador.disconnect()
      for (const r of relogios) clearTimeout(r)
    }
  }, [blocoRef, chave])

  return acesas
}
