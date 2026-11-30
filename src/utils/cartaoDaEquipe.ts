import type { CartaoDeVisitaProps } from '@/components/CartaoDeVisita/CartaoDeVisita.types'
import { baseDoCartao, paginaDoCartao } from '@/content/cartao'
import { cartaoDaEquipeConteudo } from '@/content/cartaoDaEquipe'
import { SITE } from '@/content/idiomas'
import type { CartaoDoTime } from '@/services/cartaoDaEquipe'
import type { CartaoTemplateProps } from '@/templates/CartaoTemplate/CartaoTemplate.types'
import { formatarTelefone } from './telefone'

/** "Novos negócios · Growth Vendas": função e time, como aparecem no cartão. */
export const cargoNoCartao = (cartao: CartaoDoTime) =>
  cartao.time ? `${cartao.funcao} · ${cartao.time}` : cartao.funcao

/** Monta o cartão de visita de uma pessoa do time a partir do cadastro dela. */
export function montarCartaoDaEquipe(
  cartao: CartaoDoTime,
): CartaoDeVisitaProps {
  const textos = cartaoDaEquipeConteudo.cartao
  const { telefone } = cartao
  return {
    ...baseDoCartao,
    nome: cartao.nome,
    cargo: cargoNoCartao(cartao),
    contatos: [
      { tipo: 'site' as const, ...textos.contatos.site, href: SITE },
      ...(telefone
        ? [
            {
              tipo: 'telefone' as const,
              rotulo: textos.contatos.telefone.rotulo,
              valor: formatarTelefone(telefone),
              href: `tel:+${telefone}`,
            },
          ]
        : []),
      { tipo: 'mensagem' as const, ...textos.contatos.mensagem },
    ],
    codigo: {
      conteudo: `${SITE}/cartao/${cartao.codigo.toLowerCase()}`,
      alt: textos.codigoAlt(cartao.nome),
      legenda: textos.codigoLegenda,
    },
    vcard: { site: SITE, ...(telefone ? { telefone: `+${telefone}` } : {}) },
    rotulos: { ...baseDoCartao.rotulos, virar: textos.virar(cartao.nome) },
  }
}

/** A página inteira do cartão de uma pessoa do time: é o que abre pelo QR code. */
export function montarPaginaDoCartao(
  cartao: CartaoDoTime,
): CartaoTemplateProps {
  const textos = cartaoDaEquipeConteudo.cartao
  const cargo = cargoNoCartao(cartao)
  return {
    seo: {
      titulo: textos.tituloDaPagina(cartao.nome, cargo),
      descricao: textos.descricao(cartao.nome),
    },
    titulo: textos.tituloDaTela(cartao.nome, cargo),
    ...paginaDoCartao,
    cartao: montarCartaoDaEquipe(cartao),
  }
}
