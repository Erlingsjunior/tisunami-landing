import { botaiTemplateDataSchema } from '@/templates/BotaiTemplate/BotaiTemplate.schema'

/**
 * Conteúdo da página do BotAí. "BotAí" é o nome de trabalho do produto:
 * trocar o nome é trocar os textos deste arquivo.
 */
export const botaiConteudo = botaiTemplateDataSchema.parse({
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '/' },
    selo: 'BotAí',
    acao: { rotulo: 'Criar meu assistente', href: '#criar' },
  },
  hero: {
    selo: 'BotAí · IA que cria IAs',
    titulo: [
      { texto: 'Bota aí seu' },
      { texto: 'assistente virtual.', destaque: true },
      { texto: 'Ele agenda, você atende.' },
    ],
    apoio:
      'Converse com o Dave por alguns minutos e seu negócio ganha um assistente de WhatsApp sob medida: atende 24 horas, tira dúvidas, informa preços e agenda, com a voz da sua marca e sem inventar nada.',
    acoes: [
      { rotulo: 'Criar meu assistente grátis', href: '#criar', primaria: true },
      { rotulo: 'Como funciona', href: '#como-funciona' },
    ],
    assinatura: { texto: '← Um produto T.I.Sunami', href: '/' },
  },
  passos: {
    id: 'como-funciona',
    selo: 'Como funciona',
    titulo: 'Do bate-papo ao assistente no ar',
    formato: 'passos',
    itens: [
      {
        titulo: 'Conte sobre o negócio',
        descricao:
          'Nome da empresa, o que mais te atrapalha no atendimento e o WhatsApp em que o assistente vai atender.',
      },
      {
        titulo: 'O Dave entrevista você',
        descricao:
          'Uma conversa informal: serviços, preços, horários, equipe, regras e dúvidas frequentes. Tem muitos produtos? Mande a planilha.',
      },
      {
        titulo: 'Teste antes de todo mundo',
        descricao:
          'O assistente passa no nosso teste de qualidade e depois em você: converse com ele como se fosse um cliente.',
      },
      {
        titulo: 'Aprovou, ativou',
        descricao:
          '7 dias grátis, sem cartão. Gostou? Continua por PIX. Não gostou? É só não pagar.',
      },
    ],
  },
  criador: {
    id: 'criar',
    selo: 'Ao vivo',
    titulo: 'Crie o seu agora',
    descricao:
      'Isto não é uma demonstração gravada: o Dave de verdade vai conversar com você.',
    campos: {
      empresa: { rotulo: 'Nome da empresa', dica: 'Barbearia do Zé' },
      whatsapp: { rotulo: 'WhatsApp do atendimento', dica: '(11) 98888-7777' },
      dificuldades: {
        rotulo: 'O que mais atrapalha seu atendimento hoje?',
        dica: 'Ex.: demoro para responder e perco cliente; todo mundo pergunta preço e horário...',
      },
    },
    acaoIniciar: 'Começar com o Dave',
    conversa: {
      titulo: 'Dave · BotAí',
      dica: 'Responda do seu jeito...',
      enviar: 'Enviar',
      pensando: 'O Dave está pensando...',
      progresso: 'Cadastro',
    },
    planilha: {
      titulo: 'Tem muitos itens?',
      descricao:
        'Baixe o modelo do seu ramo, preencha no Excel ou Google Planilhas, salve como CSV e envie. O Dave revisa linha por linha e avisa o que corrigir.',
      baixar: 'Baixar modelo',
      enviar: 'Enviar planilha',
    },
    testDrive: {
      titulo: 'Test-drive',
      descricao:
        'Este é o seu assistente. Converse como se fosse um cliente seu: pergunte preços, tente agendar.',
      dica: 'Ex.: quanto custa? tem horário sábado?',
      aprovar: 'Aprovar',
    },
    ativo: {
      titulo: 'Assistente aprovado',
      pagar: 'Pagar com PIX',
      avisoTeste:
        'Modo teste: o pagamento é simulado e nenhum valor é cobrado.',
    },
    foraDoAr: {
      titulo: 'A demonstração ao vivo está desligada agora',
      descricao:
        'O motor do BotAí está em manutenção neste momento. Deixe seu contato e a gente te chama para criar o seu assistente.',
      acao: { rotulo: 'Falar com a T.I.Sunami', href: '/#contato' },
    },
    recomecar: 'Recomeçar',
  },
  recursos: {
    id: 'o-que-faz',
    selo: 'O que o assistente faz',
    titulo: 'Atendimento que não inventa',
    formato: 'grade',
    itens: [
      {
        titulo: 'Atende e agenda',
        descricao:
          'Responde na hora, pergunta uma coisa de cada vez e marca o horário sem conflito com a agenda.',
      },
      {
        titulo: 'Só fala a verdade',
        descricao:
          'Preço, serviço, horário e desconto saem do seu cadastro. Cada resposta é conferida antes de ir para o cliente.',
      },
      {
        titulo: 'Vende o seu catálogo',
        descricao:
          'Produtos, cardápio com tamanhos, procedimentos: tudo vindo da sua planilha, com o preço certo.',
      },
      {
        titulo: 'Chama você quando precisa',
        descricao:
          'Cliente pediu para falar com uma pessoa? Você recebe um resumo pronto no WhatsApp e assume a conversa.',
      },
      {
        titulo: 'Foco no seu negócio',
        descricao:
          'Não serve de IA de graça: pedidos fora do assunto são recusados com educação.',
      },
      {
        titulo: 'Com a voz da sua marca',
        descricao:
          'Formal, descontraído, com ou sem emoji: o assistente fala do jeito que você escolher.',
      },
    ],
  },
  planos: {
    id: 'planos',
    selo: 'Planos',
    titulo: 'Comece grátis. Pague só se gostar.',
    descricao:
      'O plano é indicado pelo Dave conforme o tamanho do seu catálogo, da sua equipe e do seu movimento.',
    planos: [
      {
        nome: 'Essencial',
        preco: 'R$ 120',
        periodo: '/mês',
        itens: [
          'Até 2.000 mensagens por mês',
          'Até 30 itens no catálogo',
          '1 profissional na agenda',
        ],
        acao: { rotulo: 'Começar grátis', href: '#criar' },
      },
      {
        nome: 'Profissional',
        preco: 'R$ 197',
        periodo: '/mês',
        destaque: true,
        itens: [
          'Até 6.000 mensagens por mês',
          'Até 80 itens no catálogo',
          'Até 5 profissionais',
        ],
        acao: { rotulo: 'Começar grátis', href: '#criar' },
      },
      {
        nome: 'Avançado',
        preco: 'R$ 397',
        periodo: '/mês',
        itens: [
          'Até 15.000 mensagens por mês',
          'Até 300 itens no catálogo',
          'Até 20 profissionais',
        ],
        acao: { rotulo: 'Começar grátis', href: '#criar' },
      },
      {
        nome: 'Premium',
        preco: 'Sob medida',
        periodo: '',
        itens: [
          'Especialista da T.I.Sunami dedicado',
          'Catálogo e dados sem limite',
          'Integrações com seus sistemas',
        ],
        acao: { rotulo: 'Falar com a gente', href: '/#contato' },
      },
    ],
    nota: 'Todos os planos: 7 dias grátis, pagamento por PIX, sem fidelidade. O primeiro mês é proporcional aos dias depois do teste.',
  },
  perguntas: {
    id: 'perguntas',
    selo: 'Dúvidas',
    titulo: 'Perguntas frequentes',
    itens: [
      {
        pergunta: 'Preciso de cartão de crédito para testar?',
        resposta:
          'Não. São 7 dias grátis. Depois, se quiser continuar, o pagamento é por PIX, aqui no site.',
      },
      {
        pergunta: 'O assistente pode inventar preço ou serviço?',
        resposta:
          'Não. Ele só fala o que está no seu cadastro, e cada resposta é conferida antes de sair. Se não souber, ele diz que não tem a informação.',
      },
      {
        pergunta: 'E se o cliente quiser falar com uma pessoa?',
        resposta:
          'O assistente avisa você na hora, com um resumo da conversa e os dados do cliente, e fica em silêncio para você assumir.',
      },
      {
        pergunta: 'Funciona para o meu ramo?',
        resposta:
          'Barbearias, salões, clínicas, consultórios, pizzarias, lojas e muito mais. O Dave adapta as perguntas ao seu tipo de negócio.',
      },
      {
        pergunta: 'Minha empresa é grande. Serve para mim?',
        resposta:
          'Sim: para operações maiores, com integrações ou catálogos enormes, temos o plano Premium com um especialista da T.I.Sunami.',
      },
      {
        pergunta: 'Como cancelo?',
        resposta: 'É só não pagar o próximo PIX. Sem multa e sem fidelidade.',
      },
    ],
  },
})
