import type { z } from 'zod'
import type { chamadaFinalDataSchema } from './ChamadaFinal.schema'

export type ChamadaFinalProps = z.input<typeof chamadaFinalDataSchema>
