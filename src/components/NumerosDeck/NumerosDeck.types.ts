import type { z } from 'zod'
import type { numerosDeckDataSchema } from './NumerosDeck.schema'

export type NumerosDeckProps = z.input<typeof numerosDeckDataSchema>
