import type { z } from 'zod'
import type { produtoPlanosDataSchema } from './ProdutoPlanos.schema'

export type ProdutoPlanosProps = z.input<typeof produtoPlanosDataSchema>
