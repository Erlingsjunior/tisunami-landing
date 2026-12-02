import type { z } from 'zod'
import type { criadorDeAssistenteDataSchema } from './CriadorDeAssistente.schema'

export type CriadorDeAssistenteProps = z.input<
  typeof criadorDeAssistenteDataSchema
>
