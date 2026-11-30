import type { ClipboardEvent, FormEvent, KeyboardEvent } from 'react'
import type { z } from 'zod'
import type { geradorDeCartaoDataSchema } from './GeradorDeCartao.schema'

export type GeradorDeCartaoProps = z.input<typeof geradorDeCartaoDataSchema> & {
  /** Abrindo a página, ou já esperando o código. */
  fase: 'carregando' | 'codigo'
  /** O que já foi digitado, uma letra por caixa. */
  letras: string[]
  codigoErrado: boolean
  ocupado: boolean
  /** Existe um cartão salvo para onde voltar? */
  temCartao: boolean
  registrarCaixa: (posicao: number) => (caixa: HTMLInputElement | null) => void
  aoDigitar: (posicao: number) => (evento: FormEvent<HTMLInputElement>) => void
  aoTeclar: (
    posicao: number,
  ) => (evento: KeyboardEvent<HTMLInputElement>) => void
  aoColar: (evento: ClipboardEvent<HTMLInputElement>) => void
  aoVoltar: () => void
}
