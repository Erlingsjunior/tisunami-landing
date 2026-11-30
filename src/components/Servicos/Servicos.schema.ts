import { z } from 'zod'

/** Fonte única de verdade dos dados que Servicos recebe. */
export const servicosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Textos dos controles da corrente. */
  rotulos: z.object({
    dica: z.string(),
    anterior: z.string(),
    proximo: z.string(),
  }),
  itens: z
    .array(
      z.object({
        id: z.string(),
        titulo: z.string(),
        /** A promessa em uma frase. */
        chamada: z.string(),
        descricao: z.string(),
        etiquetas: z.array(z.string()).default([]),
      }),
    )
    .min(1),
})
