import { z } from 'zod'

/** Fonte única de verdade dos dados que ProdutoPerguntas recebe. */
export const produtoPerguntasDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  itens: z.array(z.object({ pergunta: z.string(), resposta: z.string() })),
})
