import { z } from 'zod'

const opcaoSchema = z.object({ id: z.string(), rotulo: z.string() })
const campoSchema = z.object({ rotulo: z.string(), dica: z.string() })

/** Fonte única de verdade dos textos e opções que GeradorDeCartao recebe. */
export const geradorDeCartaoDataSchema = z.object({
  carregando: z.string(),
  /** O gerador ainda não tem código da equipe configurado. */
  inativo: z.object({ titulo: z.string(), descricao: z.string() }),
  /** A porta: quem é do time digita o código uma vez. */
  portao: z.object({
    selo: z.string(),
    titulo: z.string(),
    descricao: z.string(),
    campo: z.string(),
    acao: z.string(),
    entrando: z.string(),
    erro: z.string(),
  }),
  formulario: z.object({
    selo: z.string(),
    titulo: z.string(),
    descricao: z.string(),
    campos: z.object({
      nome: campoSchema,
      telefone: campoSchema,
      cargo: campoSchema,
      time: campoSchema,
    }),
    acao: z.string(),
    gerando: z.string(),
    falha: z.string(),
    voltar: z.string(),
    erros: z.record(z.string(), z.string()),
  }),
  /** Para quem chegou aqui procurando o cartão do diretor. */
  diretor: z.object({
    pergunta: z.string(),
    rotulo: z.string(),
    href: z.string(),
  }),
  cargos: z.array(opcaoSchema).min(1),
  times: z.array(opcaoSchema).min(1),
})
