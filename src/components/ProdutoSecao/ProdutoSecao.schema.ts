import { z } from 'zod'

/** Fonte única de verdade dos dados que ProdutoSecao recebe. */
export const produtoSecaoDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string().optional(),
  /** passos: lista numerada em ordem; grade: cartões lado a lado. */
  formato: z.enum(['passos', 'grade']),
  itens: z.array(z.object({ titulo: z.string(), descricao: z.string() })),
})
