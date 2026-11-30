import type { z } from 'zod'
import type { heroDataSchema } from './Hero.schema'

export type HeroProps = z.input<typeof heroDataSchema>
