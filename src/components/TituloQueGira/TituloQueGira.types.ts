import type { z } from 'zod'
import type { tituloQueGiraDataSchema } from './TituloQueGira.schema'

export type TituloQueGiraProps = z.input<typeof tituloQueGiraDataSchema> & {
  /** h1 no topo da aba; h2 nas outras seções. */
  nivel?: 'h1' | 'h2'
  /** Estilo do título (tamanho da letra vem de quem usa). */
  className?: string
  /** Avisa quem usa qual palavra está na vaga (ex.: trocar a conversa). */
  aoTrocar?: (indice: number) => void
  /** Quanto tempo cada palavra fica na vaga (ms). Padrão 2200. */
  intervaloMs?: number
}
