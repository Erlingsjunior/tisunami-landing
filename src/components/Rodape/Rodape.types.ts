import type { z } from 'zod'
import type { rodapeDataSchema } from './Rodape.schema'

export type RodapeProps = z.input<typeof rodapeDataSchema>
