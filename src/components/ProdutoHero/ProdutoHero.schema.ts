import { z } from 'zod'

/** Fonte única de verdade dos dados que ProdutoHero recebe. */
export const produtoHeroDataSchema = z.object({
  selo: z.string(),
  titulo: z.array(
    z.object({ texto: z.string(), destaque: z.boolean().default(false) }),
  ),
  apoio: z.string(),
  acoes: z.array(
    z.object({
      rotulo: z.string(),
      href: z.string(),
      primaria: z.boolean().default(false),
    }),
  ),
  /** Selo da casa-mãe: "um produto T.I.Sunami". */
  assinatura: z.object({ texto: z.string(), href: z.string() }),
})
