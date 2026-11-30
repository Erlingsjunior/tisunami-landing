import { z } from 'zod'
import { cenaDoCartaoDataSchema } from '@/components/CenaDoCartao/CenaDoCartao.schema'
import { geradorDeCartaoDataSchema } from '@/components/GeradorDeCartao/GeradorDeCartao.schema'

/** Contrato dos dados que a tela do gerador de cartão recebe da rota. */
export const cartaoGeradorTemplateDataSchema = cenaDoCartaoDataSchema.extend({
  /** Título e descrição da aba. */
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  /** Botão do alto, que aparece quando já existe um cartão na tela. */
  gerarOutro: z.string(),
  gerador: geradorDeCartaoDataSchema,
})
