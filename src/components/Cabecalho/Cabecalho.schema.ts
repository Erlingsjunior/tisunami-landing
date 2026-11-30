import { z } from 'zod'

/** Fonte única de verdade dos dados que Cabecalho recebe. */
export const cabecalhoDataSchema = z.object({
  marca: z.object({
    /** Parte destacada do nome: "T.I." */
    sigla: z.string(),
    /** Restante do nome: "Sunami" */
    nome: z.string(),
    href: z.string(),
  }),
  selo: z.string(),
  /** Atalho que fica sempre à mão, como o do contato. */
  acao: z.object({ rotulo: z.string(), href: z.string() }).optional(),
})
