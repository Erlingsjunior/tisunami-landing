import { z } from 'zod'
import { cenaDoCartaoDataSchema } from '@/components/CenaDoCartao/CenaDoCartao.schema'
import { painelDataSchema } from '@/components/Painel/Painel.schema'

/** Contrato dos dados que a tela do painel recebe da rota. */
export const painelTemplateDataSchema = cenaDoCartaoDataSchema.extend({
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  /** Botão do alto, para quem está logado. */
  sair: z.string(),
  painel: painelDataSchema,
})
