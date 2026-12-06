import type { z } from 'zod'
import type { parceiroAcronsoftDataSchema } from './ParceiroAcronsoft.schema'

export type ParceiroAcronsoftProps = z.input<typeof parceiroAcronsoftDataSchema>
