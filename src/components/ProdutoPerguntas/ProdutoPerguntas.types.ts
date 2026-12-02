import type { z } from 'zod'
import type { produtoPerguntasDataSchema } from './ProdutoPerguntas.schema'

export type ProdutoPerguntasProps = z.input<typeof produtoPerguntasDataSchema>
