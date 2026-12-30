import { homeTemplateDataSchema } from '@/templates/HomeTemplate/HomeTemplate.schema'
import { seletorDeIdioma } from './idiomas'

/** Conteúdo da tela Home. O parse valida no build: dado errado quebra antes de ir ao ar. */
export const homeConteudo = homeTemplateDataSchema.parse({
  idioma: 'pt',
  seo: {
    titulo:
      'T.I.Sunami | Consultoria de T.I. IA first: software, IA e design system',
    descricao:
      'Um tsunami de T.I. para a sua empresa: ativos de IA, transformação digital, design system e soluções web e mobile, com um time pequeno e extremamente veloz.',
  },
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '#topo' },
    inicio: 'início',
    selo: 'IA first',
    produtos: [{ rotulo: 'BotAí', href: '/botai' }],
    acao: { rotulo: 'Contato', href: '#contato' },
    entrar: { rotulo: 'Entrar', href: '/login' },
    idiomas: { rotulo: 'Idioma do site', opcoes: seletorDeIdioma('pt') },
  },
  hero: {
    selo: 'Consultoria de T.I. · IA first',
    titulo: [
      { texto: 'Uma onda' },
      { texto: 'esmagadora', destaque: true },
      { texto: 'de soluções' },
      { texto: 'tecnológicas' },
    ],
    apoio:
      'Um fluxo de mudança, informação e tecnologia que não pode ser parado. Time pequeno, extremamente veloz, construindo ativos de IA, produtos web e mobile e design systems que vão para produção.',
    acao: { rotulo: 'Sentir a onda', href: '#numeros' },
    manifesto: [
      { texto: 'Um fluxo que' },
      { texto: 'não pode', destaque: true },
      { texto: 'ser parado' },
    ],
    dicaRolagem: 'Role para sentir a onda',
  },
  numeros: {
    id: 'numeros',
    selo: 'Prova, não promessa',
    titulo: 'Números que saíram de produção',
    descricao:
      'Cada número veio de um projeto entregue. Deixe girar, arraste ou clique no cartão.',
    intervaloMs: 4200,
    itens: [
      {
        id: 'anos',
        valor: 10,
        unidade: 'anos',
        rotulo: 'de software em produção',
        contexto:
          'Do primeiro commit ao produto no ar, usado por gente de verdade.',
        origem: 'Trajetória',
      },
      {
        id: 'componentes',
        valor: 84,
        unidade: 'componentes',
        rotulo: 'complexos em 16 dias',
        contexto:
          'O design system inteiro da plataforma +Unimed levado para código, com a marca convertida em tokens.',
        origem: 'Recorde',
      },
      {
        id: 'componentes-total',
        valor: 800,
        marcador: '+',
        unidade: 'componentes',
        rotulo: 'de design system já entregues',
        contexto:
          'A soma de todos os design systems de sucesso que construímos.',
        origem: 'Design system',
      },
      {
        id: 'design-systems',
        valor: 4,
        unidade: 'design systems',
        rotulo: 'construídos do zero',
        contexto:
          'Portobello, Delta Energia, Bosch e Unimed: da arquitetura base à biblioteca de componentes.',
        origem: 'Design system',
      },
      {
        id: 'crm-energia',
        valor: 3,
        marcador: '+',
        unidade: 'anos',
        rotulo: 'no CRM do mercado livre de energia',
        contexto:
          'Web e mobile em paralelo, transformando regra de negócio pesada em tela que o usuário entende.',
        origem: 'Energia',
      },
      {
        id: 'produtos',
        valor: 4,
        unidade: 'produtos',
        rotulo: 'próprios, da ideia ao código',
        contexto:
          'Tagged, plataforma cívica com IA; Boraí, rede social de viagens com concierge; KARMIKA, MMORPG em tempo real no navegador; e PRUMO, gestão de obras direto do canteiro.',
        origem: 'Produto próprio',
      },
    ],
    rotulos: {
      deck: 'Números da T.I.Sunami',
      anterior: 'Cartão anterior',
      proximo: 'Próximo cartão',
      pausar: 'Pausar o giro dos cartões',
      retomar: 'Retomar o giro dos cartões',
      irPara: 'Ir para o cartão',
    },
  },
  servicos: {
    id: 'servicos',
    selo: 'O que fazemos',
    titulo: 'Seis frentes. Uma só onda.',
    descricao:
      'Do CRM ao game no navegador: escolha por onde a transformação começa.',
    rotulos: {
      dica: 'Role sobre o painel em destaque ou use as setas',
      anterior: 'Serviço anterior',
      proximo: 'Próximo serviço',
    },
    itens: [
      {
        id: 'web',
        titulo: 'Software web',
        chamada: 'A solução web que você deseja, no tempo que você precisa.',
        descricao:
          'CRMs, softwares de atendimento e de gestão para empresas de saúde, hotelaria, tecnologia e do seu setor.',
        etiquetas: ['CRM', 'Atendimento', 'Gestão', 'Saúde', 'Hotelaria'],
      },
      {
        id: 'mobile',
        titulo: 'Software mobile',
        chamada: 'Sua ideia de negócio mobile vira realidade em nossas mãos.',
        descricao:
          'Aplicativos para supermercados, compras, redes sociais e para o negócio que você ainda está desenhando. Foi assim que nasceu o PRUMO, nosso app de gestão de obras.',
        etiquetas: ['Supermercados', 'Compras', 'Redes sociais', 'PRUMO'],
      },
      {
        id: 'games',
        titulo: 'Games',
        chamada: 'Tudo o que o seu game precisa para sair do papel.',
        descricao:
          'Jogos que rodam direto no navegador, feitos com Three.js, com um time de design que cria e desenvolve os personagens.',
        etiquetas: ['Three.js', 'Roda no navegador', 'Personagens'],
      },
      {
        id: 'chatbots',
        titulo: 'Chatbots',
        chamada: 'Atendimento com personalidade e qualidade de verdade.',
        descricao:
          'Chatbots de qualidade para o atendimento do seu negócio: respondem com a voz da sua marca, não com resposta de robô.',
        etiquetas: ['Atendimento automatizado', 'RAG', 'Voz da marca'],
      },
      {
        id: 'transformacao',
        titulo: 'Transformação digital',
        chamada: 'Tudo o que você precisa para transformar sua empresa.',
        descricao:
          'Para empresas que precisam se adaptar a essa nova realidade: times com frontend, backend e P.O. trabalhando no mesmo ritmo.',
        etiquetas: ['Frontend', 'Backend', 'P.O.', 'Time completo'],
      },
      {
        id: 'design-system',
        titulo: 'Design system',
        chamada: 'Do zero à produção, em sistemas complexos.',
        descricao:
          'Uma ferramenta web poderosa e duradoura pede um design system eficiente, com qualidade e fácil de manter. Somos especialistas: já entregamos design systems para diversas empresas parceiras.',
        etiquetas: [
          'Do zero à produção',
          'Fácil manutenção',
          '+800 componentes',
        ],
      },
    ],
  },
  iaFirst: {
    id: 'ia-first',
    selo: 'IA first',
    titulo: [
      { texto: 'IA com' },
      { texto: 'inteligência real', destaque: true },
    ],
    descricao:
      'Usamos IA onde ela se destaca: para ganhar velocidade. O que vai para produção é outra conversa.',
    etapas: [
      {
        id: 'ia',
        papel: 'IA',
        titulo: 'A IA acelera',
        descricao: 'Ela entra onde rende mais e nos dá velocidade em:',
        itens: [
          'Criação de componentes',
          'POCs rápidas',
          'Código que não vai para produção',
          'Testes',
        ],
      },
      {
        id: 'especialista',
        papel: 'Humano',
        titulo: 'O especialista reavalia',
        descricao:
          'O código que vai para produção sempre passa por um processo criterioso de reavaliação do nosso time técnico, de nível especialista.',
      },
      {
        id: 'producao',
        papel: 'Produção',
        titulo: 'A produção recebe',
        descricao: 'Só chega aqui o que passou pela reavaliação.',
        destaque: true,
      },
    ],
    fecho: [
      { texto: 'O melhor da IA' },
      { texto: 'com o melhor do humano', destaque: true },
    ],
  },
  projetos: {
    id: 'projetos',
    selo: 'Feito em casa',
    titulo: 'Também construímos para nós',
    descricao:
      'Antes de levar a onda para a sua empresa, a gente testa nos nossos próprios produtos.',
    itens: [
      {
        id: 'botai',
        tema: 'onda',
        tipo: 'Produto próprio · IA que cria IAs',
        nome: 'BotAí',
        frase: 'Seu assistente virtual. Ele agenda, você atende.',
        descricao:
          'Bota aí o que a sua empresa precisa: ele cria o chatbot sob medida, e o chat deste site é feito com ele. Novo: teste grátis o Especialista em Microsoft 365 e Copilot, feito com a Acronsoft.',
        etiquetas: [
          'Chatbot',
          'WhatsApp',
          'Microsoft 365',
          '7 dias grátis',
          'A partir de R$ 97',
        ],
        link: { rotulo: 'Conhecer o BotAí', href: '/botai', externo: false },
        conversa: [
          { de: 'cliente', texto: 'Oi! Tem horário pra amanhã?' },
          { de: 'assistente', texto: 'Tenho sim: 10h ou 15h30. Qual prefere?' },
          { de: 'cliente', texto: '15h30, por favor.' },
          { de: 'assistente', texto: 'Agendado. Te espero amanhã às 15h30.' },
        ],
      },
      {
        id: 'karmika',
        tema: 'arte',
        tipo: 'Jogo próprio · MMORPG no navegador',
        nome: 'KARMIKA',
        frase: 'O MMORPG onde cada escolha volta para você.',
        descricao:
          'Um mundo em tempo real rodando direto no navegador, com beta fechado e inscrições abertas.',
        etiquetas: ['MMORPG', 'Tempo real', 'Navegador'],
        link: {
          rotulo: 'Conhecer o KARMIKA',
          href: 'https://karmikaonline.com',
        },
        imagem: {
          src: '/projetos/karmika.webp',
          alt: 'Arte do KARMIKA: uma vila medieval de madeira e pedra com uma fonte no centro.',
        },
      },
      {
        id: 'tagged',
        tema: 'laranja',
        tipo: 'Produto próprio · Plataforma cívica com IA',
        nome: 'Tagged',
        frase: 'Sua indignação nunca teve para onde ir. Agora tem.',
        descricao: 'Sua voz, nossa força, muda tudo.',
        etiquetas: ['App mobile', 'IA', 'Cidadania'],
        link: { rotulo: 'Conhecer a Tagged', href: 'https://apptagged.com' },
        leque: {
          telas: [
            '/projetos/tagged-tela-1.jpg',
            '/projetos/tagged-tela-2.jpg',
            '/projetos/tagged-tela-3.jpg',
            '/projetos/tagged-tela-4.jpg',
          ],
          video: {
            src: '/projetos/tagged-video.webm',
            capa: '/projetos/tagged-video-capa.jpg',
          },
        },
      },
      {
        // Boraí está em lançamento: nunca prometer data nem dizer que já está pronto.
        id: 'borai',
        tema: 'borai',
        tipo: 'Produto próprio · Rede social de viagens',
        nome: 'Boraí',
        logo: '/borai/marca/borai-logo.svg',
        frase: 'Seu concierge pessoal de viagem, no bolso.',
        descricao:
          'A rede social de viagens só para celular, com um concierge que conversa com você e reserva nos lugares que usam o BotAí. Faz trio com a Tagged e a Blimey.',
        etiquetas: ['App mobile', 'Concierge com IA', 'Em lançamento'],
        link: { rotulo: 'Conhecer o Boraí', href: 'https://appborai.com' },
        fraseQueGira: {
          antes: 'Já decidiu o que vai',
          palavras: [
            'viver',
            'conhecer',
            'provar',
            'descobrir',
            'visitar',
            'sentir',
            'apreciar',
            'reservar',
          ],
          depois: 'hoje?',
        },
        // O mesmo topo do appborai.com. Foto: Maurício Santos (Unsplash), Maresias, São Sebastião (SP).
        palco: {
          foto: {
            src: '/borai/hero-praia.webp',
            alt: 'Surfistas na praia ao fim da tarde',
          },
          tela: '/borai/foto-1-inicio.webp',
          avisos: [
            {
              titulo: 'Reserva confirmada',
              sub: 'mesa na varanda · 20:00',
              tipo: 'certo',
            },
            {
              titulo: 'Surf Clube Cambuci Dourado',
              sub: 'Cananéia · amanhã 7h · 3 pessoas',
              tipo: 'mare',
            },
          ],
          pedido: {
            quem: 'Viajante · Cananéia',
            texto: 'Aula de surfe amanhã cedo, somos três',
          },
        },
      },
      {
        // QIAO está abrindo aos poucos, por convite: nunca dizer que já está aberto a todos.
        id: 'qiao',
        tema: 'qiao',
        tipo: 'Produto próprio · Plataforma de vendas online',
        nome: 'QIAO',
        frase: 'A ponte entre sua venda e seu cliente.',
        descricao:
          'Venda seu produto digital pela internet sem montar loja. Você cadastra, recebe um link e divulga onde quiser. O cliente paga por Pix ou cartão, e o arquivo chega sozinho no e-mail dele.',
        pontos: [
          {
            nome: 'Cobra',
            texto:
              'Pix e cartão, com o dinheiro direto na sua conta do Mercado Pago.',
          },
          {
            nome: 'Entrega',
            texto: 'O arquivo sai assim que o pagamento é confirmado.',
          },
          {
            nome: 'Avisa',
            texto: 'Um e-mail a cada venda e um resumo por dia.',
          },
          {
            nome: 'Mostra',
            texto: 'Quem comprou, de onde veio, em que dia e em que horário.',
          },
        ],
        etiquetas: [
          'Pix e cartão',
          'Entrega automática',
          'Gráficos de venda',
          'Por convite',
        ],
        link: { rotulo: 'Conhecer o QIAO', href: 'https://qiao.tisunami.com' },
        simbolo: '/projetos/qiao-simbolo.svg',
        cenaNoAlto: '/projetos/qiao-ponte.svg',
      },
    ],
  },
  janelaIaFirst: {
    id: 'janela-ia-first',
    selo: 'IA first',
    titulo: 'IA com inteligência real',
    paragrafos: [
      'Usamos IA onde ela se destaca: velocidade na criação de componentes, POCs rápidas, geração de código que não vai para produção e testes.',
      'O código que vai para produção sempre passa por um processo criterioso de reavaliação do nosso time técnico, de nível especialista.',
      'É a junção do que existe de melhor em IA com o melhor do humano.',
    ],
    acao: { rotulo: 'Ver como funciona', href: '#ia-first' },
    fechar: 'Fechar',
  },
  faixa: {
    rotulo: 'O que fazemos, em resumo',
    itens: [
      'Software web',
      'Software mobile',
      'Games',
      'Chatbots',
      'Transformação digital',
      'Design system',
      'IA first',
    ],
  },
  faq: {
    id: 'perguntas',
    selo: 'Perguntas frequentes',
    titulo: 'Perguntas diretas, respostas diretas',
    descricao: 'O que mais nos perguntam antes de começar um projeto.',
    itens: [
      {
        pergunta: 'O que é a T.I.Sunami?',
        resposta:
          'Uma consultoria de T.I. IA first: um time pequeno e extremamente veloz que constrói software web e mobile, chatbots, games no navegador e design systems, e conduz a transformação digital de empresas.',
      },
      {
        pergunta: 'O que significa ser IA first?',
        resposta:
          'Usamos IA onde ela rende mais: criação de componentes, POCs rápidas, código que não vai para produção e testes. O que vai para produção sempre passa pela reavaliação criteriosa do nosso time técnico, de nível especialista.',
      },
      {
        pergunta: 'A IA escreve o código que vai para produção?',
        resposta:
          'Ela acelera o caminho, mas não decide sozinha. Todo código de produção é reavaliado por especialistas antes de ir ao ar.',
      },
      {
        pergunta: 'Que tipo de projeto vocês fazem?',
        resposta:
          'Seis frentes: software web (CRMs, atendimento e gestão), software mobile, games que rodam no navegador com Three.js, chatbots com a voz da marca, transformação digital com time completo e design system do zero à produção.',
      },
      {
        pergunta: 'Quanto tempo leva para construir um design system?',
        resposta:
          'No mercado, os números giram em torno de 2 anos. Na T.I.Sunami o tempo é bem menor: primeiro entendemos a regra de negócio, depois aceleramos o passo na criação dos componentes. Nossa estimativa gira em torno de 8 meses. Uma referência: levamos para código os 84 componentes complexos da plataforma +Unimed em 16 dias.',
      },
      {
        pergunta: 'Quanto tempo leva para fazer um game?',
        resposta:
          'Do zero ao pré-alpha, 6 meses, em tempo acelerado de desenvolvimento.',
      },
      {
        pergunta: 'E o meu CRM ou a minha solução web?',
        resposta: 'Nossa estimativa é de 1 ano.',
      },
      {
        pergunta: 'Por que vocês entregam em menos tempo?',
        resposta:
          'Porque a ideia da T.I.Sunami não é ganhar mais em projetos longos: é fazer a sua transformação digital rápido, para você ter resultado rápido. Nenhuma grande empresa enfrenta um problema tecnológico só, e um serviço bem feito nos garante todos os outros. Agimos rápido e com qualidade.',
      },
      {
        pergunta: 'Vocês têm produtos próprios?',
        resposta:
          'Sim, cinco: QIAO, plataforma de vendas online com Pix, cartão e entrega automática; Tagged, plataforma cívica com IA; Boraí, rede social de viagens com concierge; KARMIKA, MMORPG em tempo real no navegador; e PRUMO, gestão de obras direto do canteiro.',
      },
      {
        pergunta: 'Como começa um projeto?',
        resposta:
          'Você conta o que precisa pelo formulário de contato, a gente lê e responde no seu e-mail e marcamos uma conversa para desenhar a solução.',
      },
    ],
  },
  contato: {
    id: 'contato',
    selo: 'Contato',
    titulo: [{ texto: 'Chame' }, { texto: 'a onda', destaque: true }],
    descricao:
      'Conte em poucas linhas o que a sua empresa precisa. A mensagem cai direto com quem vai tocar o projeto.',
    passos: [
      'Você escreve o que precisa',
      'A gente lê e responde no seu e-mail',
      'Marcamos uma conversa para desenhar a solução',
    ],
    campos: {
      nome: { rotulo: 'Seu nome', dica: 'Como podemos te chamar' },
      email: { rotulo: 'Seu e-mail', dica: 'voce@empresa.com.br' },
      empresa: { rotulo: 'Empresa', dica: 'Onde você trabalha' },
      interesse: {
        rotulo: 'O que você procura',
        dica: 'opcional, marque quantos quiser',
        opcoes: [
          'Software web',
          'Software mobile',
          'Games',
          'Chatbots',
          'Transformação digital',
          'Design system',
        ],
      },
      mensagem: {
        rotulo: 'Sua mensagem',
        dica: 'O que você quer construir ou transformar?',
      },
    },
    opcional: 'opcional',
    acao: {
      rotulo: 'Enviar mensagem',
      enviando: 'Enviando…',
      aguarde: 'Enviando a sua mensagem. Não feche nem atualize a página.',
      demora:
        'Ainda enviando. Está levando mais que o normal, só mais um instante.',
    },
    sucesso: {
      titulo: 'Mensagem na corrente',
      descricao:
        'Recebemos o que você escreveu. A resposta chega no e-mail que você deixou.',
      acao: 'Escrever outra mensagem',
    },
    falha:
      'Não conseguimos enviar agora. Tente de novo em instantes: o que você escreveu continua aí.',
    erros: {
      nomeCurto: 'Diga como podemos te chamar.',
      nomeLongo: 'Nome muito longo.',
      emailInvalido: 'Confira o e-mail: é por ele que vamos responder.',
      emailLongo: 'E-mail muito longo.',
      empresaLonga: 'Nome de empresa muito longo.',
      mensagemCurta: 'Conte um pouco mais: uma ou duas frases já ajudam.',
      mensagemLonga: 'Mensagem muito longa: resuma em até 4.000 caracteres.',
    },
  },
  rodape: {
    chamada: 'Um fluxo que não pode ser parado.',
    rotuloNavegacao: 'Seções do site',
    links: [
      { rotulo: 'O que fazemos', href: '#servicos' },
      { rotulo: 'Feito em casa', href: '#projetos' },
      { rotulo: 'IA first', href: '#ia-first' },
      { rotulo: 'Perguntas', href: '#perguntas' },
      { rotulo: 'Contato', href: '#contato' },
    ],
    marca: {
      sigla: 'T.I.',
      nome: 'Sunami',
      simbolo: {
        src: '/marca/simbolo-tisunami.webp',
        largura: 1276,
        altura: 660,
      },
    },
    direitos: '© 2026 T.I.Sunami',
    dominio: { rotulo: 'tisunami.com', href: 'https://www.tisunami.com' },
    voltar: { rotulo: 'Voltar ao começo', href: '#topo' },
  },
})
