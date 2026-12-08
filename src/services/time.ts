import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const PASSE = 'tisunami_time'
const TRINTA_DIAS = 60 * 60 * 24 * 30
// Nome ou código errado custa uma espera: tentar adivinhar em série fica lento.
const ESPERA_DO_ERRO = 900

const esperar = (ms: number) =>
  new Promise((resolver) => setTimeout(resolver, ms))

const opcoesDoPasse = {
  httpOnly: true,
  secure: true,
  sameSite: 'lax' as const,
  path: '/',
  maxAge: TRINTA_DIAS,
}

/** Entrada do time: o nome e o código do cartão gerado no painel. */
export const entradaDoTimeSchema = z.object({
  nome: z.string().trim().min(2, 'nomeCurto').max(60, 'nomeLongo'),
  codigo: z.string().trim().min(4, 'codigoCurto').max(12, 'codigoLongo'),
})

/** Quem está dentro, com o passe que abre as janelas de chat do motor. */
export const situacaoDoTime = createServerFn({ method: 'GET' }).handler(
  async () => {
    const { getCookie } = await import('@tanstack/react-start/server')
    const { lerArmazem } = await import('./armazem.servidor')
    const { pessoaDoPasse, criarPasseDoTime } = await import('./time.servidor')
    const armazem = await lerArmazem()
    const pessoa = pessoaDoPasse(armazem, getCookie(PASSE), 'site')
    if (!pessoa) return { logado: false as const }
    return {
      logado: true as const,
      nome: pessoa.nome,
      funcao: pessoa.funcao,
      codigo: pessoa.codigo,
      passeDoMotor: criarPasseDoTime(armazem, pessoa, 'motor'),
    }
  },
)

export const entrarNoTime = createServerFn({ method: 'POST' })
  .validator((dados: unknown) => entradaDoTimeSchema.parse(dados))
  .handler(async ({ data }) => {
    const { setCookie } = await import('@tanstack/react-start/server')
    const { lerArmazem } = await import('./armazem.servidor')
    const { acharPessoa, criarPasseDoTime } = await import('./time.servidor')
    const armazem = await lerArmazem()
    const pessoa = acharPessoa(armazem, data.nome, data.codigo)
    if (!pessoa) {
      await esperar(ESPERA_DO_ERRO)
      return { ok: false }
    }
    setCookie(PASSE, criarPasseDoTime(armazem, pessoa, 'site'), opcoesDoPasse)
    return { ok: true }
  })

export const sairDoTime = createServerFn({ method: 'POST' }).handler(
  async () => {
    const { setCookie } = await import('@tanstack/react-start/server')
    setCookie(PASSE, '', { ...opcoesDoPasse, maxAge: 0 })
    return { ok: true }
  },
)
