import type { z } from 'zod'
import type { faqDataSchema } from './Faq.schema'

export type FaqProps = z.input<typeof faqDataSchema> & {
  // callbacks entram aqui: Zod cuida dos dados, TS cuida das funções
}
