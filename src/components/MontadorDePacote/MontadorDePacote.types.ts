import type { z } from 'zod'
import type { montadorDePacoteDataSchema } from './MontadorDePacote.schema'

export type MontadorDePacoteProps = z.input<typeof montadorDePacoteDataSchema>
