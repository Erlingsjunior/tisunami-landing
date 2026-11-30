import { cartaoTemplateDataSchema } from '@/templates/CartaoTemplate/CartaoTemplate.schema'
import { SITE } from './idiomas'

/** O que todo cartão da T.I.Sunami tem igual: marca, assinatura e os textos dos botões. */
export const baseDoCartao = {
  marca: {
    src: '/marca/logo-tisunami.webp',
    alt: 'T.I.Sunami',
    largura: 1200,
    altura: 878,
  },
  simbolo: {
    src: '/marca/simbolo-tisunami.webp',
    alt: 'T.I.Sunami',
    largura: 1276,
    altura: 660,
  },
  selo: 'IA first',
  empresa: 'T.I.Sunami',
  assinatura: 'Consultoria de T.I. IA first',
  destino: '/',
  rotulos: {
    dica: 'Toque para virar',
    dicaMouse: 'Clique para virar',
    voltar: 'Virar o cartão de volta para a frente',
    salvar: 'Salvar contato',
    salvarMouse: 'Baixar contato',
    salvarCurto: 'Salvar',
    entrar: 'Entrar no site',
  },
}

/** A moldura da página de um cartão: marca no alto e o atalho para o site. */
export const paginaDoCartao = {
  marca: {
    sigla: 'T.I.',
    nome: 'Sunami',
    href: '/',
    rotulo: 'T.I.Sunami: ir para o site',
  },
  atalho: { rotulo: 'Ir para o site', href: '/' },
}

/**
 * O cartão do diretor, em /cartaoceo. Fica fixo aqui no código: não passa pelo
 * gerador e só muda editando este arquivo.
 * O parse valida no build: dado errado quebra antes de ir ao ar.
 */
export const cartaoCeoConteudo = cartaoTemplateDataSchema.parse({
  seo: {
    titulo: 'Erling Sriubas — Diretor e CEO da T.I.Sunami',
    descricao:
      'Cartão de visita digital de Erling Sriubas, diretor e CEO da T.I.Sunami, consultoria de T.I. IA first.',
  },
  titulo: 'Cartão de visita de Erling Sriubas, diretor e CEO da T.I.Sunami',
  ...paginaDoCartao,
  cartao: {
    ...baseDoCartao,
    nome: 'Erling Sriubas',
    cargo: 'Diretor e CEO',
    // LinkedIn e e-mail entram aqui (e no vcard) quando forem públicos.
    contatos: [
      {
        tipo: 'site',
        rotulo: 'Site',
        valor: 'tisunami.com',
        href: SITE,
      },
      {
        tipo: 'telefone',
        rotulo: 'Ligar',
        valor: '+55 11 99568-2825',
        href: 'tel:+5511995682825',
      },
      {
        tipo: 'mensagem',
        rotulo: 'Mensagem',
        valor: 'Fale comigo pelo site',
        href: '/#contato',
      },
    ],
    codigo: {
      conteudo: `${SITE}/cartaoceo`,
      alt: 'QR code que abre este cartão: tisunami.com/cartaoceo',
      legenda: 'Aponte a câmera e leve este cartão',
    },
    vcard: { site: SITE, telefone: '+5511995682825' },
    rotulos: {
      ...baseDoCartao.rotulos,
      virar: 'Virar o cartão e ver os contatos de Erling Sriubas',
    },
  },
})
