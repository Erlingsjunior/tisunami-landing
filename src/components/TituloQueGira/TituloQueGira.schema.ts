import { z } from 'zod'

/** Fonte única de verdade dos dados que TituloQueGira recebe. */
export const tituloQueGiraDataSchema = z.object({
  /** Texto fixo antes da vaga (nunca se mexe). */
  antes: z.string(),
  /** As palavras que se revezam na vaga; cor opcional (tom da marca do app). */
  palavras: z
    .array(z.object({ texto: z.string(), cor: z.string().optional() }))
    .min(2),
  /** Texto fixo depois da vaga. */
  depois: z.string().optional(),
})
