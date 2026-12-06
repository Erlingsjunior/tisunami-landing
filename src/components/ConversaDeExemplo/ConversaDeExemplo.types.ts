import type { z } from 'zod'
import type { conversaDeExemploDataSchema } from './ConversaDeExemplo.schema'

export type ConversaDeExemploProps = z.input<typeof conversaDeExemploDataSchema>
