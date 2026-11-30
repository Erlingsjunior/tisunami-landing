import type { z } from 'zod'
import type { faixaDataSchema } from './Faixa.schema'

export type FaixaProps = z.input<typeof faixaDataSchema>
