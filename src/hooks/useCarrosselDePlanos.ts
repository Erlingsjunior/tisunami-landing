import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Pensa os planos no celular: uma fila que desliza para o lado (snap). Sabe
 * qual cartão está no centro (só ele mostra o botão) e começa centrado no
 * plano recomendado. Na tela larga a fila vira grade e nada disso aparece.
 * `chave` muda quando a fila troca de cartões (outra aba): volta ao começo.
 */
export function useCarrosselDePlanos(inicial: number, chave = '') {
  const trilhoRef = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState(inicial)

  const irPara = useCallback((indice: number, suave = true) => {
    const trilho = trilhoRef.current
    const cartao = trilho?.children[indice] as HTMLElement | undefined
    if (!trilho || !cartao) return
    // Medido pela própria fila (offsetLeft conta a partir da seção).
    const fila = trilho.getBoundingClientRect()
    const caixa = cartao.getBoundingClientRect()
    const centro = caixa.left - fila.left + caixa.width / 2
    trilho.scrollTo({
      left: trilho.scrollLeft + centro - fila.width / 2,
      behavior: suave ? 'smooth' : 'instant',
    })
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: a chave troca os cartões da fila
  useEffect(() => {
    const trilho = trilhoRef.current
    if (!trilho) return
    setAtual(inicial)
    let quadro = 0
    const aoRolar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        const meio = trilho.getBoundingClientRect()
        const alvo = meio.left + meio.width / 2
        let melhor = 0
        let menor = Number.POSITIVE_INFINITY
        Array.from(trilho.children).forEach((filho, i) => {
          const r = filho.getBoundingClientRect()
          const distancia = Math.abs(r.left + r.width / 2 - alvo)
          if (distancia < menor) {
            menor = distancia
            melhor = i
          }
        })
        setAtual(melhor)
      })
    }
    // Só no celular a fila rola; começa no recomendado, sem animação,
    // depois que a página já se arrumou.
    const comeco = requestAnimationFrame(() => {
      if (trilho.scrollWidth > trilho.clientWidth) irPara(inicial, false)
    })
    trilho.addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      cancelAnimationFrame(quadro)
      cancelAnimationFrame(comeco)
      trilho.removeEventListener('scroll', aoRolar)
    }
  }, [inicial, irPara, chave])

  return { trilhoRef, atual, irPara }
}
