import { z } from 'zod'
import { botaoDeAguaDataSchema } from '@/components/BotaoDeAgua/BotaoDeAgua.schema'
import { falarComPessoaDataSchema } from '@/components/FalarComPessoa/FalarComPessoa.schema'
import { iconeSchema } from '@/lib/icones'

/** Fonte única de verdade dos dados que ParceiroAcronsoft recebe. */
export const parceiroAcronsoftDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  ofertas: z
    .array(
      z.object({
        icone: iconeSchema,
        titulo: z.string(),
        descricao: z.string(),
      }),
    )
    .min(1),
  acao: botaoDeAguaDataSchema,
  /** Linha pequena ao lado do botão (ex.: horário de atendimento). */
  apoio: z.string().optional(),
  /** Como chegar a uma pessoa da Acronsoft (ela assume o chat). */
  pessoa: falarComPessoaDataSchema.optional(),
  /** Assinatura das duas marcas juntas. */
  assinatura: z.string(),
})
