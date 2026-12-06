import type { ReactNode } from 'react'
import type { z } from 'zod'
import type { produtoSecaoDataSchema } from './ProdutoSecao.schema'

export type ProdutoSecaoProps = z.input<typeof produtoSecaoDataSchema> & {
  /** Um palco vivo entre o título e os cartões (ex.: FluxoAoVivo). */
  children?: ReactNode
}
