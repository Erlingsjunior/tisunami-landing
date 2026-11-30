import type { z } from 'zod'
import type { servicosDataSchema } from './Servicos.schema'

export type ServicosProps = z.input<typeof servicosDataSchema>
