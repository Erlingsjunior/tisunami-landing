import { z } from 'zod'

const acaoSchema = z.object({ rotulo: z.string(), href: z.string() })

/** Fonte única de verdade dos dados que MontadorDePacote recebe. */
export const montadorDePacoteDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** O tipo de negócio decide se a chave "Estou no Boraí" aparece. */
  tipos: z.object({
    rotulo: z.string(),
    opcoes: z
      .array(
        z.object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          nome: z.string(),
          /** Recebe viajantes (hospedagem, bar, restaurante, passeio, loja)? */
          borai: z.boolean(),
        }),
      )
      .min(2),
  }),
  /** A base vem sempre; não desliga. */
  base: z.object({
    nome: z.string(),
    /** Em reais, por mês. */
    preco: z.number().nonnegative(),
    fixa: z.string(),
    itens: z.array(z.string()).min(1),
  }),
  pecas: z.object({
    rotulo: z.string(),
    itens: z
      .array(
        z.object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          nome: z.string(),
          descricao: z.string(),
          /** Em reais, por mês. */
          preco: z.number().nonnegative(),
        }),
      )
      .min(1),
  }),
  chave: z.object({
    rotulo: z.string(),
    apoio: z.string(),
    /** Aparece quando a chave está ligada. */
    ligada: z.string(),
    /** 0.25 = 25% de desconto na soma. */
    desconto: z.number().min(0).max(1),
  }),
  total: z.object({
    rotulo: z.string(),
    periodo: z.string(),
    /** Título da lista do que está no pacote. */
    dentro: z.string(),
    soma: z.string(),
    desconto: z.string(),
  }),
  acao: acaoSchema,
})
