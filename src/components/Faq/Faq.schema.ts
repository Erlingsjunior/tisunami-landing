import { z } from 'zod'

/** Fonte única de verdade dos dados que Faq recebe. */
export const faqDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Pergunta e resposta, direto ao ponto: a resposta começa pelo que foi perguntado. */
  itens: z
    .array(z.object({ pergunta: z.string(), resposta: z.string() }))
    .min(1),
})
