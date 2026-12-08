import { z } from 'zod'
import { areaDoTimeDataSchema } from '@/components/AreaDoTime/AreaDoTime.schema'
import { cenaDoCartaoDataSchema } from '@/components/CenaDoCartao/CenaDoCartao.schema'

const janelaSchema = z.object({
  bot: z.string(),
  tema: z.string(),
  titulo: z.string(),
})

/** Contrato dos dados que a tela /login recebe da rota. */
export const loginTemplateDataSchema = cenaDoCartaoDataSchema.extend({
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  /** Botão do alto, para quem está dentro. */
  sair: z.string(),
  /** Origem que segue na mensagem "Falar com a T.I.Sunami". */
  origemDoContato: z.string(),
  chats: z.object({ maia: janelaSchema, marina: janelaSchema }),
  area: areaDoTimeDataSchema,
})
