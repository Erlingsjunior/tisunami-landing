import { z } from 'zod'

/** Fonte única de verdade dos textos que GeradorDeCartao recebe. */
export const geradorDeCartaoDataSchema = z.object({
  carregando: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Nome do grupo de caixas, para leitores de tela. */
  campo: z.string(),
  /** Nome de cada caixa ("Caractere 1 de 6"). */
  caixa: z.string(),
  buscando: z.string(),
  erro: z.string(),
  voltar: z.string(),
  /** Para quem chegou aqui procurando o cartão do diretor. */
  diretor: z.object({
    pergunta: z.string(),
    rotulo: z.string(),
    href: z.string(),
  }),
  /** Quantas caixas tem o código. */
  tamanho: z.number().int().min(4).max(8),
})
