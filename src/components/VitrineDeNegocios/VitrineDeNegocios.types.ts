import type { z } from 'zod'
import type { vitrineDeNegociosDataSchema } from './VitrineDeNegocios.schema'

export type VitrineDeNegociosProps = z.input<typeof vitrineDeNegociosDataSchema>
export type VitrineDeNegociosDados = z.output<
  typeof vitrineDeNegociosDataSchema
>
export type CenaDeNegocio = VitrineDeNegociosDados['cenas'][number]
