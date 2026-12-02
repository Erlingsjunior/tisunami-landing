import { z } from 'zod'

/** Fonte única de verdade dos dados que ChatFlutuante recebe. */
export const chatFlutuanteDataSchema = z.object({
  /** Negócio que responde no motor do BotAí (clients/<id>.json). */
  clientId: z.string(),
  nome: z.string(),
  status: z.string(),
  saudacao: z.string(),
  abrir: z.string(),
  fechar: z.string(),
  dica: z.string(),
  enviar: z.string(),
  /** Frases que se revezam enquanto a resposta não chega. */
  digitando: z.array(z.string()).min(1),
  humano: z.string(),
  foraDoAr: z.string(),
  assinatura: z.object({ texto: z.string(), href: z.string() }),
})
