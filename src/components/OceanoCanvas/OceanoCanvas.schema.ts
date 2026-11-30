import { z } from 'zod'

/** Fonte única de verdade dos dados que OceanoCanvas recebe. */
export const oceanoCanvasDataSchema = z.object({
  /** 0 = mar calmo; 1 = a onda gigante sobre a câmera. */
  progresso: z.number().min(0).max(1).default(0),
})
