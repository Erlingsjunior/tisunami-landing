import { createHmac, timingSafeEqual } from 'node:crypto'
import {
  type CartaoDaEquipe,
  cartaoDaEquipeSchema,
} from './cartaoDaEquipe.schema'

/**
 * Só roda no servidor. Tudo aqui parte de uma variável de ambiente:
 *   CARTAO_EQUIPE_CODIGO  o código que o time digita para abrir o gerador.
 * O mesmo código assina os links dos cartões: ninguém monta um cartão da
 * T.I.Sunami na mão, porque não tem como forjar a assinatura. Trocar o código
 * fecha o gerador para quem tinha o antigo e invalida os cartões já gerados.
 */
const segredo = () => process.env.CARTAO_EQUIPE_CODIGO ?? ''

const assinar = (texto: string) =>
  createHmac('sha256', segredo()).update(texto).digest('base64url')

const iguais = (a: string, b: string) => {
  const um = Buffer.from(a)
  const outro = Buffer.from(b)
  return um.length === outro.length && timingSafeEqual(um, outro)
}

// Tamanho da assinatura no fim do código: 22 letras (132 bits). Curta para o
// QR code, longa o bastante para ninguém acertar no chute.
const TAMANHO_DO_SELO = 22

const selo = (corpo: string) =>
  assinar(`cartao:${corpo}`).slice(0, TAMANHO_DO_SELO)

/** Código curto demais não ativa o gerador. */
export const geradorAtivo = () => segredo().length >= 8

export const codigoConfere = (codigo: string) =>
  geradorAtivo() &&
  iguais(assinar(`codigo:${codigo}`), assinar(`codigo:${segredo()}`))

/** O que vai no cookie de quem acertou o código. */
export const passeDaEquipe = () => assinar('passe-da-equipe:v1')

export const passeConfere = (passe: string | undefined) =>
  geradorAtivo() && !!passe && iguais(passe, passeDaEquipe())

/**
 * Empacota e assina os dados do cartão: é o código que vai no link. Não leva
 * ponto nem barra, para o endereço ser um caminho comum.
 */
export function selarCartao(dados: CartaoDaEquipe) {
  const corpo = Buffer.from(
    [dados.nome, dados.telefone, dados.cargo, dados.time].join('\n'),
  ).toString('base64url')
  return `${corpo}${selo(corpo)}`
}

/** Abre um código de cartão. Assinatura errada ou dado inválido: null. */
export function abrirCartaoSelado(codigo: string): CartaoDaEquipe | null {
  const corpo = codigo.slice(0, -TAMANHO_DO_SELO)
  const assinatura = codigo.slice(-TAMANHO_DO_SELO)
  if (!corpo || !geradorAtivo() || !iguais(assinatura, selo(corpo))) return null
  const [nome, telefone, cargo, time] = Buffer.from(corpo, 'base64url')
    .toString('utf8')
    .split('\n')
  const lido = cartaoDaEquipeSchema.safeParse({ nome, telefone, cargo, time })
  return lido.success ? lido.data : null
}
