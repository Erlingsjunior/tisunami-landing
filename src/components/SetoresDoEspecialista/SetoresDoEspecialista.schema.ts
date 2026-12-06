import { z } from 'zod'
import { iconeSchema } from '@/lib/icones'

/** Fonte única de verdade dos dados que SetoresDoEspecialista recebe. */
export const setoresDoEspecialistaDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Rótulo da pergunta de exemplo ("Pergunte assim"). */
  rotuloPergunta: z.string(),
  setores: z
    .array(
      z.object({
        icone: iconeSchema,
        nome: z.string(),
        resumo: z.string(),
        /** Pergunta real, tirada de uma receita conferida da biblioteca. */
        pergunta: z.string(),
        /** Explicação maior, mostrada quando o cartão abre (clique). */
        detalhe: z.string().optional(),
      }),
    )
    .min(1),
})
