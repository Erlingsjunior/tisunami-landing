import { z } from 'zod'

/** Fonte única de verdade dos dados que CartaoNumero recebe. */
export const cartaoNumeroDataSchema = z.object({
  id: z.string(),
  valor: z.number().int().nonnegative(),
  /** Vai colado no número: "+", "%", "x". */
  marcador: z.string().default(''),
  /** O que o número conta: "anos", "componentes". */
  unidade: z.string(),
  rotulo: z.string(),
  contexto: z.string(),
  /** De onde o número veio: setor ou frente de trabalho. */
  origem: z.string(),
})
