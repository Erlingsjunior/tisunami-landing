import type { z } from 'zod'
import type { produtoSecaoDataSchema } from './ProdutoSecao.schema'

export type ProdutoSecaoProps = z.input<typeof produtoSecaoDataSchema>
