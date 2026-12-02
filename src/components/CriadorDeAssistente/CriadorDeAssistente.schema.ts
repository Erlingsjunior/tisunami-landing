import { z } from 'zod'

/** Fonte única de verdade dos dados que CriadorDeAssistente recebe. */
export const criadorDeAssistenteDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  campos: z.object({
    empresa: z.object({ rotulo: z.string(), dica: z.string() }),
    dificuldades: z.object({ rotulo: z.string(), dica: z.string() }),
    whatsapp: z.object({ rotulo: z.string(), dica: z.string() }),
  }),
  acaoIniciar: z.string(),
  conversa: z.object({
    titulo: z.string(),
    dica: z.string(),
    enviar: z.string(),
    pensando: z.string(),
    progresso: z.string(),
  }),
  planilha: z.object({
    titulo: z.string(),
    descricao: z.string(),
    baixar: z.string(),
    enviar: z.string(),
  }),
  testDrive: z.object({
    titulo: z.string(),
    descricao: z.string(),
    dica: z.string(),
    aprovar: z.string(),
  }),
  ativo: z.object({
    titulo: z.string(),
    pagar: z.string(),
    avisoTeste: z.string(),
  }),
  foraDoAr: z.object({
    titulo: z.string(),
    descricao: z.string(),
    acao: z.object({ rotulo: z.string(), href: z.string() }),
  }),
  recomecar: z.string(),
})
