import { z } from 'zod'
import { cartaoNumeroDataSchema } from '@/components/CartaoNumero/CartaoNumero.schema'

/** Fonte única de verdade dos dados que NumerosDeck recebe. */
export const numerosDeckDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  itens: z.array(cartaoNumeroDataSchema).min(2),
  /** Tempo de cada cartão na frente, em milissegundos. */
  intervaloMs: z.number().int().min(2000).default(4200),
  rotulos: z.object({
    deck: z.string(),
    anterior: z.string(),
    proximo: z.string(),
    pausar: z.string(),
    retomar: z.string(),
    /** Prefixo do botão de cada cartão: "Ir para o cartão". */
    irPara: z.string(),
  }),
})
