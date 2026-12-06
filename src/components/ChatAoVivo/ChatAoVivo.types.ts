import type { z } from 'zod'
import type { SituacaoDoChat } from '@/hooks/useChatAoVivo'
import type { chatAoVivoDataSchema } from './ChatAoVivo.schema'

export type ChatAoVivoData = z.input<typeof chatAoVivoDataSchema>

export type ChatAoVivoProps = ChatAoVivoData & {
  /** Endereço da janela de chat do motor (o hook monta). */
  endereco: string
  /** Se o motor respondeu: só com "pronto" a janela aparece. */
  situacao: SituacaoDoChat
}
