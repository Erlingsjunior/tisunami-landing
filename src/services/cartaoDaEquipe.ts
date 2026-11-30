import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

/** Quantos caracteres tem o código de cada pessoa do time. */
export const TAMANHO_DO_CODIGO = 6

/** O cartão de uma pessoa do time, como chega ao navegador. */
export const cartaoDoTimeSchema = z.object({
  codigo: z.string(),
  nome: z.string(),
  funcao: z.string(),
  time: z.string().nullable(),
  telefone: z.string().nullable(),
})
export type CartaoDoTime = z.infer<typeof cartaoDoTimeSchema>

// Código que não existe custa uma espera: tentar adivinhar em série fica lento.
const ESPERA_DO_ERRO = 700

/**
 * Abre o cartão de uma pessoa do time pelo código dela. É a mesma chamada
 * para quem digita o código em /cartao e para quem chega pelo QR code.
 */
export const abrirCartaoDaEquipe = createServerFn({ method: 'GET' })
  .validator((dados: unknown) =>
    z.object({ codigo: z.string().max(40) }).parse(dados),
  )
  .handler(async ({ data }): Promise<CartaoDoTime | null> => {
    const { lerArmazem } = await import('./armazem.servidor')
    const codigo = data.codigo.trim().toUpperCase()
    const { equipe } = await lerArmazem()
    const pessoa = equipe.find((outra) => outra.codigo === codigo) ?? null
    if (!pessoa) {
      await new Promise((resolver) => setTimeout(resolver, ESPERA_DO_ERRO))
    }
    return pessoa
  })
