import { z } from 'zod'
import { cartaoDeVisitaDataSchema } from '@/components/CartaoDeVisita/CartaoDeVisita.schema'

const linkSchema = z.object({ rotulo: z.string(), href: z.string() })

/** Contrato dos dados que a tela Cartao recebe da rota. */
export const cartaoTemplateDataSchema = z.object({
  /** Título e descrição da aba e da prévia do link. */
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  /** Título da página para leitores de tela. */
  titulo: z.string(),
  marca: z.object({
    sigla: z.string(),
    nome: z.string(),
    href: z.string(),
    rotulo: z.string(),
  }),
  atalho: linkSchema,
  cartao: cartaoDeVisitaDataSchema,
})
