import { loginTemplateDataSchema } from '@/templates/LoginTemplate/LoginTemplate.schema'
import { paginaDoCartao } from './cartao'

/**
 * Conteúdo da área do time, em /login. Quem foi cadastrado no painel entra
 * com o nome e o código do cartão e usa tudo sem o limite do teste aberto.
 * O parse valida no build.
 */
export const loginConteudo = loginTemplateDataSchema.parse({
  seo: {
    titulo: 'Entrar | T.I.Sunami',
    descricao: 'Área do time da T.I.Sunami.',
  },
  titulo: 'Área do time da T.I.Sunami',
  ...paginaDoCartao,
  sair: 'Sair',
  origemDoContato: 'Área do time',
  chats: {
    maia: {
      bot: 'especialista-m365',
      tema: 'fluent',
      titulo: 'Maia, especialista em Microsoft 365',
    },
    marina: {
      bot: 'tisunami',
      tema: 'vidro',
      titulo: 'Marina, atendente da T.I.Sunami',
    },
  },
  area: {
    carregando: 'Abrindo…',
    falha: 'Não deu certo agora. Tente de novo em instantes.',
    login: {
      selo: 'Área do time',
      titulo: 'Entrar',
      descricao: 'Use o seu nome e o código do seu cartão.',
      nome: { rotulo: 'Seu nome', dica: 'Como está no seu cartão' },
      codigo: {
        rotulo: 'Código do cartão',
        dica: 'Letras e números do cartão',
      },
      acao: 'Entrar',
      ocupado: 'Conferindo…',
      erro: 'Nome ou código não conferem.',
    },
    dentro: {
      selo: 'Área do time',
      saudacao: 'Olá,',
      opcoes: [
        {
          id: 'maia',
          nome: 'Maia',
          descricao: 'Especialista em Microsoft 365 e Copilot',
        },
        { id: 'marina', nome: 'Marina', descricao: 'Atendente da T.I.Sunami' },
        {
          id: 'suite',
          nome: 'Suíte',
          descricao: 'Os aplicativos do negócio, de uso livre',
        },
        {
          id: 'dave',
          nome: 'Dave',
          descricao: 'Cria um assistente de WhatsApp',
        },
        {
          id: 'cartao',
          nome: 'Meu cartão',
          descricao: 'O seu cartão de visitas',
        },
      ],
      pessoa: 'Falar com a T.I.Sunami',
      cartao: {
        abrir: 'Abrir o cartão',
        descricao: 'O seu cartão de visitas, pronto para compartilhar.',
      },
      abrindo: 'Abrindo a conversa…',
      dormindo: {
        titulo: 'O motor está descansando agora.',
        texto: 'Ele volta em instantes; a janela tenta de novo sozinha.',
      },
      conversas: {
        titulo: 'Conversas',
        nova: 'Nova conversa',
        vazio: 'As suas conversas aparecem aqui para você continuar depois.',
        atual: 'aberta agora',
        trocarLado: 'Trocar de lado',
        mostrar: 'Conversas',
        esconder: 'Fechar a lista',
      },
    },
    erros: {
      nomeCurto: 'Escreva o seu nome.',
      nomeLongo: 'O nome está longo demais.',
      codigoCurto: 'Escreva o código do cartão.',
      codigoLongo: 'Confira o código do cartão.',
    },
  },
})
