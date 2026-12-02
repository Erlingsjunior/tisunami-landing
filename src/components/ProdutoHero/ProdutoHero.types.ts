import type { z } from 'zod'
import type { produtoHeroDataSchema } from './ProdutoHero.schema'

export type ProdutoHeroProps = z.input<typeof produtoHeroDataSchema>
