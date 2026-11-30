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
  /** Palavra que completa o rótulo acessível da marca: "início". */
  inicio: z.string().default('início'),
  selo: z.string(),
  /** Atalho que fica sempre à mão, como o do contato. */
  acao: z.object({ rotulo: z.string(), href: z.string() }).optional(),
  /** Seletor de idioma: as versões do site, com a atual marcada. */
  idiomas: z
    .object({
      rotulo: z.string(),
      opcoes: z.array(
        z.object({
          rotulo: z.string(),
          nome: z.string(),
          lang: z.string(),
          href: z.string(),
          atual: z.boolean(),
        }),
      ),
    })
    .optional(),
})
