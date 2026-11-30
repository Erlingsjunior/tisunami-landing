import { z } from 'zod'

const campoSchema = z.object({ rotulo: z.string(), dica: z.string() })

/** Fonte única de verdade dos textos que Painel recebe. */
export const painelDataSchema = z.object({
  carregando: z.string(),
  falha: z.string(),
  /** Primeiro acesso: quem chega primeiro define nome e senha. */
  primeiro: z.object({
    selo: z.string(),
    titulo: z.string(),
    descricao: z.string(),
    nome: z.string(),
    senha: z.string(),
    acao: z.string(),
    ocupado: z.string(),
  }),
  login: z.object({
    selo: z.string(),
    titulo: z.string(),
    descricao: z.string(),
    senha: z.string(),
    acao: z.string(),
    ocupado: z.string(),
    erro: z.string(),
  }),
  dentro: z.object({
    selo: z.string(),
    saudacao: z.string(),
    novo: z.object({
      titulo: z.string(),
      descricao: z.string(),
      nome: campoSchema,
      funcao: campoSchema,
      time: campoSchema,
      telefone: campoSchema,
      acao: z.string(),
      ocupado: z.string(),
      pronto: z.string(),
    }),
    equipe: z.object({
      titulo: z.string(),
      vazio: z.string(),
      semTelefone: z.string(),
      verCartao: z.string(),
      remover: z.string(),
      confirmar: z.string(),
    }),
  }),
  erros: z.record(z.string(), z.string()),
})
