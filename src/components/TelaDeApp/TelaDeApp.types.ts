import type { z } from 'zod'
import type { telaDeAppDataSchema } from './TelaDeApp.schema'

export type TelaDeAppProps = z.input<typeof telaDeAppDataSchema> & {
  /** Segundos até a janelinha começar a agir (depois de entrar na tela). */
  atraso: number
}
