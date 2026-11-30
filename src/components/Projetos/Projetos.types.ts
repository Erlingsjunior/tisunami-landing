import type { z } from 'zod'
import type { projetosDataSchema } from './Projetos.schema'

export type ProjetosProps = z.input<typeof projetosDataSchema>
