import type { z } from 'zod'
import type { chamadaDoBoraiDataSchema } from './ChamadaDoBorai.schema'

export type ChamadaDoBoraiProps = z.input<typeof chamadaDoBoraiDataSchema>
