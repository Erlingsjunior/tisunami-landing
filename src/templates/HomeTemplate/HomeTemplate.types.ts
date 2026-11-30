import type { z } from 'zod'
import type { homeTemplateDataSchema } from './HomeTemplate.schema'

export type HomeTemplateProps = z.input<typeof homeTemplateDataSchema>
