import type { z } from 'zod'
import type { setoresDoEspecialistaDataSchema } from './SetoresDoEspecialista.schema'

export type SetoresDoEspecialistaProps = z.input<
  typeof setoresDoEspecialistaDataSchema
>
