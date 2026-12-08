import { z } from 'zod'

const opcaoSchema = z.object({
  id: z.enum(['maia', 'marina', 'suite', 'dave', 'cartao']),
  nome: z.string(),
  descricao: z.string(),
})

/** Fonte única de verdade dos textos que AreaDoTime recebe. */
export const areaDoTimeDataSchema = z.object({
  carregando: z.string(),
  falha: z.string(),
  login: z.object({
    selo: z.string(),
    titulo: z.string(),
    descricao: z.string(),
    nome: z.object({ rotulo: z.string(), dica: z.string() }),
    codigo: z.object({ rotulo: z.string(), dica: z.string() }),
    acao: z.string(),
    ocupado: z.string(),
    erro: z.string(),
  }),
  dentro: z.object({
    selo: z.string(),
    saudacao: z.string(),
    opcoes: z.array(opcaoSchema).length(5),
    /** Botão discreto: abre a janela "Falar com a T.I.Sunami". */
    pessoa: z.string(),
    cartao: z.object({ abrir: z.string(), descricao: z.string() }),
    abrindo: z.string(),
    dormindo: z.object({ titulo: z.string(), texto: z.string() }),
    conversas: z.object({
      titulo: z.string(),
      nova: z.string(),
      vazio: z.string(),
      atual: z.string(),
      trocarLado: z.string(),
      mostrar: z.string(),
      esconder: z.string(),
    }),
  }),
  erros: z.record(z.string(), z.string()),
})
