import { ABRE_CONTATO } from '@/content/atalhos'
import { especialistaDataSchema } from '@/templates/BotaiTemplate/BotaiTemplate.schema'

/**
 * Aba do Especialista em Microsoft 365 e Copilot, na página do BotAí.
 *
 * Regras deste conteúdo:
 * - Toda pergunta e resposta de exemplo sai de uma receita conferida na
 *   documentação oficial da Microsoft (o código da receita está ao lado).
 * - Nenhum número inventado: benefício sem fonte é dito sem número.
 * - O Especialista responde em português; as versões em inglês e espanhol
 *   desta aba avisam isso.
 */

export const ACRONSOFT = 'https://acronsoft.com.br'
const FONTE_ATA =
  'https://support.microsoft.com/pt-br/teams/copilot/catch-up-on-meetings-with-microsoft-365-copilot-in-teams'

/** Português (padrão). */
export const especialistaConteudo = especialistaDataSchema.parse({
  abertura: {
    selo: 'Especialista Microsoft 365 e Copilot · com a Acronsoft',
    titulo: {
      antes: 'Um especialista em',
      palavras: [
        { texto: 'Microsoft 365 e Copilot', cor: '#2ff0de' },
        { texto: 'Excel', cor: '#33c481' },
        { texto: 'Word', cor: '#5b9bff' },
        { texto: 'Teams', cor: '#9ea2ff' },
        { texto: 'Outlook', cor: '#3fa9f5' },
        { texto: 'PowerPoint', cor: '#ff8a65' },
        { texto: 'OneDrive', cor: '#4fb3ff' },
        { texto: 'SharePoint', cor: '#3fc1c9' },
        { texto: 'OneNote', cor: '#c77dff' },
        { texto: 'Planner', cor: '#4fd1a5' },
        { texto: 'To Do', cor: '#6aa8ff' },
        { texto: 'Forms', cor: '#3ccfb4' },
        { texto: 'Loop', cor: '#a78bfa' },
        { texto: 'Clipchamp', cor: '#b18cff' },
        { texto: 'Power Automate', cor: '#5aa9ff' },
        { texto: 'Bookings', cor: '#2fc6b7' },
        { texto: 'Viva', cor: '#ff9e7a' },
        { texto: 'Defender', cor: '#6fb1ff' },
        { texto: 'Intune', cor: '#86b6ff' },
        { texto: 'Entra', cor: '#4fb6ff' },
      ],
      depois: 'na sua equipe, todo dia.',
    },
    apoio:
      'Pergunte como faria a um colega que sabe tudo de Word, Excel, Outlook, Teams e Copilot. A resposta vem em passos curtos, com o pedido pronto para colar no Copilot e o cuidado que importa.',
    acoes: [
      { rotulo: 'Testar a Maia agora', href: '#teste' },
      {
        rotulo: 'Ver o que ele faz por área',
        href: '#setores',
        variante: 'vidro',
      },
    ],
    garantias: [
      'Grátis para testar',
      'Dicas conferidas na Microsoft',
      'Em português simples',
    ],
    tela: {
      descricao:
        'Exemplo de conversa: uma pessoa do Financeiro pergunta ao Especialista como descobrir onde a empresa está gastando mais.',
      canais: [
        { nome: 'Geral' },
        { nome: 'Financeiro' },
        { nome: 'Especialista M365', ativo: true },
        { nome: 'Vendas' },
      ],
      titulo: 'Especialista M365',
      status: 'online',
      rotuloPedido: 'Pedido pronto para o Copilot',
      campo: 'Pergunte sobre Word, Excel, Teams...',
      // Receita FIN-EXL-01
      falas: [
        {
          de: 'pessoa',
          autor: 'Ana · Financeiro',
          texto:
            'Como descubro onde estamos gastando mais na planilha de despesas?',
        },
        {
          de: 'especialista',
          autor: 'Especialista',
          texto: 'Com o Copilot no Excel, em três passos:',
          passos: [
            'Formate as despesas como tabela e salve no OneDrive.',
            'Clique no Copilot, no canto do Excel.',
            'Cole o pedido abaixo e confira o gráfico.',
          ],
          pedido:
            'Mostre o gasto por categoria neste mês e no anterior e as 5 maiores despesas.',
        },
      ],
    },
    // Uma conversa por app do título (mesma ordem), cada uma de uma receita
    // conferida da biblioteca; null = a tela acima.
    telas: [
      null,
      {
        descricao:
          'Exemplo de conversa: um vendedor pergunta como ver o funil de vendas no Excel com o Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Marcos · Vendas',
            texto:
              'Como vejo quanto tenho em cada etapa do funil e os negócios parados?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Com o Copilot no Excel, em três passos:',
            passos: [
              'Uma linha por oportunidade: etapa, valor, data e vendedor.',
              'Selecione os dados e aperte Ctrl+T para virar tabela.',
              'Salve no OneDrive, abra o Copilot e cole o pedido.',
            ],
            pedido:
              'Mostre o valor total por etapa do funil e liste as oportunidades sem atualização há mais de 30 dias.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Jurídico pergunta como resumir um contrato longo com o Copilot no Word.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Paula · Jurídico',
            texto:
              'Recebi um contrato de 40 páginas. Como acho rápido os prazos e as multas?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Com o Copilot no Word, sem mexer no contrato:',
            passos: [
              'Abra o contrato no Word, salvo no OneDrive.',
              'Clique no Copilot e escolha o modo Somente chat.',
              'Cole o pedido e confira cada item na cláusula citada.',
            ],
            pedido:
              'Resuma este contrato em 10 linhas e faça uma tabela com prazos, multas, reajuste, rescisão e foro, com o número da cláusula.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém de Operações pergunta como ter a ata da reunião do Teams pronta com o Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · Operações',
            texto:
              'Ninguém quer fazer a ata das reuniões. O Teams faz sozinho?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Faz, com o Copilot no Teams:',
            passos: [
              'No começo da reunião, ligue a transcrição.',
              'Quando acabar, abra a aba Resumo da reunião.',
              'Peça a ata ao Copilot e revise antes de enviar.',
            ],
            pedido:
              'Faça a ata desta reunião com participantes, decisões, tarefas com responsável e prazo, e pontos em aberto.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém de Compras pergunta como resumir uma conversa longa de e-mail com o Copilot no Outlook.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rui · Compras',
            texto:
              'Uma conversa de e-mail tem 40 respostas. Como sei o que foi decidido?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Com o Copilot no Outlook, em segundos:',
            passos: [
              'Abra a conversa no Outlook.',
              'No topo, clique em Resumo por Copilot.',
              'Para mais detalhes, abra o painel do Copilot e cole o pedido.',
            ],
            pedido:
              'Resuma esta conversa em até 5 tópicos, separando decisões, pendências e o responsável por cada pendência.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: um diretor pergunta como transformar um relatório do Word em apresentação com o Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Bruno · Diretoria',
            texto:
              'Meu relatório está no Word e apresento amanhã. Dá para virar slides?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Dá, com o Copilot no PowerPoint:',
            passos: [
              'Salve o documento do Word no OneDrive.',
              'Abra uma apresentação nova no PowerPoint.',
              'No Copilot, crie a partir do arquivo e cole o pedido.',
            ],
            pedido:
              'Crie uma apresentação de cerca de 8 slides a partir de /Relatório, com um resumo no começo e pouco texto em cada slide.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Financeiro pergunta como salvar sozinho no OneDrive os anexos que chegam por e-mail.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Lia · Financeiro',
            texto:
              'Recebo notas fiscais por e-mail e salvo uma por uma. Dá para cair direto no OneDrive?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Dá, com um modelo pronto do Power Automate:',
            passos: [
              'Em Modelos, escolha salvar anexos do Office 365 no OneDrive.',
              'Filtre o remetente e o assunto, por exemplo "NF".',
              'Deixe de fora as imagens de assinatura e faça um teste.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Lia · Financeiro',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do RH pergunta como montar o site de boas-vindas com o modelo do SharePoint.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Renata · RH',
            texto:
              'Quero um site de boas-vindas para quem chega. Preciso montar do zero?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Não: o SharePoint tem um modelo pronto.',
            passos: [
              'Crie um site novo, de comunicação ou de equipe.',
              'Em Configurações, aplique o modelo de integração.',
              'Troque textos, links e contatos pelos da empresa.',
            ],
            pedido:
              'Escreva um texto curto e acolhedor de boas-vindas para o site de integração de novos funcionários, em até 120 palavras.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Administrativo pergunta como transformar anotações de reunião em resumo e tarefas com o Copilot no OneNote.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Juliana · Administrativo',
            texto:
              'Saí da reunião com anotações bagunçadas. Como viro isso em resumo e tarefas?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'O Copilot no OneNote organiza para você:',
            passos: [
              'Abra a página e selecione Copilot na Página Inicial.',
              'Peça o resumo e a lista de tarefas com prazos.',
              'Revise, selecione Copiar e cole na página.',
            ],
            pedido:
              'Resuma estas anotações em até 5 tópicos e liste as tarefas com responsável e prazo. Se faltar, escreva [A DEFINIR].',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém de Projetos pergunta como achar as tarefas atrasadas da equipe no Planner.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Tiago · Projetos',
            texto:
              'As tarefas combinadas na reunião se perdem. Como vejo o que está atrasado?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Com o Planner, em três passos:',
            passos: [
              'Cadastre cada tarefa com responsável e data.',
              'No Quadro, agrupe por Data de conclusão.',
              'Confira a coluna Atrasado e fale com cada responsável.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Tiago · Projetos',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Atendimento pergunta como ver no To Do as tarefas do Planner atribuídas a ela.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Júlia · Atendimento',
            texto:
              'Tenho tarefas do Planner em vários planos. Consigo ver tudo num lugar só?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Consegue, no Microsoft To Do:',
            passos: [
              'Abra o To Do com a conta da empresa.',
              'Vá em Configurações > Listas inteligentes.',
              'Ligue Atribuídas a mim: suas tarefas do Planner aparecem ali.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Júlia · Atendimento',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do RH pergunta como fazer a triagem de candidatos com o Microsoft Forms.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Renata · RH',
            texto:
              'Chegaram 200 candidatos. Como faço as mesmas perguntas para todos?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Com um questionário no Microsoft Forms:',
            passos: [
              'Crie um formulário e diga para que servem os dados.',
              'Use perguntas de escolha e ramificação para pular o que não se aplica.',
              'Em Coletar respostas, escolha Qualquer pessoa pode responder.',
            ],
            pedido:
              'Sugira 8 perguntas objetivas de múltipla escolha para a triagem da vaga de [cargo], só sobre os requisitos da vaga.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém de Operações pergunta como montar uma pauta que todos editam no Teams e no e-mail com o Loop.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rafael · Operações',
            texto:
              'Como faço uma pauta que todos editam no chat e no e-mail ao mesmo tempo?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Use um componente do Loop no Teams:',
            passos: [
              'No chat, selecione Componentes e escolha a lista.',
              'Envie: todos editam e veem as mudanças na hora.',
              'Use Copiar link para colar no e-mail do Outlook.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Rafael · Operações',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do RH pergunta como gravar a tela num vídeo curto de treinamento com o Clipchamp.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Camila · RH',
            texto:
              'Preciso ensinar um processo do sistema. Como gravo a tela num vídeo curto?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'O Clipchamp grava sua tela e edita:',
            passos: [
              'Em Gravar & criar, escolha Tela e câmera.',
              'Escolha a janela, grave e pare ao terminar.',
              'Corte, clique em Exportar e copie o link.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Camila · RH',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: um vendedor pergunta como receber no Teams, na hora, os leads do formulário.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Diego · Vendas',
            texto:
              'Os leads do formulário do site demoram a chegar ao vendedor. Tem jeito?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Tem: um fluxo do Power Automate avisa no Teams.',
            passos: [
              'Crie um fluxo com o gatilho do Forms para nova resposta.',
              'Adicione a ação Obter detalhes da resposta.',
              'Publique a mensagem no canal de vendas do Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Diego · Vendas',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Comercial pergunta como deixar o cliente marcar a demonstração sozinho no Bookings.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Ana · Comercial',
            texto:
              'Perco tempo trocando e-mail para marcar demonstração. O cliente pode marcar sozinho?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Pode, com o Bookings:',
            passos: [
              'Crie o serviço "Demonstração de 30 minutos".',
              'Ligue Adicionar reunião online para ter o link do Teams.',
              'Publique a página e mande o link ao cliente.',
            ],
            pedido:
              'Escreva uma descrição de até 50 palavras para o serviço "Demonstração de 30 minutos", em tom simples e convidativo.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Financeiro pergunta como reservar todo dia um horário de foco com o Viva Insights.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Juliana · Financeiro',
            texto:
              'Como reservo um horário por dia sem reunião e sem o Teams apitando?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Use o plano de foco do Viva Insights:',
            passos: [
              'No Teams, abra o Viva Insights, guia Bem-estar.',
              'Defina o plano de concentração diária e as horas.',
              'Ligue a opção de silenciar o Teams no horário.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Juliana · Financeiro',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém de Compras pergunta o que fazer com um e-mail suspeito e aprende a denunciar no Outlook.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carlos · Compras',
            texto: 'Chegou um boleto estranho no e-mail. Apago ou faço o quê?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Não clique em nada. Denuncie no Outlook:',
            passos: [
              'Selecione o e-mail suspeito na lista.',
              'Clique em Relatar e escolha Relatar phishing.',
              'Ele sai da caixa e vai para análise da segurança.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Carlos · Compras',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Comercial pergunta como usar o e-mail da empresa no celular pessoal com o Intune.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · Comercial',
            texto:
              'Quero ler o e-mail da empresa no meu celular. A empresa vai ver minhas fotos?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Não vê fotos, mensagens nem senhas. Veja:',
            passos: [
              'Instale o Portal da Empresa e entre com a conta do trabalho.',
              'Leia a tela de privacidade: ela mostra o que a TI vê.',
              'Ajuste o que for pedido e abra o Outlook e o Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Carla · Comercial',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
      {
        descricao:
          'Exemplo de conversa: alguém do Financeiro pergunta como trocar a senha esquecida sem chamar a TI.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rafael · Financeiro',
            texto:
              'Esqueci a senha do trabalho. Dá para trocar sem ligar para a TI?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Dá, se a empresa liberou. Prepare antes:',
            passos: [
              'Em mysignins, adicione o Microsoft Authenticator.',
              'No app, escolha conta corporativa e leia o código QR.',
              'Esqueceu? Clique em "Não consegue acessar sua conta?".',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Rafael · Financeiro',
            texto: 'Valeu! Vou testar agora.',
          },
        ],
      },
    ],
  },
  setores: {
    id: 'setores',
    selo: 'Para cada área da empresa',
    titulo: 'Uma ajuda que fala a língua de cada setor',
    descricao:
      'O Especialista conhece o dia a dia de quem está do outro lado: o RH que integra um novo funcionário, o vendedor com a proposta atrasada, a TI que precisa recuperar um arquivo. Veja perguntas que ele já responde.',
    rotuloPergunta: 'Pergunte assim',
    setores: [
      {
        icone: 'rh',
        nome: 'RH',
        resumo:
          'Vagas, entrevistas, integração de novos funcionários, férias e políticas.',
        // RH-AGT-40
        pergunta:
          'Como crio no Copilot um agente que responde sobre as políticas do RH?',
        detalhe:
          'Do anúncio da vaga às férias: modelos no Word, controles no Excel, entrevistas na agenda do Outlook e agentes do Copilot que respondem às dúvidas frequentes da equipe.',
      },
      {
        icone: 'vendas',
        nome: 'Vendas',
        resumo:
          'Propostas, funil, leads e preparação para a reunião com o cliente.',
        // VEN-WRD-12
        pergunta:
          'Como o Copilot monta uma proposta no Word a partir dos meus arquivos?',
        detalhe:
          'Propostas montadas a partir dos arquivos que você já tem, resumo do cliente antes da reunião, o funil acompanhado no Excel e e-mails de retorno escritos com o Copilot.',
      },
      {
        icone: 'financeiro',
        nome: 'Financeiro',
        resumo:
          'Despesas, reembolsos e conferência de planilhas sem passar a noite nelas.',
        // FIN-EXL-03
        pergunta:
          'Como peço ao Copilot para achar inconsistências nos dados importados?',
        detalhe:
          'Conferência de planilhas, fórmulas que travam, tabelas dinâmicas e importações com dados bagunçados. O Copilot ajuda a achar o que não bate; o Especialista mostra como pedir.',
      },
      {
        icone: 'ti',
        nome: 'TI',
        resumo: 'Arquivos recuperados, versões, permissões e o Teams em ordem.',
        // TI-SPO-02
        pergunta:
          'Esvaziaram a lixeira do SharePoint. Ainda dá para recuperar o arquivo?',
        detalhe:
          'Arquivos apagados ou sobrescritos, versões antigas, quem tem acesso a quê e o Teams organizado. Quando o caso exige um administrador, ele avisa logo no começo.',
      },
      {
        icone: 'almoxarifado',
        nome: 'Escritório e almoxarifado',
        resumo: 'Compras, cotações, aprovações, e-mail e agenda da equipe.',
        // CMP-EXL-01
        pergunta:
          'Como acho o menor preço da cotação no Excel, ignorando os zeros?',
        detalhe:
          'Cotações comparadas no Excel, pedidos de compra, aprovações, a caixa de e-mail em ordem e a agenda da equipe sem conflito.',
      },
      {
        icone: 'diretoria',
        nome: 'Diretoria',
        resumo: 'Status dos projetos, carga da equipe e contratos resumidos.',
        // GES-PLN-02
        pergunta:
          'Como vejo a carga de trabalho de cada pessoa da equipe no Planner?',
        detalhe:
          'Visão rápida dos projetos no Planner, a carga de cada pessoa, contratos longos resumidos e apresentações montadas com o Copilot no PowerPoint.',
      },
    ],
  },
  comoFunciona: {
    id: 'como-funciona-especialista',
    selo: 'Como funciona',
    titulo: 'Pergunte. Faça. E, se precisar, chame alguém.',
    formato: 'passos',
    itens: [
      {
        titulo: 'Pergunte do seu jeito',
        descricao:
          'No chat do site ou, na versão para a sua empresa, dentro do Teams. Em português, sem termo técnico.',
        detalhe:
          'Escreva a dúvida como contaria a um colega, do jeito que ela aparece no trabalho. Se faltar alguma informação, o Especialista pergunta antes de responder.',
      },
      {
        titulo: 'Receba o passo a passo',
        descricao:
          'Passos numerados, o pedido pronto para colar no Copilot e o aviso quando o recurso depende de licença ou da TI.',
        detalhe:
          'A resposta vem curta e na ordem em que você faz as coisas, com o pedido pronto para colar no Copilot. As receitas foram conferidas na documentação oficial da Microsoft.',
      },
      {
        titulo: 'Uma pessoa assume',
        descricao:
          'Quando a dúvida pede mais do que uma dica, uma pessoa da Acronsoft continua a conversa, em horário comercial.',
        detalhe:
          'Projetos maiores, como organizar arquivos e permissões ou treinar uma área inteira, ficam com a equipe da Acronsoft, em horário comercial.',
      },
    ],
    fluxo: {
      descricao:
        'Fluxo em quatro telas: a pessoa pergunta no chat, o Especialista responde em passos com o pedido pronto, o Copilot faz no Excel e, se precisar, uma pessoa da Acronsoft continua.',
      etapas: [
        {
          rotulo: 'Você pergunta',
          tela: {
            tipo: 'pergunta',
            autor: 'Ana · Financeiro',
            texto:
              'Como descubro onde estamos gastando mais na planilha de despesas?',
          },
        },
        {
          rotulo: 'Ele responde em passos',
          tela: {
            tipo: 'resposta',
            autor: 'Especialista',
            passos: [
              'Formate as despesas como tabela e salve no OneDrive.',
              'Clique no Copilot, no canto do Excel.',
              'Cole o pedido abaixo e confira o gráfico.',
            ],
            rotuloPedido: 'Pedido pronto para o Copilot',
            pedido: 'Mostre o gasto por categoria neste mês e no anterior.',
          },
        },
        {
          rotulo: 'O Copilot faz',
          tela: {
            tipo: 'app',
            app: 'Excel',
            pedido: 'Mostre o gasto por categoria neste mês e no anterior.',
            titulo: 'Gasto por categoria',
            itens: [
              {
                nome: 'Viagens',
                valor: 88,
              },
              {
                nome: 'Software',
                valor: 64,
              },
              {
                nome: 'Eventos',
                valor: 41,
              },
              {
                nome: 'Material',
                valor: 23,
              },
            ],
          },
        },
        {
          rotulo: 'Se precisar, alguém assume',
          tela: {
            tipo: 'pessoa',
            autor: 'Acronsoft',
            status: 'em horário comercial',
            texto:
              'Oi, Ana! Vamos montar com a sua equipe o controle de despesas do ano todo?',
          },
        },
      ],
    },
    nota: 'Nesta versão de teste, o Especialista responde até 10 perguntas por pessoa por dia.',
  },
  conversa: {
    id: 'exemplo',
    selo: 'Veja uma conversa',
    titulo: 'A ata da reunião, sem ninguém anotar',
    descricao:
      'Uma dúvida comum, respondida do jeito que o Especialista responde: o caminho, o pedido pronto e o cuidado antes de mandar para todo mundo.',
    fonte: {
      rotulo: 'Conferido na documentação oficial da Microsoft',
      href: FONTE_ATA,
    },
    chat: {
      titulo: 'Especialista M365',
      status: 'online',
      rotuloPedido: 'Pedido pronto para o Copilot',
      rotuloCuidado: 'Cuidado',
      descricao:
        'Exemplo de conversa sobre como fazer a ata de uma reunião do Teams com o Copilot.',
    },
    // Receita ESC-CPC-01
    app: {
      app: 'Teams',
      titulo: 'Resumo da reunião',
      itens: [
        {
          nome: 'Decisões anotadas',
        },
        {
          nome: 'Tarefas com responsável',
        },
        {
          nome: 'Próximos passos e prazos',
        },
      ],
    },
    falas: [
      {
        de: 'pessoa',
        texto:
          'Como faço a ata da reunião do Teams sem ninguém ficar anotando?',
      },
      {
        de: 'especialista',
        texto: 'O Copilot faz isso com você. É assim:',
        passos: [
          'No começo da reunião, ligue a transcrição e escolha o idioma falado.',
          'Quando acabar, abra a reunião no calendário ou no chat e vá à aba Resumo.',
          'No chat da reunião, peça a ata ao Copilot no formato da sua empresa.',
          'Revise e envie aos participantes.',
        ],
        pedido:
          'Faça a ata desta reunião com participantes, decisões, tarefas com responsável e prazo, e pontos em aberto.',
        cuidado:
          'Avise a todos que a transcrição está ligada. O resumo completo precisa do Microsoft 365 Copilot ou do Teams Premium. Confira prazos e responsáveis antes de enviar.',
      },
      {
        de: 'pessoa',
        texto: 'Ótimo! Dá para ensinar isso para a equipe toda?',
      },
      {
        de: 'especialista',
        texto:
          'Dá sim. A Acronsoft monta um treinamento para a sua equipe, por área. Quer falar com uma pessoa?',
        botao: 'Falar com a Acronsoft',
      },
    ],
  },
  beneficios: {
    id: 'beneficios',
    selo: 'O que muda na empresa',
    titulo: 'O Microsoft 365 que vocês já pagam, rendendo de verdade',
    rotuloExemplo: 'Na prática',
    formato: 'grade',
    itens: [
      {
        titulo: 'Menos tempo procurando',
        descricao:
          'A resposta certa em passos curtos, na hora da dúvida, em vez de vídeos longos e fóruns em inglês.',
        detalhe:
          'Em vez de abrir dez abas, a pessoa pergunta do jeito que fala e recebe só o caminho que importa. Se a pergunta vier vaga, o Especialista pergunta de volta antes de responder.',
        exemplo:
          '“Como compartilho esta planilha só com o financeiro?” volta em poucos passos numerados, para seguir com o arquivo aberto.',
      },
      {
        titulo: 'Copilot usado de verdade',
        descricao:
          'Cada resposta traz o pedido pronto para colar. A equipe aprende fazendo e o Copilot sai da gaveta.',
        detalhe:
          'Muita empresa paga o Copilot e ninguém sabe o que pedir a ele. Vendo o pedido pronto ao lado de cada resposta, a pessoa aprende como se pede, e logo passa a escrever os próprios.',
        exemplo:
          'Para a ata de uma reunião do Teams, vem junto o pedido pronto para colar no Copilot, já no formato de ata.',
      },
      {
        titulo: 'Um guia todo dia',
        descricao:
          'Do estagiário à diretoria, cada área tem a quem perguntar, sem esperar a TI ou um treinamento.',
        detalhe:
          'Abre no navegador, no computador ou no celular, sem marcar horário. Serve para a dúvida pequena do dia a dia, aquela que ninguém quer abrir chamado para perguntar.',
        exemplo:
          'O estagiário pergunta como fixar a primeira linha da planilha; a diretora, como ver a carga da equipe no Planner.',
      },
      {
        titulo: 'Dicas que não inventam',
        descricao:
          'As receitas são conferidas na documentação oficial da Microsoft e escritas em português simples.',
        detalhe:
          'Cada receita foi conferida nas páginas oficiais da Microsoft antes de entrar na base e reescrita em português simples. Quando a dúvida passa do que foi conferido, ele avisa e oferece chamar uma pessoa.',
      },
      {
        titulo: 'Avisa antes de você travar',
        descricao:
          'Quando o recurso depende de uma licença, de um administrador ou do celular, ele diz logo no começo.',
        detalhe:
          'O aviso vem antes dos passos, não no fim. Assim ninguém perde tempo seguindo um caminho que não vai funcionar no seu caso.',
        exemplo:
          'Se o recurso pede uma licença do Copilot que a pessoa não tem, a resposta começa dizendo isso.',
      },
      {
        titulo: 'Gente por trás',
        descricao:
          'Quando a dica não basta, a Acronsoft assume: treinamento, consultoria e suporte de quem vende Microsoft há anos.',
        detalhe:
          'O Especialista é a porta de entrada. Quando a dúvida vira projeto, como organizar arquivos e permissões ou treinar uma área inteira, a Acronsoft assume com gente de verdade, em horário comercial.',
      },
    ],
  },
  acronsoft: {
    id: 'acronsoft',
    selo: 'Quem está por trás',
    titulo: 'Acronsoft e T.I.Sunami, juntas na sua equipe',
    descricao:
      'O Especialista é feito com o BotAí, da T.I.Sunami, em parceria com a Acronsoft, revenda Microsoft desde 2002. Ele é a porta de entrada; atrás dele tem gente para levar a sua empresa mais longe.',
    ofertas: [
      {
        icone: 'treinamento',
        titulo: 'Treinamento',
        descricao:
          'Turmas por área para a equipe usar o Microsoft 365 e o Copilot no dia a dia.',
      },
      {
        icone: 'consultoria',
        titulo: 'Consultoria',
        descricao:
          'Licenças certas, segurança e um plano para o Copilot ser adotado de verdade.',
      },
      {
        icone: 'suporte',
        titulo: 'Suporte',
        descricao:
          'Uma pessoa para resolver quando a dúvida pede mais do que uma dica.',
      },
      {
        icone: 'software',
        titulo: 'Software sob medida',
        descricao:
          'Sistemas e automações feitos com a T.I.Sunami, ligados ao seu Microsoft 365.',
      },
    ],
    acao: {
      rotulo: 'Levar o Especialista para a minha equipe',
      href: ACRONSOFT,
      externo: true,
    },
    pessoa: {
      texto:
        'Precisa de uma pessoa? Alguém da Acronsoft assume a conversa no chat, em horário comercial.',
      rotulo: 'Falar com a Acronsoft',
      href: ACRONSOFT,
    },
    assinatura: 'Acronsoft × T.I.Sunami',
  },
  perguntas: {
    id: 'perguntas-especialista',
    selo: 'Dúvidas',
    titulo: 'Perguntas frequentes',
    itens: [
      {
        pergunta: 'Quanto custa para testar?',
        resposta:
          'Nada. Nesta versão de teste você faz até 10 perguntas por dia, sem cadastro. Para levar à sua equipe, fale com a Acronsoft.',
      },
      {
        pergunta: 'Preciso ter o Copilot?',
        resposta:
          'Não. Muitas dicas usam só o Microsoft 365 que a empresa já tem. Quando um recurso depende do Copilot ou de outra licença, o Especialista avisa.',
      },
      {
        pergunta: 'As respostas são confiáveis?',
        resposta:
          'As receitas são conferidas na documentação oficial da Microsoft. Mesmo assim, como em qualquer mudança importante, teste antes em uma cópia.',
      },
      {
        pergunta: 'Posso colocar dados da empresa na conversa?',
        resposta:
          'Na versão de teste, não. Não escreva senhas, dados pessoais ou informações sigilosas.',
      },
      {
        pergunta: 'Ele funciona dentro do Teams?',
        resposta:
          'A versão para empresas pode atender dentro do Teams. Esta, no site, é para você experimentar.',
      },
      {
        pergunta: 'E quando a dúvida for mais complicada?',
        resposta:
          'Peça para falar com uma pessoa: a Acronsoft continua a conversa em horário comercial.',
      },
    ],
  },
  faixa: {
    rotulo: 'Áreas e programas que o Especialista conhece',
    itens: [
      'RH',
      'Vendas',
      'Financeiro',
      'TI',
      'Diretoria',
      'Copilot',
      'Teams',
      'Excel',
      'Word',
      'Outlook',
      'SharePoint',
      'PowerPoint',
    ],
  },
  chamada: {
    id: 'comecar-especialista',
    selo: 'Teste grátis, agora',
    titulo: {
      antes: 'Pergunte agora. Ele responde',
      palavras: [
        'em passos curtos',
        'em minutos',
        'em seu idioma',
        'em português simples',
      ],
    },
    apoio:
      'Pergunte sobre o que trava o seu dia de trabalho e veja a resposta em passos curtos, com o pedido pronto para colar no Copilot.',
    acao: {
      rotulo: 'Fazer uma pergunta agora',
      href: '#teste',
    },
    chips: [
      'Word',
      'Excel',
      'Outlook',
      'Teams',
      'PowerPoint',
      'SharePoint',
      'OneDrive',
      'Planner',
      'Copilot',
      'RH',
      'Vendas',
      'Financeiro',
      'TI',
      'Diretoria',
    ],
    provas: [
      'Grátis para testar',
      'Dicas conferidas na Microsoft',
      'Em português simples',
    ],
  },
  topo: { rotulo: 'Testar a Maia', href: '#teste' },
  pessoa: { rotulo: 'Falar com uma pessoa', href: ABRE_CONTATO },
  teste: {
    id: 'teste',
    selo: 'Teste grátis · 10 perguntas por dia',
    titulo: 'Pergunte ao Especialista',
    descricao:
      'Faça uma pergunta de verdade do seu trabalho: um e-mail que você quer escrever melhor, uma planilha que não fecha, uma reunião que precisa de ata.',
    pontos: [
      'Até 10 perguntas por dia nesta versão de teste',
      'Passo a passo com pedido pronto para colar no Copilot',
      'Avisa quando o recurso depende de licença ou da TI',
      'Responde em português',
    ],
    chat: {
      bot: 'especialista-m365',
      tema: 'fluent',
      titulo: 'Chat com o Especialista em Microsoft 365 e Copilot',
      abrindo: 'Abrindo a conversa…',
      dormindo: {
        titulo: 'O Especialista está acordando',
        texto:
          'Volte em alguns minutos: a conversa abre aqui sozinha. Enquanto isso, a Acronsoft pode falar com você.',
      },
    },
    aviso:
      'Versão de teste. Não escreva dados pessoais, senhas ou informações sigilosas da empresa na conversa.',
    acao: {
      rotulo: 'Levar para a minha equipe com a Acronsoft',
      href: ACRONSOFT,
    },
  },
})

const pt = especialistaConteudo

/** English. The Specialist itself answers in Portuguese (said in the test box). */
export const especialistaConteudoEn = especialistaDataSchema.parse({
  abertura: {
    ...pt.abertura,
    selo: 'Microsoft 365 and Copilot Specialist · with Acronsoft',
    titulo: {
      antes: 'A specialist in',
      palavras: [
        { texto: 'Microsoft 365 and Copilot', cor: '#2ff0de' },
        { texto: 'Excel', cor: '#33c481' },
        { texto: 'Word', cor: '#5b9bff' },
        { texto: 'Teams', cor: '#9ea2ff' },
        { texto: 'Outlook', cor: '#3fa9f5' },
        { texto: 'PowerPoint', cor: '#ff8a65' },
        { texto: 'OneDrive', cor: '#4fb3ff' },
        { texto: 'SharePoint', cor: '#3fc1c9' },
        { texto: 'OneNote', cor: '#c77dff' },
        { texto: 'Planner', cor: '#4fd1a5' },
        { texto: 'To Do', cor: '#6aa8ff' },
        { texto: 'Forms', cor: '#3ccfb4' },
        { texto: 'Loop', cor: '#a78bfa' },
        { texto: 'Clipchamp', cor: '#b18cff' },
        { texto: 'Power Automate', cor: '#5aa9ff' },
        { texto: 'Bookings', cor: '#2fc6b7' },
        { texto: 'Viva', cor: '#ff9e7a' },
        { texto: 'Defender', cor: '#6fb1ff' },
        { texto: 'Intune', cor: '#86b6ff' },
        { texto: 'Entra', cor: '#4fb6ff' },
      ],
      depois: 'on your team, every day.',
    },
    apoio:
      'Ask the way you would ask a colleague who knows everything about Word, Excel, Outlook, Teams and Copilot. The answer comes in short steps, with a ready-made prompt to paste into Copilot and the one thing to watch out for.',
    acoes: [
      { rotulo: 'Try Maia now', href: '#teste' },
      {
        rotulo: 'See what it does by team',
        href: '#setores',
        variante: 'vidro',
      },
    ],
    garantias: [
      'Free to try',
      'Tips checked against Microsoft',
      'Plain language',
    ],
    tela: {
      ...pt.abertura.tela,
      descricao:
        'Sample conversation: someone from Finance asks the Specialist how to find where the company spends the most.',
      canais: [
        { nome: 'General' },
        { nome: 'Finance' },
        { nome: 'M365 Specialist', ativo: true },
        { nome: 'Sales' },
      ],
      titulo: 'M365 Specialist',
      rotuloPedido: 'Ready-made Copilot prompt',
      campo: 'Ask about Word, Excel, Teams...',
      falas: [
        {
          de: 'pessoa',
          autor: 'Ana · Finance',
          texto:
            'How do I find where we spend the most in the expenses spreadsheet?',
        },
        {
          de: 'especialista',
          autor: 'Specialist',
          texto: 'With Copilot in Excel, in three steps:',
          passos: [
            'Format the expenses as a table and save it to OneDrive.',
            'Click Copilot, in the corner of Excel.',
            'Paste the prompt below and check the chart.',
          ],
          pedido:
            'Show spending by category this month and last month, and the 5 largest expenses.',
        },
      ],
    },
    // Uma conversa por app do título (mesma ordem), cada uma de uma receita
    // conferida da biblioteca; null = a tela acima.
    telas: [
      null,
      {
        descricao:
          'Sample conversation: a salesperson asks how to see the sales funnel in Excel with Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Marcos · Sales',
            texto:
              'How do I see how much is in each stage of the funnel, and the stalled deals?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'With Copilot in Excel, in three steps:',
            passos: [
              'One row per opportunity: stage, value, date and seller.',
              'Select the data and press Ctrl+T to make it a table.',
              'Save it to OneDrive, open Copilot and paste the prompt.',
            ],
            pedido:
              'Show the total value per funnel stage and list the opportunities not updated in more than 30 days.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Legal asks how to summarize a long contract with Copilot in Word.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Paula · Legal',
            texto:
              'I got a 40-page contract. How do I quickly find the deadlines and penalties?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'With Copilot in Word, without touching the contract:',
            passos: [
              'Open the contract in Word, saved to OneDrive.',
              'Click Copilot and pick the chat-only mode.',
              'Paste the prompt and check each item in the cited clause.',
            ],
            pedido:
              'Summarize this contract in 10 lines and make a table of deadlines, penalties, price adjustment, termination and jurisdiction, with the clause number.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Operations asks how to get Teams meeting minutes ready with Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · Operations',
            texto: 'Nobody wants to take meeting minutes. Can Teams do it?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'It can, with Copilot in Teams:',
            passos: [
              'At the start of the meeting, turn on transcription.',
              'When it ends, open the meeting Recap tab.',
              'Ask Copilot for the minutes and review before sending.',
            ],
            pedido:
              'Write the minutes of this meeting with attendees, decisions, tasks with owner and deadline, and open points.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Purchasing asks how to summarize a long email thread with Copilot in Outlook.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rui · Purchasing',
            texto:
              'An email thread has 40 replies. How do I know what was decided?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'With Copilot in Outlook, in seconds:',
            passos: [
              'Open the thread in Outlook.',
              'At the top, click the Copilot summary.',
              'For more detail, open the Copilot pane and paste the prompt.',
            ],
            pedido:
              'Summarize this thread in up to 5 points, separating decisions, pending items and the owner of each pending item.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: a director asks how to turn a Word report into a presentation with Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Bruno · Board',
            texto:
              'My report is in Word and I present tomorrow. Can it become slides?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'It can, with Copilot in PowerPoint:',
            passos: [
              'Save the Word document to OneDrive.',
              'Open a new presentation in PowerPoint.',
              'In Copilot, create it from the file and paste the prompt.',
            ],
            pedido:
              'Create a presentation of about 8 slides from /Report, with a summary up front and little text on each slide.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Finance asks how to save email attachments to OneDrive automatically.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Lia · Finance',
            texto:
              'I get invoices by email and save them one by one. Can they go straight to OneDrive?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Yes, with a ready-made Power Automate template:',
            passos: [
              'In Templates, pick saving Office 365 attachments to OneDrive.',
              'Filter the sender and subject, for example "Invoice".',
              'Leave out signature images and run a test.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Lia · Finance',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from HR asks how to build the welcome site with the SharePoint template.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Renata · HR',
            texto:
              'I want a welcome site for new hires. Do I have to build it from scratch?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'No: SharePoint has a ready-made template.',
            passos: [
              'Create a new communication or team site.',
              'In Settings, apply the onboarding site template.',
              'Swap in your company texts, links and contacts.',
            ],
            pedido:
              'Write a short, warm welcome text for the new employee onboarding site, in up to 120 words.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Administration asks how to turn meeting notes into a summary and tasks with Copilot in OneNote.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Juliana · Administration',
            texto:
              'I left the meeting with messy notes. How do I turn them into a summary and tasks?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Copilot in OneNote can sort it out:',
            passos: [
              'Open the notes page and open the Copilot pane.',
              'Ask for a summary and a task list with due dates.',
              'Review it, copy it and paste it into the page.',
            ],
            pedido:
              'Summarize these notes in up to 5 bullet points and list the tasks with owner and due date. If missing, write [TBD].',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Projects asks how to find the team late tasks in Planner.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Tiago · Projects',
            texto:
              'Tasks agreed in meetings get lost. How do I see what is late?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'With Planner, in three steps:',
            passos: [
              'Add each task with an owner and a due date.',
              'In Board view, group by Due date.',
              'Check the Late column and talk to each owner.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Tiago · Projects',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Support asks how to see their Planner tasks in To Do.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Júlia · Support',
            texto:
              'I have Planner tasks in several plans. Can I see them all in one place?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'You can, in Microsoft To Do:',
            passos: [
              'Open To Do with your work account.',
              'Go to Settings > Smart lists.',
              'Turn on Assigned to me: your Planner tasks show up there.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Júlia · Support',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from HR asks how to screen applicants with Microsoft Forms.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Renata · HR',
            texto:
              'We got 200 applicants. How do I ask all of them the same questions?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'With a questionnaire in Microsoft Forms:',
            passos: [
              'Create a form and say what the data is for.',
              'Use choice questions and branching to skip what does not apply.',
              'In Collect responses, choose Anyone can respond.',
            ],
            pedido:
              'Suggest 8 objective multiple-choice screening questions for the [role] position, only about the job requirements.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Operations asks how to build an agenda everyone edits in Teams and email with Loop.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rafael · Operations',
            texto:
              'How do I make an agenda everyone can edit in chat and email at the same time?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Use a Loop component in Teams:',
            passos: [
              'In the chat box, insert a Loop checklist.',
              'Send it: everyone edits and sees changes live.',
              'Copy its link and paste it into an Outlook email.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Rafael · Operations',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from HR asks how to record a short training video of the screen with Clipchamp.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Camila · HR',
            texto:
              'I need to teach a process in our system. How do I record my screen as a short video?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Clipchamp records your screen and edits it:',
            passos: [
              'Open the record option, pick screen and camera.',
              'Choose the window, record, then stop sharing.',
              'Trim, export to OneDrive and copy the link.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Camila · HR',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: a salesperson asks how to get form leads in Teams right away.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Diego · Sales',
            texto:
              'Leads from the website form take too long to reach the seller. Any fix?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Yes: a Power Automate flow posts them in Teams.',
            passos: [
              'Create a flow with the Forms trigger for a new response.',
              'Add the Get response details action.',
              'Post the message in the sales channel in Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Diego · Sales',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Sales asks how to let clients book demos themselves in Bookings.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Ana · Sales',
            texto:
              'I waste time emailing back and forth to book demos. Can clients book on their own?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'They can, with Bookings:',
            passos: [
              'Create the "30-minute demo" service.',
              'Turn on Add online meeting to get the Teams link.',
              'Publish the page and send the link to the client.',
            ],
            pedido:
              'Write a description of up to 50 words for the "30-minute demo" service, in a simple, inviting tone.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Finance asks how to book daily focus time with Viva Insights.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Juliana · Finance',
            texto:
              'How do I block focus time every day without Teams pinging me?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Use the Viva Insights focus plan:',
            passos: [
              'In Teams, open the Viva Insights app.',
              'Set up the daily focus plan and pick your hours.',
              'Turn on muting Teams notifications in focus time.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Juliana · Finance',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Purchasing asks what to do with a suspicious email and learns to report it in Outlook.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carlos · Purchasing',
            texto: 'I got a strange invoice by email. Should I just delete it?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: "Don't click anything. Report it in Outlook:",
            passos: [
              'Select the suspicious email in the list.',
              'Use the built-in report button, choose phishing.',
              'It leaves your inbox and goes for security review.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Carlos · Purchasing',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Sales asks how to use work email on a personal phone with Intune.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · Sales',
            texto:
              'Can I read work email on my own phone? Will the company see my photos?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: "It can't see photos, texts or passwords:",
            passos: [
              'Install Company Portal, sign in with your work account.',
              'Read the privacy screen: it lists what IT can see.',
              'Fix the settings it asks for, then open Outlook and Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Carla · Sales',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
      {
        descricao:
          'Sample conversation: someone from Finance asks how to reset a forgotten password without calling IT.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rafael · Finance',
            texto:
              'I forgot my work password. Can I reset it without calling IT?',
          },
          {
            de: 'especialista',
            autor: 'Specialist',
            texto: 'Yes, if your company turned it on. First:',
            passos: [
              'At mysignins, add Microsoft Authenticator as a method.',
              'In the app, add a work account and scan the QR code.',
              'Forgot it? Use the account-recovery link on sign-in.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Rafael · Finance',
            texto: 'Thanks! Trying it now.',
          },
        ],
      },
    ],
  },
  setores: {
    ...pt.setores,
    selo: 'For every team in the company',
    titulo: 'Help that speaks each team’s language',
    descricao:
      'The Specialist knows the day-to-day on the other side: HR onboarding a new hire, a salesperson with a late proposal, IT trying to recover a file. Here are questions it already answers.',
    rotuloPergunta: 'Ask like this',
    setores: [
      {
        ...pt.setores.setores[0],
        nome: 'HR',
        resumo: 'Job openings, interviews, onboarding, time off and policies.',
        pergunta:
          'How do I create a Copilot agent that answers questions about HR policies?',
        detalhe:
          'From the job ad to holidays: Word templates, Excel trackers, interviews in the Outlook calendar and Copilot agents that answer the team’s frequent questions.',
      },
      {
        ...pt.setores.setores[1],
        nome: 'Sales',
        resumo:
          'Proposals, pipeline, leads and getting ready for the customer meeting.',
        pergunta:
          'How does Copilot build a proposal in Word from my own files?',
        detalhe:
          'Proposals built from the files you already have, a client summary before the meeting, the pipeline tracked in Excel and follow-up emails written with Copilot.',
      },
      {
        ...pt.setores.setores[2],
        nome: 'Finance',
        resumo:
          'Expenses, reimbursements and checking spreadsheets without staying up all night.',
        pergunta:
          'How do I ask Copilot to find inconsistencies in imported data?',
        detalhe:
          'Checking spreadsheets, formulas that break, pivot tables and messy imported data. Copilot helps find what doesn’t add up; the Specialist shows how to ask.',
      },
      {
        ...pt.setores.setores[3],
        nome: 'IT',
        resumo: 'Recovered files, versions, permissions and a tidy Teams.',
        pergunta:
          'Someone emptied the SharePoint recycle bin. Can I still get the file back?',
        detalhe:
          'Deleted or overwritten files, older versions, who has access to what and a tidy Teams. When it takes an administrator, it says so right at the start.',
      },
      {
        ...pt.setores.setores[4],
        nome: 'Office and purchasing',
        resumo: 'Purchases, quotes, approvals, email and the team calendar.',
        pergunta: 'How do I find the lowest quote in Excel, ignoring zeros?',
        detalhe:
          'Quotes compared in Excel, purchase orders, approvals, an organised inbox and a team calendar without clashes.',
      },
      {
        ...pt.setores.setores[5],
        nome: 'Leadership',
        resumo: 'Project status, team workload and contracts in summary.',
        pergunta: 'How do I see each person’s workload in Planner?',
        detalhe:
          'A quick view of projects in Planner, each person’s workload, long contracts summarised and presentations built with Copilot in PowerPoint.',
      },
    ],
  },
  comoFunciona: {
    ...pt.comoFunciona,
    selo: 'How it works',
    titulo: 'Ask. Do it. And call someone if you need to.',
    formato: 'passos',
    itens: [
      {
        ...pt.comoFunciona.itens[0],
        titulo: 'Ask your way',
        descricao:
          'In the website chat or, in the version for your company, inside Teams. No jargon needed.',
        detalhe:
          'Write the question the way you would tell a colleague, as it shows up at work. If something is missing, the Specialist asks before answering.',
      },
      {
        ...pt.comoFunciona.itens[1],
        titulo: 'Get the steps',
        descricao:
          'Numbered steps, a prompt ready to paste into Copilot and a heads-up when a feature depends on a license or on IT.',
        detalhe:
          'The answer is short and in the order you do things, with a prompt ready to paste into Copilot. The recipes were checked against Microsoft’s official documentation.',
      },
      {
        ...pt.comoFunciona.itens[2],
        titulo: 'A person takes over',
        descricao:
          'When the question needs more than a tip, someone from Acronsoft continues the conversation during business hours.',
        detalhe:
          'Bigger projects, like organising files and permissions or training a whole team, go to the Acronsoft team, during business hours.',
      },
    ],
    fluxo: {
      descricao:
        'Four-screen flow: the person asks in the chat, the Specialist answers in steps with a ready prompt, Copilot does it in Excel and, if needed, someone from Acronsoft takes over.',
      etapas: [
        {
          rotulo: 'You ask',
          tela: {
            tipo: 'pergunta',
            autor: 'Ana · Finance',
            texto:
              'How do I find where we spend the most in the expenses spreadsheet?',
          },
        },
        {
          rotulo: 'It answers in steps',
          tela: {
            tipo: 'resposta',
            autor: 'Specialist',
            passos: [
              'Format the expenses as a table and save it to OneDrive.',
              'Click Copilot, in the corner of Excel.',
              'Paste the prompt below and check the chart.',
            ],
            rotuloPedido: 'Prompt ready for Copilot',
            pedido: 'Show spending by category this month and last month.',
          },
        },
        {
          rotulo: 'Copilot does it',
          tela: {
            tipo: 'app',
            app: 'Excel',
            pedido: 'Show spending by category this month and last month.',
            titulo: 'Spending by category',
            itens: [
              {
                nome: 'Travel',
                valor: 88,
              },
              {
                nome: 'Software',
                valor: 64,
              },
              {
                nome: 'Events',
                valor: 41,
              },
              {
                nome: 'Supplies',
                valor: 23,
              },
            ],
          },
        },
        {
          rotulo: 'If needed, a person steps in',
          tela: {
            tipo: 'pessoa',
            autor: 'Acronsoft',
            status: 'during business hours',
            texto:
              'Hi, Ana! Shall we set up the full-year expense tracking with your team?',
          },
        },
      ],
    },
    nota: 'In this test version, the Specialist answers up to 10 questions per person per day.',
  },
  conversa: {
    ...pt.conversa,
    selo: 'See a conversation',
    titulo: 'Meeting notes, with nobody taking notes',
    descricao:
      'A common question, answered the way the Specialist answers: the path, the ready-made prompt and the thing to check before sending it to everyone.',
    fonte: {
      rotulo: 'Checked against Microsoft’s official documentation',
      href: 'https://support.microsoft.com/en-us/teams/copilot/catch-up-on-meetings-with-microsoft-365-copilot-in-teams',
    },
    chat: {
      ...pt.conversa.chat,
      titulo: 'M365 Specialist',
      rotuloPedido: 'Ready-made Copilot prompt',
      rotuloCuidado: 'Watch out',
      descricao:
        'Sample conversation about writing Teams meeting notes with Copilot.',
    },
    app: {
      app: 'Teams',
      titulo: 'Meeting recap',
      itens: [
        {
          nome: 'Decisions written down',
        },
        {
          nome: 'Tasks with an owner',
        },
        {
          nome: 'Next steps and dates',
        },
      ],
    },
    falas: [
      {
        de: 'pessoa',
        texto: 'How do I get notes from a Teams meeting without anyone typing?',
      },
      {
        de: 'especialista',
        texto: 'Copilot does it with you. Here is how:',
        passos: [
          'When the meeting starts, turn on transcription and pick the spoken language.',
          'When it ends, open the meeting in your calendar or chat and go to the Recap tab.',
          'In the meeting chat, ask Copilot for notes in your company’s format.',
          'Review them and send them to the attendees.',
        ],
        pedido:
          'Write the notes for this meeting with attendees, decisions, tasks with owner and due date, and open points.',
        cuidado:
          'Tell everyone transcription is on. The full recap needs Microsoft 365 Copilot or Teams Premium. Check dates and owners before sending.',
      },
      { de: 'pessoa', texto: 'Great! Can the whole team learn this?' },
      {
        de: 'especialista',
        texto:
          'Yes. Acronsoft can run a training for your team, by area. Want to talk to a person?',
        botao: 'Talk to Acronsoft',
      },
    ],
  },
  beneficios: {
    ...pt.beneficios,
    selo: 'What changes in the company',
    titulo: 'The Microsoft 365 you already pay for, really paying off',
    rotuloExemplo: 'In practice',
    itens: [
      {
        titulo: 'Less time searching',
        descricao:
          'The right answer in short steps, right when the question comes up, instead of long videos and forums.',
        detalhe:
          'Instead of opening ten tabs, people ask the way they talk and get only the path that matters. If the question is vague, the Specialist asks back before answering.',
        exemplo:
          '“How do I share this spreadsheet with finance only?” comes back as a few numbered steps to follow with the file open.',
      },
      {
        titulo: 'Copilot actually used',
        descricao:
          'Every answer brings a prompt ready to paste. The team learns by doing and Copilot stops gathering dust.',
        detalhe:
          'Many companies pay for Copilot and nobody knows what to ask it. Seeing the ready-made prompt next to each answer, people learn how to ask, and soon write their own.',
        exemplo:
          'For the minutes of a Teams meeting, you also get the prompt to paste into Copilot, already in minutes format.',
      },
      {
        titulo: 'A guide every day',
        descricao:
          'From interns to leadership, every team has someone to ask, without waiting for IT or a training.',
        detalhe:
          'It opens in the browser, on a computer or a phone, with no appointment. It is for the small everyday question nobody wants to open a ticket for.',
        exemplo:
          'The intern asks how to freeze the top row of a spreadsheet; the director, how to see the team’s workload in Planner.',
      },
      {
        titulo: 'Tips that don’t make things up',
        descricao:
          'The recipes are checked against Microsoft’s official documentation and written in plain language.',
        detalhe:
          'Every recipe was checked against Microsoft’s official pages before entering the base and rewritten in plain language. When a question goes beyond what was checked, it says so and offers to call a person.',
      },
      {
        titulo: 'Warns you before you get stuck',
        descricao:
          'When a feature depends on a license, an admin or the phone app, it tells you right away.',
        detalhe:
          'The warning comes before the steps, not at the end. That way nobody wastes time following a path that won’t work in their case.',
        exemplo:
          'If the feature needs a Copilot licence the person doesn’t have, the answer starts by saying so.',
      },
      {
        titulo: 'People behind it',
        descricao:
          'When a tip is not enough, Acronsoft takes over: training, consulting and support from a long-time Microsoft partner.',
        detalhe:
          'The Specialist is the way in. When a question turns into a project, like organising files and permissions or training a whole team, Acronsoft takes over with real people, during business hours.',
      },
    ],
  },
  acronsoft: {
    ...pt.acronsoft,
    selo: 'Who is behind it',
    titulo: 'Acronsoft and T.I.Sunami, together on your team',
    descricao:
      'The Specialist is built with BotAí, by T.I.Sunami, together with Acronsoft, a Microsoft reseller since 2002. It is the front door; behind it there are people to take your company further.',
    ofertas: [
      {
        ...pt.acronsoft.ofertas[0],
        titulo: 'Training',
        descricao:
          'Classes by team so people use Microsoft 365 and Copilot every day.',
      },
      {
        ...pt.acronsoft.ofertas[1],
        titulo: 'Consulting',
        descricao:
          'The right licenses, security and a plan to make Copilot stick.',
      },
      {
        ...pt.acronsoft.ofertas[2],
        titulo: 'Support',
        descricao:
          'A person to solve it when a question needs more than a tip.',
      },
      {
        ...pt.acronsoft.ofertas[3],
        titulo: 'Custom software',
        descricao:
          'Systems and automations built with T.I.Sunami, connected to your Microsoft 365.',
      },
    ],
    acao: { ...pt.acronsoft.acao, rotulo: 'Bring the Specialist to my team' },
    pessoa: {
      texto:
        'Need a person? Someone from Acronsoft takes over the chat during business hours (Brazil).',
      rotulo: 'Talk to Acronsoft',
      href: ACRONSOFT,
    },
  },
  perguntas: {
    ...pt.perguntas,
    selo: 'Questions',
    titulo: 'Frequently asked questions',
    itens: [
      {
        pergunta: 'How much does it cost to try?',
        resposta:
          'Nothing. In this test version you can ask up to 10 questions a day, no sign-up. To bring it to your team, talk to Acronsoft.',
      },
      {
        pergunta: 'Do I need Copilot?',
        resposta:
          'No. Many tips use only the Microsoft 365 your company already has. When a feature depends on Copilot or another license, the Specialist tells you.',
      },
      {
        pergunta: 'Can I trust the answers?',
        resposta:
          'The recipes are checked against Microsoft’s official documentation. Still, as with any important change, try it on a copy first.',
      },
      {
        pergunta: 'Can I share company data in the chat?',
        resposta:
          'Not in the test version. Do not type passwords, personal data or confidential information.',
      },
      {
        pergunta: 'Does it work inside Teams?',
        resposta:
          'The version for companies can answer inside Teams. This one, on the website, is for you to try it out.',
      },
      {
        pergunta: 'Which language does it answer in?',
        resposta:
          'In Portuguese, for now. It understands questions in other languages, but answers in Portuguese.',
      },
    ],
  },
  faixa: {
    rotulo: 'Teams and apps the Specialist knows',
    itens: [
      'HR',
      'Sales',
      'Finance',
      'IT',
      'Leadership',
      'Copilot',
      'Teams',
      'Excel',
      'Word',
      'Outlook',
      'SharePoint',
      'PowerPoint',
    ],
  },
  chamada: {
    id: 'comecar-especialista',
    selo: 'Free test, right now',
    titulo: {
      antes: 'Ask now. It answers',
      palavras: [
        'in short steps',
        'in minutes',
        'in your language',
        'in plain words',
      ],
    },
    apoio:
      'Ask about whatever slows down your workday and get the answer in short steps, with a prompt ready to paste into Copilot.',
    acao: {
      rotulo: 'Ask a question now',
      href: '#teste',
    },
    chips: [
      'Word',
      'Excel',
      'Outlook',
      'Teams',
      'PowerPoint',
      'SharePoint',
      'OneDrive',
      'Planner',
      'Copilot',
      'HR',
      'Sales',
      'Finance',
      'IT',
      'Leadership',
    ],
    provas: ['Free to try', 'Tips checked against Microsoft', 'Plain language'],
  },
  topo: { rotulo: 'Try Maia', href: '#teste' },
  pessoa: { rotulo: 'Talk to a person', href: ABRE_CONTATO },
  teste: {
    ...pt.teste,
    selo: 'Free test · 10 questions a day',
    titulo: 'Ask the Specialist',
    descricao:
      'Ask a real question from your work: an email you want to write better, a spreadsheet that doesn’t add up, a meeting that needs notes.',
    pontos: [
      'Up to 10 questions a day in this test version',
      'Step by step with a prompt ready to paste into Copilot',
      'Tells you when a feature depends on a license or on IT',
      'Answers in Portuguese for now',
    ],
    chat: {
      ...pt.teste.chat,
      titulo: 'Chat with the Microsoft 365 and Copilot Specialist',
      abrindo: 'Opening the chat…',
      dormindo: {
        titulo: 'The Specialist is waking up',
        texto:
          'Come back in a few minutes: the chat opens here on its own. Meanwhile, Acronsoft can talk to you.',
      },
    },
    aviso:
      'Test version. Do not type personal data, passwords or confidential company information.',
    acao: { ...pt.teste.acao, rotulo: 'Bring it to my team with Acronsoft' },
  },
})

/** Español. El Especialista responde en portugués (se avisa en la prueba). */
export const especialistaConteudoEs = especialistaDataSchema.parse({
  abertura: {
    ...pt.abertura,
    selo: 'Especialista en Microsoft 365 y Copilot · con Acronsoft',
    titulo: {
      antes: 'Un especialista en',
      palavras: [
        { texto: 'Microsoft 365 y Copilot', cor: '#2ff0de' },
        { texto: 'Excel', cor: '#33c481' },
        { texto: 'Word', cor: '#5b9bff' },
        { texto: 'Teams', cor: '#9ea2ff' },
        { texto: 'Outlook', cor: '#3fa9f5' },
        { texto: 'PowerPoint', cor: '#ff8a65' },
        { texto: 'OneDrive', cor: '#4fb3ff' },
        { texto: 'SharePoint', cor: '#3fc1c9' },
        { texto: 'OneNote', cor: '#c77dff' },
        { texto: 'Planner', cor: '#4fd1a5' },
        { texto: 'To Do', cor: '#6aa8ff' },
        { texto: 'Forms', cor: '#3ccfb4' },
        { texto: 'Loop', cor: '#a78bfa' },
        { texto: 'Clipchamp', cor: '#b18cff' },
        { texto: 'Power Automate', cor: '#5aa9ff' },
        { texto: 'Bookings', cor: '#2fc6b7' },
        { texto: 'Viva', cor: '#ff9e7a' },
        { texto: 'Defender', cor: '#6fb1ff' },
        { texto: 'Intune', cor: '#86b6ff' },
        { texto: 'Entra', cor: '#4fb6ff' },
      ],
      depois: 'en tu equipo, todos los días.',
    },
    apoio:
      'Pregunta como le preguntarías a un colega que sabe todo de Word, Excel, Outlook, Teams y Copilot. La respuesta llega en pasos cortos, con la instrucción lista para pegar en Copilot y el cuidado que importa.',
    acoes: [
      { rotulo: 'Probar a Maia ahora', href: '#teste' },
      { rotulo: 'Ver qué hace por área', href: '#setores', variante: 'vidro' },
    ],
    garantias: [
      'Gratis para probar',
      'Consejos verificados en Microsoft',
      'En lenguaje simple',
    ],
    tela: {
      ...pt.abertura.tela,
      descricao:
        'Ejemplo de conversación: alguien de Finanzas le pregunta al Especialista cómo descubrir dónde la empresa gasta más.',
      canais: [
        { nome: 'General' },
        { nome: 'Finanzas' },
        { nome: 'Especialista M365', ativo: true },
        { nome: 'Ventas' },
      ],
      rotuloPedido: 'Instrucción lista para Copilot',
      campo: 'Pregunta sobre Word, Excel, Teams...',
      falas: [
        {
          de: 'pessoa',
          autor: 'Ana · Finanzas',
          texto: '¿Cómo descubro dónde gastamos más en la hoja de gastos?',
        },
        {
          de: 'especialista',
          autor: 'Especialista',
          texto: 'Con Copilot en Excel, en tres pasos:',
          passos: [
            'Da formato de tabla a los gastos y guárdalos en OneDrive.',
            'Haz clic en Copilot, en la esquina de Excel.',
            'Pega la instrucción de abajo y revisa el gráfico.',
          ],
          pedido:
            'Muestra el gasto por categoría este mes y el anterior, y los 5 gastos más grandes.',
        },
      ],
    },
    // Uma conversa por app do título (mesma ordem), cada uma de uma receita
    // conferida da biblioteca; null = a tela acima.
    telas: [
      null,
      {
        descricao:
          'Ejemplo de conversación: un vendedor pregunta cómo ver el embudo de ventas en Excel con Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Marcos · Ventas',
            texto:
              '¿Cómo veo cuánto hay en cada etapa del embudo y los negocios parados?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Con Copilot en Excel, en tres pasos:',
            passos: [
              'Una fila por oportunidad: etapa, valor, fecha y vendedor.',
              'Selecciona los datos y presiona Ctrl+T para hacer una tabla.',
              'Guárdalo en OneDrive, abre Copilot y pega la instrucción.',
            ],
            pedido:
              'Muestra el valor total por etapa del embudo y lista las oportunidades sin actualizar hace más de 30 días.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Legal pregunta cómo resumir un contrato largo con Copilot en Word.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Paula · Legal',
            texto:
              'Recibí un contrato de 40 páginas. ¿Cómo encuentro rápido los plazos y las multas?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Con Copilot en Word, sin tocar el contrato:',
            passos: [
              'Abre el contrato en Word, guardado en OneDrive.',
              'Haz clic en Copilot y elige el modo solo chat.',
              'Pega la instrucción y revisa cada punto en la cláusula citada.',
            ],
            pedido:
              'Resume este contrato en 10 líneas y haz una tabla con plazos, multas, reajuste, rescisión y jurisdicción, con el número de cláusula.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Operaciones pregunta cómo tener lista el acta de la reunión de Teams con Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · Operaciones',
            texto:
              'Nadie quiere hacer el acta de las reuniones. ¿Teams lo hace solo?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí, con Copilot en Teams:',
            passos: [
              'Al empezar la reunión, activa la transcripción.',
              'Al terminar, abre la pestaña Resumen de la reunión.',
              'Pide el acta a Copilot y revísala antes de enviar.',
            ],
            pedido:
              'Haz el acta de esta reunión con participantes, decisiones, tareas con responsable y plazo, y puntos abiertos.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Compras pregunta cómo resumir una conversación larga de correo con Copilot en Outlook.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rui · Compras',
            texto:
              'Una conversación de correo tiene 40 respuestas. ¿Cómo sé qué se decidió?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Con Copilot en Outlook, en segundos:',
            passos: [
              'Abre la conversación en Outlook.',
              'Arriba, haz clic en el resumen de Copilot.',
              'Para más detalle, abre el panel de Copilot y pega la instrucción.',
            ],
            pedido:
              'Resume esta conversación en hasta 5 puntos, separando decisiones, pendientes y el responsable de cada pendiente.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: un director pregunta cómo convertir un informe de Word en presentación con Copilot.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Bruno · Dirección',
            texto:
              'Mi informe está en Word y presento mañana. ¿Se puede convertir en diapositivas?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí, con Copilot en PowerPoint:',
            passos: [
              'Guarda el documento de Word en OneDrive.',
              'Abre una presentación nueva en PowerPoint.',
              'En Copilot, créala a partir del archivo y pega la instrucción.',
            ],
            pedido:
              'Crea una presentación de unas 8 diapositivas a partir de /Informe, con un resumen al inicio y poco texto en cada una.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Finanzas pregunta cómo guardar solos en OneDrive los adjuntos que llegan por correo.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Lia · Finanzas',
            texto:
              'Recibo facturas por correo y las guardo una por una. ¿Pueden ir directo a OneDrive?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí, con una plantilla lista de Power Automate:',
            passos: [
              'En Plantillas, elige guardar adjuntos de Office 365 en OneDrive.',
              'Filtra el remitente y el asunto, por ejemplo "Factura".',
              'Deja fuera las imágenes de firma y haz una prueba.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Lia · Finanzas',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de RR. HH. pregunta cómo armar el sitio de bienvenida con la plantilla de SharePoint.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Renata · RR. HH.',
            texto:
              'Quiero un sitio de bienvenida para quien llega. ¿Tengo que armarlo desde cero?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'No: SharePoint tiene una plantilla lista.',
            passos: [
              'Crea un sitio nuevo, de comunicación o de equipo.',
              'En Configuración, aplica la plantilla de incorporación.',
              'Cambia textos, enlaces y contactos por los de tu empresa.',
            ],
            pedido:
              'Escribe un texto corto y acogedor de bienvenida para el sitio de incorporación de nuevos empleados, en hasta 120 palabras.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Administración pregunta cómo convertir notas de reunión en resumen y tareas con Copilot en OneNote.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Juliana · Administración',
            texto:
              'Salí de la reunión con notas desordenadas. ¿Cómo las convierto en resumen y tareas?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Copilot en OneNote lo ordena por ti:',
            passos: [
              'Abre la página de notas y el panel de Copilot.',
              'Pide un resumen y una lista de tareas con fechas.',
              'Revisa, copia y pega el resultado en la página.',
            ],
            pedido:
              'Resume estas notas en hasta 5 puntos y enumera las tareas con responsable y fecha. Si falta, escribe [POR DEFINIR].',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Proyectos pregunta cómo encontrar las tareas atrasadas del equipo en Planner.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Tiago · Proyectos',
            texto:
              'Las tareas acordadas en la reunión se pierden. ¿Cómo veo lo que está atrasado?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Con Planner, en tres pasos:',
            passos: [
              'Registra cada tarea con responsable y fecha.',
              'En el Tablero, agrupa por Fecha de vencimiento.',
              'Revisa la columna de atrasadas y habla con cada responsable.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Tiago · Proyectos',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Atención pregunta cómo ver en To Do sus tareas de Planner.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Júlia · Atención',
            texto:
              'Tengo tareas de Planner en varios planes. ¿Puedo verlas todas en un solo lugar?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí, en Microsoft To Do:',
            passos: [
              'Abre To Do con la cuenta de la empresa.',
              'Ve a Configuración > Listas inteligentes.',
              'Activa Asignadas a mí: ahí aparecen tus tareas de Planner.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Júlia · Atención',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de RR. HH. pregunta cómo filtrar candidatos con Microsoft Forms.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Renata · RR. HH.',
            texto:
              'Llegaron 200 candidatos. ¿Cómo les hago las mismas preguntas a todos?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Con un cuestionario en Microsoft Forms:',
            passos: [
              'Crea un formulario y explica para qué son los datos.',
              'Usa preguntas de opción y bifurcación para saltar lo que no aplica.',
              'En Recopilar respuestas, elige que cualquiera pueda responder.',
            ],
            pedido:
              'Sugiere 8 preguntas objetivas de opción múltiple para la selección del puesto de [cargo], solo sobre los requisitos del puesto.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Operaciones pregunta cómo armar una agenda que todos editen en Teams y en el correo con Loop.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rafael · Operaciones',
            texto:
              '¿Cómo hago una agenda que todos editen en el chat y en el correo a la vez?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Usa un componente de Loop en Teams:',
            passos: [
              'En el chat, inserta una lista de Loop.',
              'Envíala: todos editan y ven cambios al instante.',
              'Copia su enlace y pégalo en un correo de Outlook.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Rafael · Operaciones',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de RR. HH. pregunta cómo grabar la pantalla en un video corto de capacitación con Clipchamp.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Camila · RR. HH.',
            texto:
              'Necesito enseñar un proceso del sistema. ¿Cómo grabo la pantalla en un video corto?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Clipchamp graba tu pantalla y la edita:',
            passos: [
              'Abre la opción de grabar y elige pantalla y cámara.',
              'Elige la ventana, graba y detén al terminar.',
              'Recorta, exporta a OneDrive y copia el enlace.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Camila · RR. HH.',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: un vendedor pregunta cómo recibir en Teams, al instante, los leads del formulario.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Diego · Ventas',
            texto:
              'Los leads del formulario del sitio tardan en llegar al vendedor. ¿Hay solución?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí: un flujo de Power Automate avisa en Teams.',
            passos: [
              'Crea un flujo con el desencadenador de Forms para nueva respuesta.',
              'Agrega la acción para obtener los detalles de la respuesta.',
              'Publica el mensaje en el canal de ventas de Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Diego · Ventas',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Comercial pregunta cómo dejar que el cliente agende la demostración solo en Bookings.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Ana · Comercial',
            texto:
              'Pierdo tiempo con correos para agendar demostraciones. ¿El cliente puede agendar solo?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí, con Bookings:',
            passos: [
              'Crea el servicio "Demostración de 30 minutos".',
              'Activa la reunión en línea para tener el enlace de Teams.',
              'Publica la página y envía el enlace al cliente.',
            ],
            pedido:
              'Escribe una descripción de hasta 50 palabras para el servicio "Demostración de 30 minutos", en tono simple e invitador.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Finanzas pregunta cómo reservar tiempo de foco diario con Viva Insights.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Juliana · Finanzas',
            texto: '¿Cómo reservo tiempo de foco diario sin avisos de Teams?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Usa el plan de foco de Viva Insights:',
            passos: [
              'En Teams, abre la aplicación Viva Insights.',
              'Configura el plan de foco diario y tus horas.',
              'Activa silenciar las notificaciones de Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Juliana · Finanzas',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Compras pregunta qué hacer con un correo sospechoso y aprende a denunciarlo en Outlook.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carlos · Compras',
            texto: 'Me llegó una factura rara por correo. ¿La borro y ya?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'No hagas clic. Denúncialo en Outlook:',
            passos: [
              'Selecciona el correo sospechoso en la lista.',
              'Usa el botón de informar y elige phishing.',
              'Sale de tu bandeja y va a revisión de seguridad.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Carlos · Compras',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Ventas pregunta cómo usar el correo del trabajo en su celular personal con Intune.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · Ventas',
            texto:
              '¿Puedo leer el correo del trabajo en mi celular? ¿La empresa verá mis fotos?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'No ve fotos, mensajes ni contraseñas:',
            passos: [
              'Instala la app de Intune que indique TI y entra.',
              'Lee la pantalla de privacidad: muestra lo que TI ve.',
              'Ajusta lo que pida y abre Outlook y Teams.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Carla · Ventas',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
      {
        descricao:
          'Ejemplo de conversación: alguien de Finanzas pregunta cómo cambiar la contraseña olvidada sin llamar a TI.',
        falas: [
          {
            de: 'pessoa',
            autor: 'Rafael · Finanzas',
            texto:
              'Olvidé la contraseña del trabajo. ¿Puedo cambiarla sin llamar a TI?',
          },
          {
            de: 'especialista',
            autor: 'Especialista',
            texto: 'Sí, si tu empresa lo activó. Antes:',
            passos: [
              'En mysignins, agrega Microsoft Authenticator.',
              'En la app, agrega cuenta de trabajo y escanea el QR.',
              '¿La olvidaste? Usa el enlace de recuperar cuenta al entrar.',
            ],
          },
          {
            de: 'pessoa',
            autor: 'Rafael · Finanzas',
            texto: '¡Gracias! Lo pruebo ahora.',
          },
        ],
      },
    ],
  },
  setores: {
    ...pt.setores,
    selo: 'Para cada área de la empresa',
    titulo: 'Una ayuda que habla el idioma de cada área',
    descricao:
      'El Especialista conoce el día a día del otro lado: RR. HH. integrando a alguien nuevo, el vendedor con la propuesta atrasada, TI intentando recuperar un archivo. Mira preguntas que ya responde.',
    rotuloPergunta: 'Pregunta así',
    setores: [
      {
        ...pt.setores.setores[0],
        nome: 'RR. HH.',
        resumo:
          'Vacantes, entrevistas, integración de nuevos empleados, vacaciones y políticas.',
        pergunta:
          '¿Cómo creo en Copilot un agente que responda sobre las políticas de RR. HH.?',
        detalhe:
          'Del aviso de la vacante a las vacaciones: plantillas en Word, controles en Excel, entrevistas en el calendario de Outlook y agentes de Copilot que responden las dudas frecuentes del equipo.',
      },
      {
        ...pt.setores.setores[1],
        nome: 'Ventas',
        resumo:
          'Propuestas, embudo, clientes potenciales y preparación para la reunión.',
        pergunta:
          '¿Cómo arma Copilot una propuesta en Word a partir de mis archivos?',
        detalhe:
          'Propuestas armadas con los archivos que ya tienes, resumen del cliente antes de la reunión, el embudo seguido en Excel y correos de seguimiento escritos con Copilot.',
      },
      {
        ...pt.setores.setores[2],
        nome: 'Finanzas',
        resumo:
          'Gastos, reembolsos y revisión de hojas de cálculo sin pasar la noche en ellas.',
        pergunta:
          '¿Cómo le pido a Copilot que encuentre inconsistencias en los datos importados?',
        detalhe:
          'Revisión de hojas, fórmulas que fallan, tablas dinámicas e importaciones con datos desordenados. Copilot ayuda a encontrar lo que no cuadra; el Especialista muestra cómo pedirlo.',
      },
      {
        ...pt.setores.setores[3],
        nome: 'TI',
        resumo: 'Archivos recuperados, versiones, permisos y Teams en orden.',
        pergunta:
          'Vaciaron la papelera de SharePoint. ¿Todavía puedo recuperar el archivo?',
        detalhe:
          'Archivos borrados o sobrescritos, versiones anteriores, quién tiene acceso a qué y Teams en orden. Cuando hace falta un administrador, lo avisa desde el principio.',
      },
      {
        ...pt.setores.setores[4],
        nome: 'Oficina y compras',
        resumo:
          'Compras, cotizaciones, aprobaciones, correo y agenda del equipo.',
        pergunta:
          '¿Cómo encuentro el precio más bajo de la cotización en Excel, ignorando los ceros?',
        detalhe:
          'Cotizaciones comparadas en Excel, órdenes de compra, aprobaciones, el correo en orden y la agenda del equipo sin choques.',
      },
      {
        ...pt.setores.setores[5],
        nome: 'Dirección',
        resumo:
          'Estado de los proyectos, carga del equipo y contratos resumidos.',
        pergunta: '¿Cómo veo la carga de trabajo de cada persona en Planner?',
        detalhe:
          'Vista rápida de los proyectos en Planner, la carga de cada persona, contratos largos resumidos y presentaciones armadas con Copilot en PowerPoint.',
      },
    ],
  },
  comoFunciona: {
    ...pt.comoFunciona,
    selo: 'Cómo funciona',
    titulo: 'Pregunta. Hazlo. Y, si hace falta, llama a alguien.',
    formato: 'passos',
    itens: [
      {
        ...pt.comoFunciona.itens[0],
        titulo: 'Pregunta a tu manera',
        descricao:
          'En el chat del sitio o, en la versión para tu empresa, dentro de Teams. Sin términos técnicos.',
        detalhe:
          'Escribe la duda como se la contarías a un colega, tal como aparece en el trabajo. Si falta algún dato, el Especialista pregunta antes de responder.',
      },
      {
        ...pt.comoFunciona.itens[1],
        titulo: 'Recibe el paso a paso',
        descricao:
          'Pasos numerados, la instrucción lista para pegar en Copilot y el aviso cuando algo depende de una licencia o de TI.',
        detalhe:
          'La respuesta llega corta y en el orden en que haces las cosas, con la instrucción lista para pegar en Copilot. Las recetas fueron verificadas en la documentación oficial de Microsoft.',
      },
      {
        ...pt.comoFunciona.itens[2],
        titulo: 'Una persona continúa',
        descricao:
          'Cuando la duda pide más que un consejo, alguien de Acronsoft sigue la conversación en horario laboral.',
        detalhe:
          'Los proyectos más grandes, como ordenar archivos y permisos o capacitar a un área entera, quedan con el equipo de Acronsoft, en horario laboral.',
      },
    ],
    fluxo: {
      descricao:
        'Flujo en cuatro pantallas: la persona pregunta en el chat, el Especialista responde en pasos con la instrucción lista, Copilot lo hace en Excel y, si hace falta, una persona de Acronsoft continúa.',
      etapas: [
        {
          rotulo: 'Tú preguntas',
          tela: {
            tipo: 'pergunta',
            autor: 'Ana · Finanzas',
            texto: '¿Cómo descubro dónde gastamos más en la hoja de gastos?',
          },
        },
        {
          rotulo: 'Responde en pasos',
          tela: {
            tipo: 'resposta',
            autor: 'Especialista',
            passos: [
              'Da formato de tabla a los gastos y guárdalos en OneDrive.',
              'Haz clic en Copilot, en la esquina de Excel.',
              'Pega la instrucción de abajo y revisa el gráfico.',
            ],
            rotuloPedido: 'Instrucción lista para Copilot',
            pedido: 'Muestra el gasto por categoría este mes y el anterior.',
          },
        },
        {
          rotulo: 'Copilot lo hace',
          tela: {
            tipo: 'app',
            app: 'Excel',
            pedido: 'Muestra el gasto por categoría este mes y el anterior.',
            titulo: 'Gasto por categoría',
            itens: [
              {
                nome: 'Viajes',
                valor: 88,
              },
              {
                nome: 'Software',
                valor: 64,
              },
              {
                nome: 'Eventos',
                valor: 41,
              },
              {
                nome: 'Material',
                valor: 23,
              },
            ],
          },
        },
        {
          rotulo: 'Si hace falta, alguien sigue',
          tela: {
            tipo: 'pessoa',
            autor: 'Acronsoft',
            status: 'en horario comercial',
            texto:
              '¡Hola, Ana! ¿Armamos con tu equipo el control de gastos de todo el año?',
          },
        },
      ],
    },
    nota: 'En esta versión de prueba, el Especialista responde hasta 10 preguntas por persona por día.',
  },
  conversa: {
    ...pt.conversa,
    selo: 'Mira una conversación',
    titulo: 'El acta de la reunión, sin que nadie tome notas',
    descricao:
      'Una duda común, respondida como responde el Especialista: el camino, la instrucción lista y el cuidado antes de enviarla a todos.',
    fonte: {
      rotulo: 'Verificado en la documentación oficial de Microsoft',
      href: 'https://support.microsoft.com/es-es/teams/copilot/catch-up-on-meetings-with-microsoft-365-copilot-in-teams',
    },
    chat: {
      ...pt.conversa.chat,
      rotuloPedido: 'Instrucción lista para Copilot',
      rotuloCuidado: 'Cuidado',
      descricao:
        'Ejemplo de conversación sobre cómo hacer el acta de una reunión de Teams con Copilot.',
    },
    app: {
      app: 'Teams',
      titulo: 'Resumen de la reunión',
      itens: [
        {
          nome: 'Decisiones anotadas',
        },
        {
          nome: 'Tareas con responsable',
        },
        {
          nome: 'Próximos pasos y plazos',
        },
      ],
    },
    falas: [
      {
        de: 'pessoa',
        texto:
          '¿Cómo hago el acta de la reunión de Teams sin que nadie tome notas?',
      },
      {
        de: 'especialista',
        texto: 'Copilot lo hace contigo. Así:',
        passos: [
          'Al empezar la reunión, activa la transcripción y elige el idioma hablado.',
          'Al terminar, abre la reunión en el calendario o en el chat y ve a la pestaña Resumen.',
          'En el chat de la reunión, pídele el acta a Copilot con el formato de tu empresa.',
          'Revísala y envíala a los participantes.',
        ],
        pedido:
          'Haz el acta de esta reunión con participantes, decisiones, tareas con responsable y plazo, y puntos pendientes.',
        cuidado:
          'Avisa a todos que la transcripción está activada. El resumen completo requiere Microsoft 365 Copilot o Teams Premium. Revisa plazos y responsables antes de enviar.',
      },
      {
        de: 'pessoa',
        texto: '¡Genial! ¿Se le puede enseñar a todo el equipo?',
      },
      {
        de: 'especialista',
        texto:
          'Sí. Acronsoft arma una capacitación para tu equipo, por área. ¿Quieres hablar con una persona?',
        botao: 'Hablar con Acronsoft',
      },
    ],
  },
  beneficios: {
    ...pt.beneficios,
    selo: 'Qué cambia en la empresa',
    titulo: 'El Microsoft 365 que ya pagan, rindiendo de verdad',
    rotuloExemplo: 'En la práctica',
    itens: [
      {
        titulo: 'Menos tiempo buscando',
        descricao:
          'La respuesta correcta en pasos cortos, en el momento de la duda, en lugar de videos largos y foros.',
        detalhe:
          'En lugar de abrir diez pestañas, la persona pregunta como habla y recibe solo el camino que importa. Si la pregunta es vaga, el Especialista repregunta antes de responder.',
        exemplo:
          '“¿Cómo comparto esta hoja solo con finanzas?” vuelve en pocos pasos numerados, para seguir con el archivo abierto.',
      },
      {
        titulo: 'Copilot usado de verdad',
        descricao:
          'Cada respuesta trae la instrucción lista para pegar. El equipo aprende haciendo y Copilot sale del cajón.',
        detalhe:
          'Muchas empresas pagan Copilot y nadie sabe qué pedirle. Al ver la instrucción lista junto a cada respuesta, la persona aprende a pedir y pronto escribe las suyas.',
        exemplo:
          'Para el acta de una reunión de Teams, llega también la instrucción lista para pegar en Copilot, ya con formato de acta.',
      },
      {
        titulo: 'Una guía todos los días',
        descricao:
          'Del pasante a la dirección, cada área tiene a quién preguntar, sin esperar a TI ni a una capacitación.',
        detalhe:
          'Se abre en el navegador, en la computadora o el celular, sin agendar nada. Sirve para la duda pequeña del día a día, esa por la que nadie quiere abrir un ticket.',
        exemplo:
          'El pasante pregunta cómo fijar la primera fila de la hoja; la directora, cómo ver la carga del equipo en Planner.',
      },
      {
        titulo: 'Consejos que no inventan',
        descricao:
          'Las recetas se verifican en la documentación oficial de Microsoft y están escritas en lenguaje simple.',
        detalhe:
          'Cada receta fue verificada en las páginas oficiales de Microsoft antes de entrar en la base y reescrita en lenguaje simple. Cuando la duda va más allá de lo verificado, lo avisa y ofrece llamar a una persona.',
      },
      {
        titulo: 'Avisa antes de que te trabes',
        descricao:
          'Cuando algo depende de una licencia, de un administrador o del celular, lo dice desde el principio.',
        detalhe:
          'El aviso llega antes de los pasos, no al final. Así nadie pierde tiempo siguiendo un camino que no va a funcionar en su caso.',
        exemplo:
          'Si la función pide una licencia de Copilot que la persona no tiene, la respuesta empieza diciéndolo.',
      },
      {
        titulo: 'Personas detrás',
        descricao:
          'Cuando el consejo no alcanza, Acronsoft continúa: capacitación, consultoría y soporte de un socio Microsoft con años de experiencia.',
        detalhe:
          'El Especialista es la puerta de entrada. Cuando la duda se vuelve proyecto, como ordenar archivos y permisos o capacitar a un área entera, Acronsoft toma el relevo con personas reales, en horario comercial.',
      },
    ],
  },
  acronsoft: {
    ...pt.acronsoft,
    selo: 'Quién está detrás',
    titulo: 'Acronsoft y T.I.Sunami, juntas en tu equipo',
    descricao:
      'El Especialista está hecho con BotAí, de T.I.Sunami, junto con Acronsoft, revendedor Microsoft desde 2002. Es la puerta de entrada; detrás hay personas para llevar tu empresa más lejos.',
    ofertas: [
      {
        ...pt.acronsoft.ofertas[0],
        titulo: 'Capacitación',
        descricao:
          'Clases por área para que el equipo use Microsoft 365 y Copilot todos los días.',
      },
      {
        ...pt.acronsoft.ofertas[1],
        titulo: 'Consultoría',
        descricao:
          'Las licencias correctas, seguridad y un plan para que Copilot se adopte de verdad.',
      },
      {
        ...pt.acronsoft.ofertas[2],
        titulo: 'Soporte',
        descricao:
          'Una persona para resolver cuando la duda pide más que un consejo.',
      },
      {
        ...pt.acronsoft.ofertas[3],
        titulo: 'Software a medida',
        descricao:
          'Sistemas y automatizaciones hechos con T.I.Sunami, conectados a tu Microsoft 365.',
      },
    ],
    acao: {
      ...pt.acronsoft.acao,
      rotulo: 'Llevar el Especialista a mi equipo',
    },
    pessoa: {
      texto:
        '¿Necesitas a una persona? Alguien de Acronsoft toma la conversación en el chat, en horario laboral (Brasil).',
      rotulo: 'Hablar con Acronsoft',
      href: ACRONSOFT,
    },
  },
  perguntas: {
    ...pt.perguntas,
    selo: 'Dudas',
    titulo: 'Preguntas frecuentes',
    itens: [
      {
        pergunta: '¿Cuánto cuesta probarlo?',
        resposta:
          'Nada. En esta versión de prueba puedes hacer hasta 10 preguntas al día, sin registro. Para llevarlo a tu equipo, habla con Acronsoft.',
      },
      {
        pergunta: '¿Necesito tener Copilot?',
        resposta:
          'No. Muchos consejos usan solo el Microsoft 365 que la empresa ya tiene. Cuando algo depende de Copilot u otra licencia, el Especialista avisa.',
      },
      {
        pergunta: '¿Las respuestas son confiables?',
        resposta:
          'Las recetas se verifican en la documentación oficial de Microsoft. Aun así, como en cualquier cambio importante, pruébalo antes en una copia.',
      },
      {
        pergunta: '¿Puedo poner datos de la empresa en el chat?',
        resposta:
          'En la versión de prueba, no. No escribas contraseñas, datos personales ni información confidencial.',
      },
      {
        pergunta: '¿Funciona dentro de Teams?',
        resposta:
          'La versión para empresas puede atender dentro de Teams. Esta, en el sitio, es para que lo pruebes.',
      },
      {
        pergunta: '¿En qué idioma responde?',
        resposta:
          'En portugués, por ahora. Entiende preguntas en otros idiomas, pero responde en portugués.',
      },
    ],
  },
  faixa: {
    rotulo: 'Áreas y programas que el Especialista conoce',
    itens: [
      'RR. HH.',
      'Ventas',
      'Finanzas',
      'TI',
      'Dirección',
      'Copilot',
      'Teams',
      'Excel',
      'Word',
      'Outlook',
      'SharePoint',
      'PowerPoint',
    ],
  },
  chamada: {
    id: 'comecar-especialista',
    selo: 'Prueba gratis, ahora',
    titulo: {
      antes: 'Pregunta ahora. Responde',
      palavras: [
        'en pasos cortos',
        'en minutos',
        'en tu idioma',
        'en español sencillo',
      ],
    },
    apoio:
      'Pregunta sobre lo que traba tu día de trabajo y recibe la respuesta en pasos cortos, con la instrucción lista para pegar en Copilot.',
    acao: {
      rotulo: 'Hacer una pregunta ahora',
      href: '#teste',
    },
    chips: [
      'Word',
      'Excel',
      'Outlook',
      'Teams',
      'PowerPoint',
      'SharePoint',
      'OneDrive',
      'Planner',
      'Copilot',
      'RR. HH.',
      'Ventas',
      'Finanzas',
      'TI',
      'Dirección',
    ],
    provas: [
      'Gratis para probar',
      'Consejos verificados en Microsoft',
      'En lenguaje simple',
    ],
  },
  topo: { rotulo: 'Probar a Maia', href: '#teste' },
  pessoa: { rotulo: 'Hablar con una persona', href: ABRE_CONTATO },
  teste: {
    ...pt.teste,
    selo: 'Prueba gratis · 10 preguntas al día',
    titulo: 'Pregúntale al Especialista',
    descricao:
      'Haz una pregunta real de tu trabajo: un correo que quieres escribir mejor, una hoja de cálculo que no cuadra, una reunión que necesita acta.',
    pontos: [
      'Hasta 10 preguntas al día en esta versión de prueba',
      'Paso a paso con la instrucción lista para pegar en Copilot',
      'Avisa cuando algo depende de una licencia o de TI',
      'Responde en portugués por ahora',
    ],
    chat: {
      ...pt.teste.chat,
      titulo: 'Chat con el Especialista en Microsoft 365 y Copilot',
      abrindo: 'Abriendo la conversación…',
      dormindo: {
        titulo: 'El Especialista se está despertando',
        texto:
          'Vuelve en unos minutos: la conversación se abre aquí sola. Mientras tanto, Acronsoft puede hablar contigo.',
      },
    },
    aviso:
      'Versión de prueba. No escribas datos personales, contraseñas ni información confidencial de la empresa.',
    acao: { ...pt.teste.acao, rotulo: 'Llevarlo a mi equipo con Acronsoft' },
  },
})
