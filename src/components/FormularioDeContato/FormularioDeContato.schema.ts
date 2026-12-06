import { contatoDataSchema } from '@/components/Contato/Contato.schema'

/**
 * Fonte única de verdade dos dados que FormularioDeContato recebe: as partes
 * do formulário que a seção Contato já tem (campos, botão, sucesso, erros).
 */
export const formularioDeContatoDataSchema = contatoDataSchema.pick({
  id: true,
  campos: true,
  opcional: true,
  acao: true,
  sucesso: true,
  falha: true,
  erros: true,
})
