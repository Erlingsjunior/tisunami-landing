import { z } from 'zod'

/** Fonte única de verdade dos dados que BotaoDeAgua recebe. */
export const botaoDeAguaDataSchema = z.object({
  rotulo: z.string(),
  href: z.string(),
  /** cheio: ação principal, cor sólida. vidro: secundário, vidro escuro com água só no pé. */
  variante: z.enum(['cheio', 'vidro']).default('cheio'),
  /** Abre em outra aba (site de fora). */
  externo: z.boolean().default(false),
})
