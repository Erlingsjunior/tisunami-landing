import { z } from 'zod'

/** Fonte única de verdade dos dados que Janela recebe. */
export const janelaDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  paragrafos: z.array(z.string()).min(1),
  /** Atalho opcional para o trecho da página que aprofunda o assunto. */
  acao: z.object({ rotulo: z.string(), href: z.string() }).optional(),
  fechar: z.string(),
})
