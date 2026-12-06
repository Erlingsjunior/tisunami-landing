import type { z } from 'zod'
import type { formularioDeContatoDataSchema } from './FormularioDeContato.schema'

export type FormularioDeContatoProps = z.input<
  typeof formularioDeContatoDataSchema
> & {
  /** Vai junto da mensagem, para saber de onde ela veio (ex.: "BotAí"). */
  origem?: string
  /** compacto: dentro de uma janela (modal), com o botão cheio de água. */
  compacto?: boolean
  /** Chamado quando a mensagem sai. */
  aoEnviado?: () => void
}
