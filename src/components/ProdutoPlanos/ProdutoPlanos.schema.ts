import { z } from 'zod'

/** Fonte única de verdade dos dados que ProdutoPlanos recebe. */
export const produtoPlanosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  planos: z.array(
    z.object({
      nome: z.string(),
      preco: z.string(),
      periodo: z.string(),
      destaque: z.boolean().default(false),
      itens: z.array(z.string()),
      acao: z.object({ rotulo: z.string(), href: z.string() }),
    }),
  ),
  nota: z.string(),
})
