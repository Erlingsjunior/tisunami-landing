import type { ReactNode } from 'react'
import type { z } from 'zod'
import type { painelDeConfiancaDataSchema } from './PainelDeConfianca.schema'

export type PainelDeConfiancaProps = z.input<
  typeof painelDeConfiancaDataSchema
> & {
  /** Algo vivo no alto do painel (ex.: a prévia do assistente). */
  children?: ReactNode
}
