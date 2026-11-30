import { z } from 'zod'

const linhaSchema = z.object({
  texto: z.string(),
  /** A linha que leva a cor da marca. */
  destaque: z.boolean().default(false),
})

/** Fonte única de verdade dos dados que IaFirst recebe. */
export const iaFirstDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.array(linhaSchema).min(1),
  descricao: z.string(),
  /** As estações da esteira: da IA até a produção, na ordem em que o código anda. */
  etapas: z
    .array(
      z.object({
        id: z.string(),
        /** Quem age nesta estação: IA, especialista, produção. */
        papel: z.string(),
        titulo: z.string(),
        descricao: z.string(),
        itens: z.array(z.string()).default([]),
        /** A estação de chegada. */
        destaque: z.boolean().default(false),
      }),
    )
    .min(2),
  /** Frase de fechamento: as duas metades se encontram no meio da tela. */
  fecho: z.array(linhaSchema).length(2),
})
