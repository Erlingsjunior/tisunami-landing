import type { FormEvent } from 'react'
import type { z } from 'zod'
import type { painelDataSchema } from './Painel.schema'

export type FaseDoPainel = 'carregando' | 'primeiro' | 'login' | 'dentro'

export type PessoaNoPainel = {
  codigo: string
  nome: string
  /** Função e time, como saem no cartão. */
  cargo: string
  /** Telefone já formatado, ou null. */
  telefone: string | null
  /** Endereço do cartão dela. */
  href: string
  /** Está esperando o segundo clique para sair do time? */
  confirmando: boolean
}

export type PainelProps = z.input<typeof painelDataSchema> & {
  fase: FaseDoPainel
  nome: string
  equipe: PessoaNoPainel[]
  /** Código da pessoa que acabou de ser cadastrada. */
  codigoNovo: string | null
  campos: Partial<Record<string, string>>
  senhaErrada: boolean
  falhou: boolean
  ocupado: boolean
  aoPrimeiroAcesso: (evento: FormEvent<HTMLFormElement>) => void
  aoEntrar: (evento: FormEvent<HTMLFormElement>) => void
  aoCadastrar: (evento: FormEvent<HTMLFormElement>) => void
  aoRemover: (codigo: string) => () => void
}
