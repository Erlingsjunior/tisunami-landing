import type { z } from 'zod'
import type { cabecalhoDataSchema } from './Cabecalho.schema'

export type CabecalhoProps = z.input<typeof cabecalhoDataSchema> & {
  /** Quando existe, o selo vira botão e abre a explicação. */
  aoAbrirSelo?: () => void
}
