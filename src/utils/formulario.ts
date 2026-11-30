import type { z } from 'zod'

/** Primeira mensagem de erro de cada campo, pronta para mostrar ao lado dele. */
export function errosPorCampo<Campo extends string>(erro: z.ZodError) {
  const erros: Partial<Record<Campo, string>> = {}
  for (const problema of erro.issues) {
    const campo = problema.path[0] as Campo | undefined
    if (campo && !erros[campo]) erros[campo] = problema.message
  }
  return erros
}
