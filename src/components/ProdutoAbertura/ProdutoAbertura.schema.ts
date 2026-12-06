import { z } from 'zod'
import { botaoDeAguaDataSchema } from '@/components/BotaoDeAgua/BotaoDeAgua.schema'
import { tituloQueGiraDataSchema } from '@/components/TituloQueGira/TituloQueGira.schema'

/** Uma fala da tela de conversa desenhada ao lado do título. */
export const falaDaTelaSchema = z.object({
  de: z.enum(['pessoa', 'especialista']),
  autor: z.string(),
  texto: z.string(),
  /** Passo a passo numerado dentro da resposta. */
  passos: z.array(z.string()).optional(),
  /** Pedido pronto para colar no Copilot. */
  pedido: z.string().optional(),
})

/**
 * Fonte única de verdade dos dados que ProdutoAbertura recebe: a abertura de
 * toda aba de produto (selo, título em linhas, apoio, botões, garantias e uma
 * tela de conversa desenhada em CSS à direita). "especialista" nas falas é o
 * lado do assistente.
 */
/** A tela de conversa desenhada ao lado do título. */
export const telaDaAberturaSchema = z.object({
  canais: z.array(
    z.object({ nome: z.string(), ativo: z.boolean().optional() }),
  ),
  titulo: z.string(),
  status: z.string(),
  /** Rótulo do pedido pronto (só quando alguma fala tem pedido). */
  rotuloPedido: z.string().optional(),
  campo: z.string(),
  falas: z.array(falaDaTelaSchema).min(1),
  /** Nome da tela para leitores de tela. */
  descricao: z.string(),
})

export const produtoAberturaDataSchema = z.object({
  selo: z.string(),
  /** Linhas fixas, ou o título com a palavra que gira numa vaga (TituloQueGira). */
  titulo: z.union([
    z
      .array(z.object({ texto: z.string(), destaque: z.boolean().optional() }))
      .min(1),
    tituloQueGiraDataSchema,
  ]),
  apoio: z.string(),
  acoes: z.array(botaoDeAguaDataSchema).min(1),
  /** Frases curtas embaixo dos botões (o que dá segurança para testar). */
  garantias: z.array(z.string()),
  /** A tela de conversa: um chat de trabalho desenhado em CSS, não um print. */
  tela: telaDaAberturaSchema,
  /**
   * Uma conversa para cada palavra que gira no título, na mesma ordem: a tela
   * troca junto com a palavra. Posição vazia (null) = a tela padrão.
   */
  telas: z
    .array(
      telaDaAberturaSchema
        .partial()
        .extend({ falas: z.array(falaDaTelaSchema).min(1) })
        .nullable(),
    )
    .optional(),
})
