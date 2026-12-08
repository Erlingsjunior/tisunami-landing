import type { FormEvent, ReactNode } from 'react'
import type { z } from 'zod'
import type { SituacaoDoChat } from '@/hooks/useChatAoVivo'
import type { areaDoTimeDataSchema } from './AreaDoTime.schema'

export type FaseDaArea = 'carregando' | 'login' | 'dentro'
export type OpcaoDaArea = 'maia' | 'marina' | 'dave' | 'pessoa'

export type AreaDoTimeProps = z.input<typeof areaDoTimeDataSchema> & {
  fase: FaseDaArea
  /** Primeiro nome de quem entrou. */
  nome: string
  escolhida: OpcaoDaArea
  aoEscolher: (opcao: OpcaoDaArea) => void
  /** Janela de chat aberta (Maia ou Marina): endereço e se o motor respondeu. */
  chat: { endereco: string; titulo: string; situacao: SituacaoDoChat } | null
  campos: Partial<Record<string, string>>
  naoConfere: boolean
  falhou: boolean
  ocupado: boolean
  aoEntrar: (evento: FormEvent<HTMLFormElement>) => void
  /** O criador do Dave, montado pelo template. */
  dave: ReactNode
}
