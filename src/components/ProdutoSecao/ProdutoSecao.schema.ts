import { z } from 'zod'

/** Fonte única de verdade dos dados que ProdutoSecao recebe. */
export const produtoSecaoDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string().optional(),
  /** passos: lista numerada em ordem; grade: cartões lado a lado. */
  formato: z.enum(['passos', 'grade']),
  /** Rótulo do exemplo dentro do cartão aberto ("Na prática"). */
  rotuloExemplo: z.string().optional(),
  /** Observação curta no fim (ex.: o limite da versão de teste). */
  nota: z.string().optional(),
  itens: z.array(
    z.object({
      titulo: z.string(),
      descricao: z.string(),
      /** Explicação maior, mostrada quando o cartão abre (clique). */
      detalhe: z.string().optional(),
      /** Um caso concreto, mostrado junto com o detalhe. */
      exemplo: z.string().optional(),
    }),
  ),
})
