import type { FormEvent, ReactNode } from 'react'
import type { z } from 'zod'
import type { SituacaoDoChat } from '@/hooks/useChatAoVivo'
import type { areaDoTimeDataSchema } from './AreaDoTime.schema'

export type FaseDaArea = 'carregando' | 'login' | 'dentro'
export type VisualDaConversa = 'vidro' | 'fluentEscuro' | 'fluentClaro'
export type OpcaoDaArea = 'maia' | 'marina' | 'suite' | 'dave' | 'cartao'
export type LadoDasConversas = 'esquerda' | 'direita'

export type ConversaNaLista = {
  sessao: string
  titulo: string
  /** Quando mexeu por último, já escrito para gente ler ("hoje, 14:32"). */
  quando: string
}

export type AreaDoTimeProps = z.input<typeof areaDoTimeDataSchema> & {
  fase: FaseDaArea
  /** Primeiro nome de quem entrou. */
  nome: string
  escolhida: OpcaoDaArea
  aoEscolher: (opcao: OpcaoDaArea) => void
  /** Abre a janela "Falar com a T.I.Sunami". */
  aoFalarComPessoa: () => void
  /** Endereço do cartão de visitas de quem entrou. */
  cartao: string
  /** Janela de chat aberta (Maia ou Marina): endereço e se o motor respondeu. */
  chat: {
    endereco: string
    titulo: string
    situacao: SituacaoDoChat
    /** o jeito da coluna de conversas: vidro (Marina) ou o da Microsoft (Maia), claro ou escuro como o chat */
    visual: VisualDaConversa
  } | null
  /** Conversas antigas com o agente aberto, para continuar ou começar outra. */
  conversas: {
    lista: ConversaNaLista[]
    atual: string
    lado: LadoDasConversas
    aberta: boolean
    aoEscolher: (sessao: string) => void
    aoNova: () => void
    aoTrocarLado: () => void
    aoAlternar: () => void
  }
  campos: Partial<Record<string, string>>
  naoConfere: boolean
  falhou: boolean
  ocupado: boolean
  aoEntrar: (evento: FormEvent<HTMLFormElement>) => void
  /** O criador do Dave e a suíte, montados pelo template. */
  dave: ReactNode
  suite: ReactNode
  /** O cartão de visitas de quem entrou, já desenhado (sem a página do site em volta). */
  cartaoDeVisita: ReactNode
}
