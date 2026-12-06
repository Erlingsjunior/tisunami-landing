import { z } from 'zod'

/** Fonte única de verdade dos dados que AbasDeAgua recebe. */
export const abasDeAguaDataSchema = z.object({
  /** Nome do grupo de abas para leitores de tela. */
  rotulo: z.string(),
  abas: z
    .array(
      z.object({
        /** Vira o id da aba (aba-<id>) e do painel que ela controla (painel-<id>). */
        id: z.string().regex(/^[a-z0-9-]+$/),
        titulo: z.string(),
        /** Linha curta embaixo do título. */
        apoio: z.string().optional(),
      }),
    )
    .min(2),
})
