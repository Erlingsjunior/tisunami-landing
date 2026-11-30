import { z } from 'zod'

const linkSchema = z.object({ rotulo: z.string(), href: z.string() })

/** Fonte única de verdade dos dados que Rodape recebe. */
export const rodapeDataSchema = z.object({
  chamada: z.string(),
  rotuloNavegacao: z.string(),
  links: z.array(linkSchema).min(1),
  marca: z.object({
    sigla: z.string(),
    nome: z.string(),
    /** Símbolo da marca (a onda com o T.I): quando existe, entra no lugar da sigla escrita. */
    simbolo: z
      .object({ src: z.string(), largura: z.number(), altura: z.number() })
      .optional(),
  }),
  direitos: z.string(),
  dominio: linkSchema,
  /** Atalho que leva de volta ao começo da página. */
  voltar: linkSchema,
})
