/**
 * Cargos e times que aparecem no gerador de cartão, em /cartao.
 * Para mudar as opções, é só editar estas duas listas: o formulário, a
 * validação e o cartão leem daqui. O `id` vai dentro do link do cartão,
 * então não troque o id de uma opção que já foi usada; mude só o rótulo.
 */
export const cargosDaEquipe = [
  { id: 'frontend', rotulo: 'Frontend' },
  { id: 'backend', rotulo: 'Backend' },
  { id: 'fullstack', rotulo: 'Full stack' },
  { id: 'mobile', rotulo: 'Mobile' },
  { id: 'designer', rotulo: 'Designer' },
  { id: 'po', rotulo: 'P.O.' },
  { id: 'qa', rotulo: 'QA' },
  { id: 'comercial', rotulo: 'Comercial' },
] as const

export const timesDaEquipe = [
  { id: 'ti', rotulo: 'TI' },
  { id: 'design', rotulo: 'Design' },
  { id: 'produto', rotulo: 'Produto' },
  { id: 'comercial', rotulo: 'Comercial' },
] as const

/** Textos da página do gerador e dos cartões que saem dele. */
export const cartaoDaEquipeConteudo = {
  seo: {
    titulo: 'Gerador de cartão | T.I.Sunami',
    descricao: 'Gerador de cartão de visita digital do time da T.I.Sunami.',
  },
  titulo: 'Gerador de cartão de visita da T.I.Sunami',
  gerarOutro: 'Gerar outro cartão',
  gerador: {
    carregando: 'Abrindo o gerador…',
    inativo: {
      titulo: 'Gerador ainda fechado',
      descricao:
        'O gerador de cartões ainda não foi ativado. Fale com a direção da T.I.Sunami.',
    },
    portao: {
      selo: 'Só para o time',
      titulo: 'Gere o seu cartão',
      descricao:
        'Digite o código da equipe. Este navegador guarda a sua entrada.',
      campo: 'Código da equipe',
      acao: 'Entrar',
      entrando: 'Conferindo…',
      erro: 'O código não confere. Tente de novo.',
    },
    formulario: {
      selo: 'Cartão de visita',
      titulo: 'Gere o seu cartão',
      descricao: 'Quatro campos e o seu cartão fica pronto, com QR code.',
      campos: {
        nome: { rotulo: 'Nome completo', dica: 'Como aparece no cartão' },
        telefone: { rotulo: 'Telefone', dica: '(11) 99999-9999' },
        cargo: { rotulo: 'Cargo', dica: 'Escolha' },
        time: { rotulo: 'Time', dica: 'Escolha' },
      },
      acao: 'Gerar cartão',
      gerando: 'Gerando…',
      falha: 'Não deu para gerar o cartão agora. Tente de novo em instantes.',
      voltar: 'Voltar ao meu cartão',
      erros: {
        nomeCurto: 'Escreva o seu nome completo.',
        nomeLongo: 'O nome passa do tamanho do cartão (até 48 letras).',
        telefoneInvalido: 'Confira o telefone, com o DDD.',
        cargoInvalido: 'Escolha o cargo.',
        timeInvalido: 'Escolha o time.',
      },
    },
    diretor: {
      pergunta: 'Procura o cartão do diretor?',
      rotulo: 'Ver o cartão',
      href: '/cartaoceo',
    },
  },
  /** Página pública de um cartão gerado: é o que abre para quem aponta a câmera no QR code. */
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
    time: (rotulo: string) => `Time ${rotulo}`,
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
