import type { z } from 'zod'

/**
 * Lê os campos de um formulário. Os nomes em `multiplos` são caixas de
 * marcar com o mesmo nome: voltam como lista, com todas as marcadas.
 */
export function lerFormulario(
  formulario: HTMLFormElement,
  multiplos: string[] = [],
) {
  const dados = new FormData(formulario)
  const valores: Record<string, FormDataEntryValue | FormDataEntryValue[]> =
    Object.fromEntries(dados)
  for (const nome of multiplos) valores[nome] = dados.getAll(nome)
  return valores
}

/** Primeira mensagem de erro de cada campo, pronta para mostrar ao lado dele. */
export function errosPorCampo<Campo extends string>(
  erro: z.ZodError,
  mensagens: Record<string, string> = {},
) {
  const erros: Partial<Record<Campo, string>> = {}
  for (const problema of erro.issues) {
    const campo = problema.path[0] as Campo | undefined
    // O schema devolve um código; o texto vem do conteúdo, no idioma da página.
    if (campo && !erros[campo]) {
      erros[campo] = mensagens[problema.message] ?? problema.message
    }
  }
  return erros
}
