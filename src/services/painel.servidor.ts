import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto'
import type { Armazem, PessoaDoTime } from './armazem.servidor'

/** Só roda no servidor: senha, sessão e a regra que cria o código de cada pessoa. */
const iguais = (a: string, b: string) => {
  const um = Buffer.from(a)
  const outro = Buffer.from(b)
  return um.length === outro.length && timingSafeEqual(um, outro)
}

const hashDaSenha = (senha: string, sal: string) =>
  scryptSync(senha, sal, 64).toString('hex')

/** A senha nunca é guardada: só o hash dela, com um sal sorteado. */
export function criarAdmin(nome: string, senha: string) {
  const sal = randomBytes(16).toString('hex')
  return { nome, sal, hash: hashDaSenha(senha, sal) }
}

export const senhaConfere = (armazem: Armazem, senha: string) =>
  armazem.admin !== null &&
  iguais(hashDaSenha(senha, armazem.admin.sal), armazem.admin.hash)

/** O valor do cookie de quem entrou. Muda se a senha mudar. */
export const passeDoPainel = (armazem: Armazem) =>
  createHmac('sha256', armazem.segredo)
    .update(`painel:${armazem.admin?.hash ?? ''}`)
    .digest('base64url')

export const passeConfere = (armazem: Armazem, passe: string | undefined) =>
  armazem.admin !== null && !!passe && iguais(passe, passeDoPainel(armazem))

const semAcento = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .toUpperCase()

const LIGACOES = new Set(['DE', 'DA', 'DO', 'DAS', 'DOS', 'E'])

// Duas letras de um texto: as iniciais das duas primeiras palavras que contam
// (sem "de", "da", "e"...) ou, se for uma palavra só, as duas primeiras letras.
function duasLetras(texto: string, pontas = false) {
  const palavras = semAcento(texto)
    .split(/\s+/)
    .filter((palavra) => palavra && !LIGACOES.has(palavra))
  if (palavras.length === 0) return 'XX'
  if (palavras.length === 1) return palavras[0].slice(0, 2).padEnd(2, 'X')
  const segunda = pontas ? palavras[palavras.length - 1] : palavras[1]
  return `${palavras[0][0]}${segunda[0]}`
}

/**
 * O código nasce do cadastro: iniciais do nome (primeiro e último) + iniciais
 * do time (ou da função, se não houver time) + os dois dígitos do ano.
 * Marcelo Mokrejs, Growth Vendas, 2026 = MMGV26. Se já existir, os dígitos
 * finais sobem até achar um livre.
 */
export function criarCodigo(
  pessoa: Pick<PessoaDoTime, 'nome' | 'funcao' | 'time'>,
  equipe: PessoaDoTime[],
) {
  const base = `${duasLetras(pessoa.nome, true)}${duasLetras(pessoa.time ?? pessoa.funcao)}`
  const usados = new Set(equipe.map((outra) => outra.codigo))
  let numero = new Date().getFullYear() % 100
  for (let tentativa = 0; tentativa < 100; tentativa++) {
    const codigo = `${base}${String(numero % 100).padStart(2, '0')}`
    if (!usados.has(codigo)) return codigo
    numero++
  }
  return `${base}${randomBytes(1).toString('hex').toUpperCase()}`
}
