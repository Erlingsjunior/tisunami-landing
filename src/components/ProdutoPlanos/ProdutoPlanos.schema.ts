import { z } from 'zod'
import { falarComPessoaDataSchema } from '@/components/FalarComPessoa/FalarComPessoa.schema'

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
      /** O grande destaque do plano, num selo acima da lista. */
      realce: z.string().optional(),
      itens: z.array(z.string()),
      /** Linha pequena embaixo da lista (ex.: o que é orçado à parte). */
      rodape: z.string().optional(),
      acao: z.object({ rotulo: z.string(), href: z.string() }),
    }),
  ),
  /** Faixa de convite acima dos planos (ex.: Airbnb grátis). */
  faixa: z.object({ titulo: z.string(), texto: z.string() }).optional(),
  nota: z.string(),
  /** Para quem prefere conversar com uma pessoa antes de escolher. */
  pessoa: falarComPessoaDataSchema.optional(),
})
