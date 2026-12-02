import type { z } from 'zod'
import type { chatFlutuanteDataSchema } from './ChatFlutuante.schema'

export type ChatFlutuanteProps = z.input<typeof chatFlutuanteDataSchema>
