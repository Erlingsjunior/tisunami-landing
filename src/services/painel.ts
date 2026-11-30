import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { normalizarTelefone } from '@/utils/telefone'

const PASSE = 'tisunami_painel'
const TRINTA_DIAS = 60 * 60 * 24 * 30
// Senha errada custa uma espera: tentar adivinhar em série fica lento.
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

/** Primeiro acesso: nome e senha de quem vai administrar. As mensagens são códigos. */
export const primeiroAcessoSchema = z.object({
  nome: z.string().trim().min(2, 'nomeCurto').max(60, 'nomeLongo'),
  senha: z.string().min(8, 'senhaCurta').max(200, 'senhaLonga'),
})

/** Uma pessoa nova no time. Time e telefone são opcionais. */
export const novaPessoaSchema = z.object({
  nome: z
    .string()
    .trim()
    .regex(/\S{2,}\s+\S{2,}/, 'nomeCurto')
    .max(48, 'nomeLongo'),
  funcao: z.string().trim().min(2, 'funcaoCurta').max(40, 'funcaoLonga'),
  time: z.string().trim().max(40, 'timeLongo'),
  telefone: z
    .string()
    .trim()
    .refine(
      (texto) => texto === '' || /^\d{12,13}$/.test(normalizarTelefone(texto)),
      'telefoneInvalido',
    ),
})
export type NovaPessoaCampo = keyof z.infer<typeof novaPessoaSchema>

async function abrir() {
  const { getCookie } = await import('@tanstack/react-start/server')
  const { lerArmazem } = await import('./armazem.servidor')
  const { passeConfere } = await import('./painel.servidor')
  const armazem = await lerArmazem()
  return { armazem, logado: passeConfere(armazem, getCookie(PASSE)) }
}

/** O painel já tem dono? Este navegador está logado? Se estiver, vem o time. */
export const situacaoDoPainel = createServerFn({ method: 'GET' }).handler(
  async () => {
    const { armazem, logado } = await abrir()
    return {
      configurado: armazem.admin !== null,
      logado,
      nome: logado ? (armazem.admin?.nome ?? null) : null,
      equipe: logado ? armazem.equipe : [],
    }
  },
)

/** Só funciona enquanto o painel não tem dono: grava nome e senha e já entra. */
export const fazerPrimeiroAcesso = createServerFn({ method: 'POST' })
  .validator((dados: unknown) => primeiroAcessoSchema.parse(dados))
  .handler(async ({ data }) => {
    const { setCookie } = await import('@tanstack/react-start/server')
    const { lerArmazem, gravarArmazem } = await import('./armazem.servidor')
    const { criarAdmin, passeDoPainel } = await import('./painel.servidor')
    const armazem = await lerArmazem()
    if (armazem.admin) return { ok: false }
    armazem.admin = criarAdmin(data.nome, data.senha)
    await gravarArmazem(armazem)
    setCookie(PASSE, passeDoPainel(armazem), opcoesDoPasse)
    return { ok: true }
  })

export const entrarNoPainel = createServerFn({ method: 'POST' })
  .validator((dados: unknown) =>
    z.object({ senha: z.string().max(200) }).parse(dados),
  )
  .handler(async ({ data }) => {
    const { setCookie } = await import('@tanstack/react-start/server')
    const { lerArmazem } = await import('./armazem.servidor')
    const { senhaConfere, passeDoPainel } = await import('./painel.servidor')
    const armazem = await lerArmazem()
    if (!senhaConfere(armazem, data.senha)) {
      await esperar(ESPERA_DO_ERRO)
      return { ok: false }
    }
    setCookie(PASSE, passeDoPainel(armazem), opcoesDoPasse)
    return { ok: true }
  })

export const sairDoPainel = createServerFn({ method: 'POST' }).handler(
  async () => {
    const { setCookie } = await import('@tanstack/react-start/server')
    setCookie(PASSE, '', { ...opcoesDoPasse, maxAge: 0 })
    return { ok: true }
  },
)

/** Cadastra uma pessoa e devolve o time atualizado, com o código dela. */
export const cadastrarPessoa = createServerFn({ method: 'POST' })
  .validator((dados: unknown) => novaPessoaSchema.parse(dados))
  .handler(async ({ data }) => {
    const { armazem, logado } = await abrir()
    if (!logado) return { ok: false, codigo: null, equipe: [] }
    const { gravarArmazem } = await import('./armazem.servidor')
    const { criarCodigo } = await import('./painel.servidor')
    const pessoa = {
      nome: data.nome,
      funcao: data.funcao,
      time: data.time || null,
      telefone: data.telefone ? normalizarTelefone(data.telefone) : null,
    }
    const codigo = criarCodigo(pessoa, armazem.equipe)
    armazem.equipe.push({ codigo, ...pessoa })
    await gravarArmazem(armazem)
    return { ok: true, codigo, equipe: armazem.equipe }
  })

/** Tira uma pessoa do time: o código e o cartão dela param de funcionar. */
export const removerPessoa = createServerFn({ method: 'POST' })
  .validator((dados: unknown) =>
    z.object({ codigo: z.string().max(40) }).parse(dados),
  )
  .handler(async ({ data }) => {
    const { armazem, logado } = await abrir()
    if (!logado) return { ok: false, equipe: [] }
    const { gravarArmazem } = await import('./armazem.servidor')
    armazem.equipe = armazem.equipe.filter(
      (pessoa) => pessoa.codigo !== data.codigo,
    )
    await gravarArmazem(armazem)
    return { ok: true, equipe: armazem.equipe }
  })
