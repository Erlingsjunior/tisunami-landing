import { z } from 'zod'

/** Fonte única de verdade dos dados que CenaDoCartao recebe. */
export const cenaDoCartaoDataSchema = z.object({
  /** Título da página, para leitores de tela. */
  titulo: z.string(),
  marca: z.object({
    sigla: z.string(),
    nome: z.string(),
    href: z.string(),
    rotulo: z.string(),
  }),
  atalho: z.object({ rotulo: z.string(), href: z.string() }),
})
