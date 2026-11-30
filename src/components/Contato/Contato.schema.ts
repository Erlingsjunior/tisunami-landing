import { z } from 'zod'

const campoSchema = z.object({
  rotulo: z.string(),
  dica: z.string().default(''),
})

/** Fonte única de verdade dos dados que Contato recebe (textos da seção). */
export const contatoDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z
    .array(
      z.object({ texto: z.string(), destaque: z.boolean().default(false) }),
    )
    .min(1),
  descricao: z.string(),
  /** O que acontece depois do envio, em passos curtos. */
  passos: z.array(z.string()).default([]),
  campos: z.object({
    nome: campoSchema,
    email: campoSchema,
    empresa: campoSchema,
    interesse: campoSchema.extend({ opcoes: z.array(z.string()).min(1) }),
    mensagem: campoSchema,
  }),
  opcional: z.string(),
  acao: z.object({
    rotulo: z.string(),
    /** Texto do botão enquanto a mensagem sai. */
    enviando: z.string(),
    /** Aviso embaixo do botão durante o envio. */
    aguarde: z.string(),
    /** O mesmo aviso, quando o envio passa de alguns segundos. */
    demora: z.string(),
  }),
  sucesso: z.object({
    titulo: z.string(),
    descricao: z.string(),
    acao: z.string(),
  }),
  falha: z.string(),
  /** Texto de cada erro de validação, pela chave que o schema da mensagem devolve. */
  erros: z.record(z.string(), z.string()),
})
