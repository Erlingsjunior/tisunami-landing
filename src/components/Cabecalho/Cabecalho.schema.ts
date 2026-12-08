import { z } from 'zod'
import { atalhoDePessoaSchema } from '@/components/FalarComPessoa/FalarComPessoa.schema'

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
  /** Selo do topo (ex.: "IA first"). Sem ele, o topo fica só com os atalhos. */
  selo: z.string().optional(),
  /** Atalhos para as páginas dos produtos (ex.: BotAí), sempre à vista no topo. */
  produtos: z
    .array(z.object({ rotulo: z.string(), href: z.string() }))
    .optional(),
  /** Atalho que fica sempre à mão, como o do contato. */
  acao: z.object({ rotulo: z.string(), href: z.string() }).optional(),
  /** Entrar na área do time (login), logo depois do contato. */
  entrar: z.object({ rotulo: z.string(), href: z.string() }).optional(),
  /** Atalho discreto para falar com uma pessoa (no celular, só o ícone). */
  pessoa: atalhoDePessoaSchema.optional(),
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
