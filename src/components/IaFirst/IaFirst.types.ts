import type { z } from 'zod'
import type { iaFirstDataSchema } from './IaFirst.schema'

export type IaFirstProps = z.input<typeof iaFirstDataSchema>
