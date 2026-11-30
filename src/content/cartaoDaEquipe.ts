/** Textos da página /cartao e dos cartões do time. O cadastro das pessoas fica em src/services/equipe.servidor.ts. */
export const cartaoDaEquipeConteudo = {
  seo: {
    titulo: 'Cartão do time | T.I.Sunami',
    descricao: 'Cartão de visita digital do time da T.I.Sunami.',
  },
  titulo: 'Cartão de visita do time da T.I.Sunami',
  gerarOutro: 'Gerar outro cartão',
  gerador: {
    carregando: 'Abrindo…',
    selo: 'Só para o time',
    titulo: 'Gere o seu cartão',
    descricao: 'Digite o código que você recebeu da T.I.Sunami.',
    campo: 'Código do cartão',
    caixa: 'Caractere',
    buscando: 'Gerando o seu cartão…',
    erro: 'Não achamos esse código. Confira e digite de novo.',
    voltar: 'Voltar ao meu cartão',
    diretor: {
      pergunta: 'Procura o cartão do diretor?',
      rotulo: 'Ver o cartão',
      href: '/cartaoceo',
    },
  },
  /** O cartão de cada pessoa: é o que aparece depois do código e o que abre pelo QR code. */
  cartao: {
    tituloDaTela: (nome: string, cargo: string) =>
      `Cartão de visita de ${nome}, ${cargo}, T.I.Sunami`,
    tituloDaPagina: (nome: string, cargo: string) =>
      `${nome} — ${cargo} · T.I.Sunami`,
    descricao: (nome: string) =>
      `Cartão de visita digital de ${nome}, da T.I.Sunami, consultoria de T.I. IA first.`,
    virar: (nome: string) => `Virar o cartão e ver os contatos de ${nome}`,
    codigoAlt: (nome: string) => `QR code que abre o cartão de ${nome}`,
    codigoLegenda: 'Aponte a câmera e leve este cartão',
    contatos: {
      site: { rotulo: 'Site', valor: 'tisunami.com' },
      telefone: { rotulo: 'Ligar' },
      mensagem: {
        rotulo: 'Mensagem',
        valor: 'Fale com a T.I.Sunami',
        href: '/#contato',
      },
    },
  },
}
