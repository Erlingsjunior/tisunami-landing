import { z } from 'zod'

/** Fonte única de verdade dos dados que TelaDeApp recebe. */
export const telaDeAppDataSchema = z.object({
  /** Nome do aplicativo no topo da janelinha (Excel, Teams...). */
  app: z.string(),
  /** O pedido colado no Copilot, que aparece sendo "digitado". */
  pedido: z.string(),
  /** Rótulo do resultado (ex.: "Resumo da reunião"). */
  titulo: z.string(),
  /** O resultado aparecendo: com valor vira barra; sem valor, linha marcada. */
  itens: z
    .array(
      z.object({
        nome: z.string(),
        valor: z.number().min(0).max(100).optional(),
      }),
    )
    .min(3),
})
