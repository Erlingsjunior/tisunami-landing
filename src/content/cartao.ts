import { cartaoTemplateDataSchema } from '@/templates/CartaoTemplate/CartaoTemplate.schema'

/** Conteúdo da tela Cartao. O parse valida no build: dado errado quebra antes de ir ao ar. */
export const cartaoConteudo = cartaoTemplateDataSchema.parse({
  seo: {
    titulo: 'Erling Sriubas — Diretor e CEO da T.I.Sunami',
    descricao:
      'Cartão de visita digital de Erling Sriubas, diretor e CEO da T.I.Sunami, consultoria de T.I. IA first.',
  },
  titulo: 'Cartão de visita de Erling Sriubas, diretor e CEO da T.I.Sunami',
  marca: {
    sigla: 'T.I.',
    nome: 'Sunami',
    href: '/',
    rotulo: 'T.I.Sunami: ir para o site',
  },
  atalho: { rotulo: 'Ir para o site', href: '/' },
  cartao: {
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
    nome: 'Erling Sriubas',
    cargo: 'Diretor e CEO',
    empresa: 'T.I.Sunami',
    assinatura: 'Consultoria de T.I. IA first',
    // LinkedIn e e-mail entram aqui (e no vcard) quando forem públicos.
    contatos: [
      {
        tipo: 'site',
        rotulo: 'Site',
        valor: 'tisunami.com',
        href: 'https://www.tisunami.com',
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
      src: '/cartao/qr-cartao.svg',
      alt: 'QR code que abre este cartão: tisunami.com/cartao',
      legenda: 'Aponte a câmera e leve este cartão',
    },
    vcard: { site: 'https://www.tisunami.com', telefone: '+5511995682825' },
    destino: '/',
    rotulos: {
      virar: 'Virar o cartão e ver os contatos de Erling Sriubas',
      dica: 'Toque para virar',
      dicaMouse: 'Clique para virar',
      voltar: 'Virar o cartão de volta para a frente',
      salvar: 'Salvar contato',
      salvarMouse: 'Baixar contato',
      salvarCurto: 'Salvar',
      entrar: 'Entrar no site',
    },
  },
})
