import type { CartaoDeVisitaProps } from '@/components/CartaoDeVisita/CartaoDeVisita.types'
import { baseDoCartao, paginaDoCartao } from '@/content/cartao'
import {
  cargosDaEquipe,
  cartaoDaEquipeConteudo,
  timesDaEquipe,
} from '@/content/cartaoDaEquipe'
import { SITE } from '@/content/idiomas'
import type { CartaoGerado } from '@/services/cartaoDaEquipe.schema'
import type { CartaoTemplateProps } from '@/templates/CartaoTemplate/CartaoTemplate.types'
import { formatarTelefone } from './telefone'

const rotuloDe = (
  lista: readonly { id: string; rotulo: string }[],
  id: string,
) => lista.find((item) => item.id === id)?.rotulo ?? id

/** "Frontend · Time TI": o cargo como aparece no cartão. */
export function cargoNoCartao(cartao: Pick<CartaoGerado, 'cargo' | 'time'>) {
  const textos = cartaoDaEquipeConteudo.cartao
  return `${rotuloDe(cargosDaEquipe, cartao.cargo)} · ${textos.time(rotuloDe(timesDaEquipe, cartao.time))}`
}

/** Monta o cartão de visita de uma pessoa do time a partir do que ela preencheu. */
export function montarCartaoDaEquipe(
  cartao: CartaoGerado,
): CartaoDeVisitaProps {
  const textos = cartaoDaEquipeConteudo.cartao
  return {
    ...baseDoCartao,
    nome: cartao.nome,
    cargo: cargoNoCartao(cartao),
    contatos: [
      { tipo: 'site', ...textos.contatos.site, href: SITE },
      {
        tipo: 'telefone',
        rotulo: textos.contatos.telefone.rotulo,
        valor: formatarTelefone(cartao.telefone),
        href: `tel:+${cartao.telefone}`,
      },
      { tipo: 'mensagem', ...textos.contatos.mensagem },
    ],
    codigo: {
      conteudo: `${SITE}/cartao/${cartao.codigo}`,
      alt: textos.codigoAlt(cartao.nome),
      legenda: textos.codigoLegenda,
    },
    vcard: { site: SITE, telefone: `+${cartao.telefone}` },
    rotulos: { ...baseDoCartao.rotulos, virar: textos.virar(cartao.nome) },
  }
}

/** A página inteira do cartão de uma pessoa do time: é o que abre pelo QR code. */
export function montarPaginaDoCartao(
  cartao: CartaoGerado,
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
