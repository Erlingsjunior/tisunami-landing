import { z } from 'zod'

/** Fonte única de verdade dos dados que FalarComPessoa recebe. */
export const falarComPessoaDataSchema = z.object({
  /** Frase curta que explica como chegar a uma pessoa. */
  texto: z.string(),
  rotulo: z.string(),
  href: z.string(),
})

/** O atalho discreto do cabeçalho: só o rótulo e o destino. */
export const atalhoDePessoaSchema = falarComPessoaDataSchema.pick({
  rotulo: true,
  href: true,
})
