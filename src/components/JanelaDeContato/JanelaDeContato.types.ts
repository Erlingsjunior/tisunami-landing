import type { z } from 'zod'
import type { janelaDeContatoDataSchema } from './JanelaDeContato.schema'

export type JanelaDeContatoProps = z.input<typeof janelaDeContatoDataSchema> & {
  aberta: boolean
  aoFechar: () => void
  /** De onde veio o pedido; também escolhe a outra opção (ex.: "Especialista M365"). */
  origem: string
}
