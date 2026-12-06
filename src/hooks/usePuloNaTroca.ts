import { useEffect, useRef } from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/**
 * Pulo elástico: a cada troca (o gatilho muda), o elemento encolhe um pouco,
 * passa do tamanho e volta, como uma mola. Mexe só na propriedade `scale`,
 * então não briga com o balanço (`translate`) nem com a inclinação
 * (`transform`). Não pula ao montar nem com "reduzir movimento".
 */
export function usePuloNaTroca<T extends HTMLElement>(gatilho: string) {
  const ref = useRef<T>(null)
  const primeiro = useRef(gatilho)

  useEffect(() => {
    const el = ref.current
    if (!el || gatilho === primeiro.current || prefereMenosMovimento()) return
    el.animate(
      [
        { scale: '1' },
        { scale: '0.955', offset: 0.18 },
        { scale: '1.03', offset: 0.45 },
        { scale: '0.99', offset: 0.7 },
        { scale: '1.005', offset: 0.86 },
        { scale: '1' },
      ],
      { duration: 700, easing: 'ease-out' },
    )
  }, [gatilho])

  return ref
}
