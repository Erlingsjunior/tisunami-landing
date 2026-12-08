import { z } from 'zod'

/** Contrato dos dados da área do time da Maia (/maia). */
export const maiaTemplateDataSchema = z.object({
  /** Título e descrição da aba e da prévia do link. */
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  /** Volta para a página do produto. */
  marca: z.object({ nome: z.string(), href: z.string(), rotulo: z.string() }),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Agente do motor e tema da janela. */
  bot: z.string(),
  tema: z.enum(['claro', 'vidro', 'fluent']),
  chat: z.object({
    titulo: z.string(),
    abrindo: z.string(),
    dormindo: z.object({ titulo: z.string(), texto: z.string() }),
  }),
  aviso: z.string(),
})
