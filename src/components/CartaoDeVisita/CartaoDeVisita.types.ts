import type { z } from 'zod'
import type {
  cartaoDeVisitaDataSchema,
  contatoDoCartaoSchema,
  vcardSchema,
} from './CartaoDeVisita.schema'

export type CartaoDeVisitaProps = z.input<typeof cartaoDeVisitaDataSchema> & {
  /** Avisa quem usa o cartão a cada virada (a tela usa para pulsar o mar). */
  aoVirar?: () => void
}

export type TipoDeContato = z.infer<typeof contatoDoCartaoSchema>['tipo']

export type DadosDoVcard = z.infer<typeof vcardSchema>
