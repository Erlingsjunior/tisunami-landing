import type { z } from 'zod'
import type {
  negocioDeExemploSchema,
  suiteDeDemonstracaoDataSchema,
} from './SuiteDeDemonstracao.schema'

export type NegocioDeExemplo = z.infer<typeof negocioDeExemploSchema>
export type ModuloDaSuite = z.infer<
  typeof suiteDeDemonstracaoDataSchema
>['modulos'][number]['id']
export type SuiteDeDemonstracaoData = z.input<
  typeof suiteDeDemonstracaoDataSchema
>
export type TextosDaSuite = SuiteDeDemonstracaoData['textos']

export type SuiteDeDemonstracaoProps = SuiteDeDemonstracaoData
