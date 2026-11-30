import { painelTemplateDataSchema } from '@/templates/PainelTemplate/PainelTemplate.schema'
import { paginaDoCartao } from './cartao'

/** Conteúdo do painel, em /painel. O parse valida no build. */
export const painelConteudo = painelTemplateDataSchema.parse({
  seo: {
    titulo: 'Painel | T.I.Sunami',
    descricao: 'Painel da direção da T.I.Sunami.',
  },
  titulo: 'Painel da T.I.Sunami',
  ...paginaDoCartao,
  sair: 'Sair',
  painel: {
    carregando: 'Abrindo o painel…',
    falha: 'Não deu certo agora. Tente de novo em instantes.',
    primeiro: {
      selo: 'Primeiro acesso',
      titulo: 'Crie a sua entrada',
      descricao:
        'Este painel ainda não tem dono. Diga o seu nome e escolha uma senha: ela fica guardada e, a partir daqui, só entra quem souber.',
      nome: 'Seu nome',
      senha: 'Senha (8 caracteres ou mais)',
      acao: 'Guardar e entrar',
      ocupado: 'Guardando…',
    },
    login: {
      selo: 'Painel',
      titulo: 'Entrar',
      descricao: 'Digite a sua senha.',
      senha: 'Senha',
      acao: 'Entrar',
      ocupado: 'Conferindo…',
      erro: 'A senha não confere.',
    },
    dentro: {
      selo: 'Painel',
      saudacao: 'Olá,',
      novo: {
        titulo: 'Cadastrar no time',
        descricao:
          'O código do cartão é criado na hora, a partir do nome e do time.',
        nome: { rotulo: 'Nome completo', dica: 'Marcelo Mokrejs' },
        funcao: { rotulo: 'Função', dica: 'Novos negócios' },
        time: { rotulo: 'Time (opcional)', dica: 'Growth Vendas' },
        telefone: { rotulo: 'Telefone (opcional)', dica: '(11) 99999-9999' },
        acao: 'Cadastrar e gerar código',
        ocupado: 'Cadastrando…',
        pronto: 'Código criado:',
      },
      equipe: {
        titulo: 'Time cadastrado',
        vazio: 'Ninguém cadastrado ainda.',
        semTelefone: 'sem telefone',
        verCartao: 'Ver cartão',
        remover: 'Remover',
        confirmar: 'Confirmar remoção',
      },
    },
    erros: {
      nomeCurto: 'Escreva o nome completo.',
      nomeLongo: 'O nome passa do tamanho do cartão.',
      senhaCurta: 'A senha precisa de 8 caracteres ou mais.',
      senhaLonga: 'A senha está longa demais.',
      funcaoCurta: 'Escreva a função.',
      funcaoLonga: 'A função está longa demais.',
      timeLongo: 'O nome do time está longo demais.',
      telefoneInvalido: 'Confira o telefone, com o DDD.',
    },
  },
})
