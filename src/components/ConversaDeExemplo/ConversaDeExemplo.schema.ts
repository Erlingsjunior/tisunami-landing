import { z } from 'zod'
import { telaDeAppDataSchema } from '@/components/TelaDeApp/TelaDeApp.schema'

/** Fonte única de verdade dos dados que ConversaDeExemplo recebe. */
export const conversaDeExemploDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** De onde veio a resposta (página oficial conferida). */
  fonte: z.object({ rotulo: z.string(), href: z.string().url() }),
  chat: z.object({
    titulo: z.string(),
    status: z.string(),
    rotuloPedido: z.string(),
    rotuloCuidado: z.string(),
    /** Nome da conversa para leitores de tela. */
    descricao: z.string(),
  }),
  /** O app onde o Copilot faz o pedido da conversa (a seta leva até ele). */
  app: telaDeAppDataSchema.omit({ pedido: true }).optional(),
  falas: z
    .array(
      z.object({
        de: z.enum(['pessoa', 'especialista']),
        texto: z.string(),
        passos: z.array(z.string()).optional(),
        pedido: z.string().optional(),
        cuidado: z.string().optional(),
        /** Botão de resposta rápida dentro da fala. */
        botao: z.string().optional(),
      }),
    )
    .min(2)
    .max(6),
})
