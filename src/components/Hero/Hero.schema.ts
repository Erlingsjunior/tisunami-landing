import { z } from 'zod'

/** Fonte única de verdade dos dados que Hero recebe. */
export const heroDataSchema = z.object({
  selo: z.string(),
  /** Uma linha do título por item; a quebra é decisão de design, não do navegador. */
  titulo: z
    .array(
      z.object({
        texto: z.string(),
        /** A linha que estica de largura e leva a cor da marca. */
        destaque: z.boolean().default(false),
      }),
    )
    .min(1),
  apoio: z.string(),
  acao: z.object({ rotulo: z.string(), href: z.string() }),
  /** Frase que aparece no meio da rolagem, com a onda já de pé. */
  manifesto: z
    .array(
      z.object({ texto: z.string(), destaque: z.boolean().default(false) }),
    )
    .min(1),
  dicaRolagem: z.string(),
})
