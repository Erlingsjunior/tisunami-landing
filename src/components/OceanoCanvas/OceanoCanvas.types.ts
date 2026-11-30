import type { z } from 'zod'
import type { Oceano } from '@/lib/oceano/criarOceano'
import type { oceanoCanvasDataSchema } from './OceanoCanvas.schema'

export type OceanoCanvasProps = z.input<typeof oceanoCanvasDataSchema> & {
  /** Entrega o controle do mar a quem quiser guiá-lo quadro a quadro (ex.: scroll). */
  aoCriar?: (oceano: Oceano) => void
}
