import type { z } from 'zod'
import type { cartaoTemplateDataSchema } from './CartaoTemplate.schema'

export type CartaoTemplateProps = z.input<typeof cartaoTemplateDataSchema>
