import type { z } from 'zod'
import type { cartaoGeradorTemplateDataSchema } from './CartaoGeradorTemplate.schema'

export type CartaoGeradorTemplateProps = z.input<
  typeof cartaoGeradorTemplateDataSchema
>
