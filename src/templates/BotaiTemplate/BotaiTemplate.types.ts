import type { z } from 'zod'
import type { botaiTemplateDataSchema } from './BotaiTemplate.schema'

export type BotaiTemplateProps = z.input<typeof botaiTemplateDataSchema>
