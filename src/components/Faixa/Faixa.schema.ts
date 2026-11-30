import { z } from 'zod'

/** Fonte única de verdade dos dados que Faixa recebe. */
export const faixaDataSchema = z.object({
  /** Descrição lida por leitores de tela no lugar das repetições. */
  rotulo: z.string(),
  itens: z.array(z.string()).min(2),
})
