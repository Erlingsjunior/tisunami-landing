import type { KeyboardEvent } from 'react'
import type { z } from 'zod'
import type { abasDeAguaDataSchema } from './AbasDeAgua.schema'

export type AbasDeAguaData = z.input<typeof abasDeAguaDataSchema>

export type AbasDeAguaProps = AbasDeAguaData & {
  /** id da aba aberta. */
  ativa: string
  aoEscolher: (id: string) => void
  /** Setas, Home e End (padrão de abas acessíveis). */
  aoTeclar?: (evento: KeyboardEvent<HTMLDivElement>) => void
  /** Versão baixa (só o título), para quando as abas ficam fixas e a página rolou. */
  compacta?: boolean
}
