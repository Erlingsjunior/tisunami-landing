import { z } from 'zod'
import { painelDeConfiancaDataSchema } from '@/components/PainelDeConfianca/PainelDeConfianca.schema'

/** Fonte única de verdade dos dados que CriadorDeAssistente recebe. */
export const criadorDeAssistenteDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** ok: elogio quando o campo está certo; confira: dica gentil quando falta algo. */
  campos: z.object({
    empresa: z.object({
      rotulo: z.string(),
      dica: z.string(),
      ok: z.string(),
      confira: z.string(),
    }),
    dificuldades: z.object({
      rotulo: z.string(),
      dica: z.string(),
      ok: z.string(),
    }),
    whatsapp: z.object({
      rotulo: z.string(),
      dica: z.string(),
      ok: z.string(),
      confira: z.string(),
    }),
  }),
  /** Ao lado da ficha: o que tranquiliza e o que acontece depois. */
  confianca: painelDeConfiancaDataSchema,
  /** Prévia do assistente, com o nome digitado no lugar de {empresa}. */
  previa: z.object({
    rotulo: z.string(),
    semNome: z.string(),
    saudacao: z.string(),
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
