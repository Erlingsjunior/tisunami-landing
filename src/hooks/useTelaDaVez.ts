import { useCallback, useRef, useState } from 'react'
import type { z } from 'zod'
import type { telaDaAberturaSchema } from '@/components/ProdutoAbertura/ProdutoAbertura.schema'

type Tela = z.input<typeof telaDaAberturaSchema>
type TelaParcial = Partial<Tela> & Pick<Tela, 'falas'>

/** Tempo de cada palavra quando a tela troca junto: troca rápida, que chama atenção. */
export const INTERVALO_COM_TELA = 1800

/**
 * Pensa a tela de conversa do topo que acompanha a palavra que gira no
 * título: guarda qual palavra está na vaga, monta a tela dela (o que faltar
 * vem da tela padrão) e conta as trocas, para o desenho saber quando entrar
 * de novo, com as falas surgindo uma a uma. Devolve também todas as cenas: o
 * desenho empilha as conversas no mesmo lugar (só a da vez aparece), e assim
 * o cartão fica sempre do tamanho da mais longa, sem pular.
 */
export function useTelaDaVez(
  padrao: Tela,
  telas: ReadonlyArray<TelaParcial | null> | undefined,
) {
  const [vez, setVez] = useState(0)
  const [trocas, setTrocas] = useState(0)

  const ultima = useRef(0)

  const aoTrocar = useCallback((indice: number) => {
    // O título avisa a palavra já ao montar: só conta troca de verdade.
    if (indice === ultima.current) return
    ultima.current = indice
    setVez(indice)
    setTrocas((n) => n + 1)
  }, [])

  const daVez = telas?.[vez]
  const tela: Tela = daVez ? { ...padrao, ...daVez } : padrao
  const cenas: Tela[] = telas
    ? telas.map((t) => (t ? { ...padrao, ...t } : padrao))
    : [padrao]
  // Duas palavras seguidas sem conversa própria mostram a mesma tela: não
  // há por que entrar de novo.
  const chave = daVez ? `v${vez}` : 'padrao'

  return {
    tela,
    chave,
    cenas,
    vez: telas ? vez : 0,
    trocou: trocas > 0,
    aoTrocar: telas ? aoTrocar : undefined,
    intervaloMs: telas ? INTERVALO_COM_TELA : undefined,
  }
}
