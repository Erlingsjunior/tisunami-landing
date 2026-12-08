import type { z } from 'zod'
import type { loginTemplateDataSchema } from './LoginTemplate.schema'

export type LoginTemplateProps = z.input<typeof loginTemplateDataSchema>
