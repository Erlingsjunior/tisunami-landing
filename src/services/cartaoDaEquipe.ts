import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { cartaoDaEquipeSchema } from './cartaoDaEquipe.schema'

const PASSE = 'tisunami_equipe'
const SEIS_MESES = 60 * 60 * 24 * 180
// Código errado custa uma espera: tentar adivinhar em série fica lento.
const ESPERA_DO_ERRO = 800

const esperar = (ms: number) =>
  new Promise((resolver) => setTimeout(resolver, ms))

/** O gerador está ativado? Este navegador já entrou com o código da equipe? */
export const situacaoDoGerador = createServerFn({ method: 'GET' }).handler(
  async () => {
    const { getCookie } = await import('@tanstack/react-start/server')
    const { geradorAtivo, passeConfere } = await import(
      './cartaoDaEquipe.servidor'
    )
    return { ativo: geradorAtivo(), liberado: passeConfere(getCookie(PASSE)) }
  },
)

/** Confere o código da equipe e, se bater, deixa o passe neste navegador. */
export const entrarNoGerador = createServerFn({ method: 'POST' })
  .validator((dados: unknown) =>
    z.object({ codigo: z.string().max(200) }).parse(dados),
  )
  .handler(async ({ data }) => {
    const { setCookie } = await import('@tanstack/react-start/server')
    const { codigoConfere, passeDaEquipe } = await import(
      './cartaoDaEquipe.servidor'
    )
    if (!codigoConfere(data.codigo)) {
      await esperar(ESPERA_DO_ERRO)
      return { liberado: false }
    }
    setCookie(PASSE, passeDaEquipe(), {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: SEIS_MESES,
    })
    return { liberado: true }
  })

/** Gera o código assinado de um cartão. Só para quem tem o passe da equipe. */
export const gerarCartaoDaEquipe = createServerFn({ method: 'POST' })
  .validator((dados: unknown) => cartaoDaEquipeSchema.parse(dados))
  .handler(async ({ data }) => {
    const { getCookie } = await import('@tanstack/react-start/server')
    const { passeConfere, selarCartao } = await import(
      './cartaoDaEquipe.servidor'
    )
    if (!passeConfere(getCookie(PASSE))) return { codigo: null, dados: null }
    return { codigo: selarCartao(data), dados: data }
  })

/** Abre o cartão de um link. Qualquer pessoa pode: é o que o QR code faz. */
export const abrirCartaoDaEquipe = createServerFn({ method: 'GET' })
  .validator((dados: unknown) =>
    z.object({ codigo: z.string().max(400) }).parse(dados),
  )
  .handler(async ({ data }) => {
    const { abrirCartaoSelado } = await import('./cartaoDaEquipe.servidor')
    return abrirCartaoSelado(data.codigo)
  })
