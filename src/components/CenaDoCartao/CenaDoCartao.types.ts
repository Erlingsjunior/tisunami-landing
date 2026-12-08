import type { ReactNode } from 'react'
import type { z } from 'zod'
import type { Oceano } from '@/lib/oceano/criarOceano'
import type { cenaDoCartaoDataSchema } from './CenaDoCartao.schema'

export type CenaDoCartaoProps = z.input<typeof cenaDoCartaoDataSchema> & {
  /** Botão extra no alto da página (ex.: "Gerar outro cartão"). */
  acao?: { rotulo: string; aoClicar: () => void }
  /** Entrega o controle do mar a quem quiser mexer nele (ex.: pulsar na virada). */
  aoCriarMar?: (oceano: Oceano) => void
  /** Tela cheia: a página do tamanho da janela, o conteúdo em toda a parte de baixo. */
  cheia?: boolean
  children: ReactNode
}
