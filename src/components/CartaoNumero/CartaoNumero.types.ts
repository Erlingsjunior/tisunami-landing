import type { z } from 'zod'
import type { cartaoNumeroDataSchema } from './CartaoNumero.schema'

export type CartaoNumeroProps = z.input<typeof cartaoNumeroDataSchema> & {
  /** "2 / 5", para o visitante saber onde está no deck. */
  posicao: string
}
