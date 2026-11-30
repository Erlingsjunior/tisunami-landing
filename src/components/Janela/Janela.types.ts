import type { z } from 'zod'
import type { janelaDataSchema } from './Janela.schema'

export type JanelaProps = z.input<typeof janelaDataSchema> & {
  aberta: boolean
  aoFechar: () => void
}
