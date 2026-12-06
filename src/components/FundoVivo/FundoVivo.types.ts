import type { z } from 'zod'
import type { fundoVivoDataSchema } from './FundoVivo.schema'

export type FundoVivoProps = z.input<typeof fundoVivoDataSchema> & {
  // callbacks entram aqui: Zod cuida dos dados, TS cuida das funções
}
