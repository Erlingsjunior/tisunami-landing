import type { z } from 'zod'
import type { contatoDataSchema } from './Contato.schema'

export type ContatoProps = z.input<typeof contatoDataSchema>
