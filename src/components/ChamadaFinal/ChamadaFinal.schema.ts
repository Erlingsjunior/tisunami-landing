import { z } from 'zod'
import { botaoDeAguaDataSchema } from '@/components/BotaoDeAgua/BotaoDeAgua.schema'

/**
 * Fonte única de verdade dos dados que ChamadaFinal recebe: o fecho de toda
 * aba de produto, o clímax da página.
 */
export const chamadaFinalDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  /** O título: antes + a palavra que gira + depois. */
  titulo: z.object({
    antes: z.string(),
    palavras: z.array(z.string()).min(2),
    depois: z.string().optional(),
  }),
  apoio: z.string(),
  acao: botaoDeAguaDataSchema,
  /** Letreiro pequeno de chips, correndo embaixo. */
  chips: z.array(z.string()).min(3),
  /** Provas curtas, com ✓, embaixo do botão. */
  provas: z.array(z.string()).min(1),
  /** Fotos que se revezam atrás do vidro escuro (ideia doada pela vitrine). */
  fotos: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
})
