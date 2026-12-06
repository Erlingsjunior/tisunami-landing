import type { z } from 'zod'
import type { produtoAberturaDataSchema } from './ProdutoAbertura.schema'

export type ProdutoAberturaProps = z.input<typeof produtoAberturaDataSchema>
