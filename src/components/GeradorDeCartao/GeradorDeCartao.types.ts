import type { FormEvent } from 'react'
import type { z } from 'zod'
import type { CartaoDaEquipeCampo } from '@/services/cartaoDaEquipe.schema'
import type { geradorDeCartaoDataSchema } from './GeradorDeCartao.schema'

/** Em que passo o gerador está. O cartão pronto é mostrado pela tela, não aqui. */
export type FaseDoGerador = 'carregando' | 'inativo' | 'portao' | 'formulario'

export type GeradorDeCartaoProps = z.input<typeof geradorDeCartaoDataSchema> & {
  fase: FaseDoGerador
  /** Valores que já vêm preenchidos (quando a pessoa está refazendo o cartão). */
  inicial: Partial<Record<CartaoDaEquipeCampo, string>>
  erros: Partial<Record<CartaoDaEquipeCampo, string>>
  codigoErrado: boolean
  falhou: boolean
  ocupado: boolean
  /** Existe um cartão salvo para onde voltar? */
  temCartao: boolean
  aoEntrar: (evento: FormEvent<HTMLFormElement>) => void
  aoGerar: (evento: FormEvent<HTMLFormElement>) => void
  aoMudar: (evento: FormEvent<HTMLFormElement>) => void
  aoVoltar: () => void
}
