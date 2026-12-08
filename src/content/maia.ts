import { maiaTemplateDataSchema } from '@/templates/MaiaTemplate/MaiaTemplate.schema'

/** Área do time da Maia, em /maia. Fora dos buscadores. O parse valida no build. */
export const maiaConteudo = maiaTemplateDataSchema.parse({
  seo: {
    titulo: 'Maia · Área do time | T.I.Sunami',
    descricao:
      'Área do time para conversar com a Maia, especialista em Microsoft 365 e Copilot.',
  },
  marca: {
    nome: 'BotAí · T.I.Sunami',
    href: '/botai',
    rotulo: 'Voltar para a página do BotAí',
  },
  selo: 'Área do time',
  titulo: 'Converse com a Maia à vontade',
  descricao:
    'Entre com o e-mail e a senha que você recebeu e pergunte o quanto quiser sobre Microsoft 365, Copilot, GitHub Copilot, Azure, Copilot Studio e Power Platform.',
  bot: 'especialista-m365',
  tema: 'fluent',
  chat: {
    titulo: 'Maia, especialista em Microsoft 365 e Copilot',
    abrindo: 'Abrindo a conversa com a Maia…',
    dormindo: {
      titulo: 'A Maia está tomando um café',
      texto:
        'O servidor dela está voltando. A janela abre sozinha assim que ela acordar.',
    },
  },
  aviso:
    'Versão de teste. Não escreva senhas, dados pessoais ou informações sigilosas da empresa na conversa.',
})
