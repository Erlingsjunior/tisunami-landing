import type { z } from 'zod'
import type { falarComPessoaDataSchema } from './FalarComPessoa.schema'

export type FalarComPessoaProps = z.input<typeof falarComPessoaDataSchema>
