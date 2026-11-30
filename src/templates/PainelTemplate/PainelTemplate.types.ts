import type { z } from 'zod'
import type { painelTemplateDataSchema } from './PainelTemplate.schema'

export type PainelTemplateProps = z.input<typeof painelTemplateDataSchema>
