import { z } from 'zod'

/** Fonte única de verdade dos dados que ChatAoVivo recebe. */
export const chatAoVivoDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Pontos curtos ao lado do chat (o que esperar do teste). */
  pontos: z.array(z.string()).min(1),
  chat: z.object({
    /** Agente do motor do BotAí (src/agentes/<id> ou clients/<id>.json no motor). */
    bot: z.string().regex(/^[a-z0-9-]+$/),
    tema: z.enum(['claro', 'escuro', 'vidro', 'fluent']).default('vidro'),
    /** Nome da janela para leitores de tela. */
    titulo: z.string(),
    /** Enquanto confere se o motor responde. */
    abrindo: z.string(),
    /** Motor fora do ar ou com erro: frase gentil no lugar do erro cru. */
    dormindo: z.object({ titulo: z.string(), texto: z.string() }),
  }),
  aviso: z.string(),
  acao: z.object({
    rotulo: z.string(),
    href: z.string(),
    externo: z.boolean().default(true),
  }),
})
