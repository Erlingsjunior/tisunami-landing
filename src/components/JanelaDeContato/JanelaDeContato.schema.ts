import { z } from 'zod'
import { formularioDeContatoDataSchema } from '@/components/FormularioDeContato/FormularioDeContato.schema'

/** Segunda opção da janela (ex.: falar direto com a Acronsoft). */
const outraOpcaoSchema = z.object({
  texto: z.string(),
  rotulo: z.string(),
  href: z.string(),
})

/** Fonte única de verdade dos dados que JanelaDeContato recebe. */
export const janelaDeContatoDataSchema = z.object({
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Rótulo do X (para leitor de tela). */
  fechar: z.string(),
  formulario: formularioDeContatoDataSchema,
  /** Palavra entre o formulário e a outra opção (ex.: "ou"). */
  ou: z.string(),
  /** Outras opções, por aba (a aba do Especialista tem a Acronsoft). */
  outraOpcao: z.record(z.string(), outraOpcaoSchema).default({}),
})
