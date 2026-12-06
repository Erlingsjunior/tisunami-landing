import { z } from 'zod'
import { telaDeAppDataSchema } from '@/components/TelaDeApp/TelaDeApp.schema'

const conversa = z.object({ autor: z.string(), texto: z.string() })

/** Cada etapa do fluxo é uma telinha que age sozinha quando chega a vez. */
const telaSchema = z.discriminatedUnion('tipo', [
  conversa.extend({ tipo: z.literal('pergunta') }),
  z.object({
    tipo: z.literal('resposta'),
    autor: z.string(),
    passos: z.array(z.string()).min(2),
    rotuloPedido: z.string(),
    pedido: z.string(),
  }),
  telaDeAppDataSchema.extend({ tipo: z.literal('app') }),
  conversa.extend({ tipo: z.literal('pessoa'), status: z.string() }),
])

/** Fonte única de verdade dos dados que FluxoAoVivo recebe. */
export const fluxoAoVivoDataSchema = z.object({
  /** Frase que descreve o fluxo todo, para quem usa leitor de tela. */
  descricao: z.string(),
  etapas: z.array(z.object({ rotulo: z.string(), tela: telaSchema })).min(2),
})
