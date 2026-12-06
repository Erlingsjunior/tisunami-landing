import { z } from 'zod'

/**
 * Fonte única de verdade dos dados que PainelDeConfianca recebe: frases
 * curtas que tranquilizam quem vai preencher ou testar, e o que acontece
 * depois, em passos.
 */
export const painelDeConfiancaDataSchema = z.object({
  frases: z.array(z.string()).min(1),
  passosTitulo: z.string().optional(),
  passos: z.array(z.string()).optional(),
})
