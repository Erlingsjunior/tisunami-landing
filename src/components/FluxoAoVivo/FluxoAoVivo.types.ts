import type { z } from 'zod'
import type { fluxoAoVivoDataSchema } from './FluxoAoVivo.schema'

export type FluxoAoVivoProps = z.input<typeof fluxoAoVivoDataSchema>
