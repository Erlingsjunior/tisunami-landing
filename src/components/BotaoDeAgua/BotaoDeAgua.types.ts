import type { z } from 'zod'
import type { botaoDeAguaDataSchema } from './BotaoDeAgua.schema'

export type BotaoDeAguaProps = Omit<
  z.input<typeof botaoDeAguaDataSchema>,
  'href'
> & {
  /** Com href é um link; sem href é um botão (ex.: enviar um formulário). */
  href?: string
  tipo?: 'submit' | 'button'
  desativado?: boolean
  /** Só para o botão (sem href): o que fazer no clique. */
  aoClicar?: () => void
  /** grande: a chamada final da página. */
  tamanho?: 'normal' | 'grande'
}
