import { createHmac, timingSafeEqual } from 'node:crypto'
import type { Armazem, PessoaDoTime } from './armazem.servidor'

/**
 * Só roda no servidor: a entrada do time no site (nome + código do cartão).
 * O passe é assinado com o segredo do painel e diz para quem serve:
 *  - "site": o cookie de quem entrou (30 dias);
 *  - "motor": vai para as janelas de chat do motor (12 horas). O motor não
 *    guarda segredo nenhum do site: pergunta em /api/time/conferir se vale.
 * Tirar a pessoa do time no painel derruba os dois na hora.
 */
export type ParaQuem = 'site' | 'motor'

const DURACAO: Record<ParaQuem, number> = {
  site: 30 * 24 * 60 * 60 * 1000,
  motor: 12 * 60 * 60 * 1000,
}

const iguais = (a: string, b: string) => {
  const um = Buffer.from(a)
  const outro = Buffer.from(b)
  return um.length === outro.length && timingSafeEqual(um, outro)
}

const palavras = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

/**
 * O nome digitado confere se começa pelo primeiro nome do cadastro e todas as
 * outras palavras também estão nele. "Marcelo", "marcelo mokrejs" e
 * "Marcélo Mokrejs" entram; "Mokrejs" sozinho ou "Marcelo Silva", não.
 */
export function nomeConfere(digitado: string, cadastrado: string) {
  const d = palavras(digitado)
  const c = palavras(cadastrado)
  return d.length > 0 && d[0] === c[0] && d.every((p) => c.includes(p))
}

export const normalizaCodigo = (codigo: string) =>
  codigo.trim().toUpperCase().replace(/\s+/g, '')

export function acharPessoa(armazem: Armazem, nome: string, codigo: string) {
  const pessoa = armazem.equipe.find(
    (p) => p.codigo === normalizaCodigo(codigo),
  )
  return pessoa && nomeConfere(nome, pessoa.nome) ? pessoa : null
}

const assinar = (armazem: Armazem, corpo: string) =>
  createHmac('sha256', armazem.segredo)
    .update(`time:${corpo}`)
    .digest('base64url')

export function criarPasseDoTime(
  armazem: Armazem,
  pessoa: PessoaDoTime,
  para: ParaQuem,
  agora = Date.now(),
) {
  const corpo = Buffer.from(
    JSON.stringify({ c: pessoa.codigo, p: para, exp: agora + DURACAO[para] }),
  ).toString('base64url')
  return `s1.${corpo}.${assinar(armazem, corpo)}`
}

/** Devolve a pessoa do passe, ou null se ele não vale (mexido, vencido, outro uso ou pessoa removida). */
export function pessoaDoPasse(
  armazem: Armazem,
  passe: string | undefined | null,
  para: ParaQuem,
  agora = Date.now(),
) {
  if (typeof passe !== 'string' || passe.length > 600) return null
  const [versao, corpo, assinatura] = passe.split('.')
  if (versao !== 's1' || !corpo || !assinatura) return null
  if (!iguais(assinatura, assinar(armazem, corpo))) return null
  try {
    const dados = JSON.parse(Buffer.from(corpo, 'base64url').toString('utf8'))
    if (dados.p !== para || typeof dados.exp !== 'number' || dados.exp < agora)
      return null
    return armazem.equipe.find((p) => p.codigo === dados.c) ?? null
  } catch {
    return null
  }
}
