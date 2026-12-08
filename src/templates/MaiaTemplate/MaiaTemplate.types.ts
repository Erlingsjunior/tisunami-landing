import type { z } from 'zod'
import type { maiaTemplateDataSchema } from './MaiaTemplate.schema'

export type MaiaTemplateProps = z.input<typeof maiaTemplateDataSchema>
