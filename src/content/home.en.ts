import { homeTemplateDataSchema } from '@/templates/HomeTemplate/HomeTemplate.schema'
import { homeConteudo as pt } from './home'
import { seletorDeIdioma } from './idiomas'

// Imagens, vídeo e símbolo são os mesmos da versão em português.
const [botai, karmika, tagged, borai, qiao] = pt.projetos.itens

/** Home in English. Same contract as the Portuguese one; only the words change. */
export const homeConteudoEn = homeTemplateDataSchema.parse({
  idioma: 'en',
  seo: {
    titulo:
      'T.I.Sunami | AI-first IT consultancy: software, AI and design systems',
    descricao:
      'A tidal wave of IT for your company: AI assets, digital transformation, design systems and web and mobile software, built by a small, extremely fast team.',
  },
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '#topo' },
    inicio: 'home',
    selo: 'AI first',
    produtos: [{ rotulo: 'BotAí', href: '/en/botai' }],
    acao: { rotulo: 'Contact', href: '#contato' },
    entrar: { rotulo: 'Log in', href: '/login' },
    idiomas: { rotulo: 'Site language', opcoes: seletorDeIdioma('en') },
  },
  hero: {
    selo: 'IT consultancy · AI first',
    titulo: [
      { texto: 'A crushing' },
      { texto: 'tidal wave', destaque: true },
      { texto: 'of tech' },
      { texto: 'solutions' },
    ],
    apoio:
      'A flow of change, information and technology that cannot be stopped. A small, extremely fast team building AI assets, web and mobile products and design systems that go to production.',
    acao: { rotulo: 'Feel the wave', href: '#numeros' },
    manifesto: [
      { texto: 'A flow that' },
      { texto: 'cannot', destaque: true },
      { texto: 'be stopped' },
    ],
    dicaRolagem: 'Scroll to feel the wave',
  },
  numeros: {
    id: 'numeros',
    selo: 'Proof, not promises',
    titulo: 'Numbers that came out of production',
    descricao:
      'Every number comes from a delivered project. Let it spin, drag it or click a card.',
    intervaloMs: 4200,
    itens: [
      {
        id: 'anos',
        valor: 10,
        unidade: 'years',
        rotulo: 'of software in production',
        contexto:
          'From the first commit to a live product used by real people.',
        origem: 'Track record',
      },
      {
        id: 'componentes',
        valor: 84,
        unidade: 'components',
        rotulo: 'complex ones, in 16 days',
        contexto:
          'The entire design system of the +Unimed platform taken to code, with the brand converted into tokens.',
        origem: 'Record',
      },
      {
        id: 'componentes-total',
        valor: 800,
        marcador: '+',
        unidade: 'components',
        rotulo: 'of design system delivered',
        contexto: 'The sum of every successful design system we have built.',
        origem: 'Design system',
      },
      {
        id: 'design-systems',
        valor: 4,
        unidade: 'design systems',
        rotulo: 'built from scratch',
        contexto:
          'Portobello, Delta Energia, Bosch and Unimed: from the base architecture to the component library.',
        origem: 'Design system',
      },
      {
        id: 'crm-energia',
        valor: 3,
        marcador: '+',
        unidade: 'years',
        rotulo: 'on the CRM of the free energy market',
        contexto:
          'Web and mobile in parallel, turning heavy business rules into screens users understand.',
        origem: 'Energy',
      },
      {
        id: 'produtos',
        valor: 4,
        unidade: 'products',
        rotulo: 'of our own, from idea to code',
        contexto:
          'Tagged, a civic platform with AI; Boraí, a travel social network with a concierge; KARMIKA, a real-time MMORPG in the browser; and PRUMO, construction management straight from the site.',
        origem: 'Own product',
      },
    ],
    rotulos: {
      deck: 'T.I.Sunami in numbers',
      anterior: 'Previous card',
      proximo: 'Next card',
      pausar: 'Pause the cards',
      retomar: 'Resume the cards',
      irPara: 'Go to card',
    },
  },
  servicos: {
    id: 'servicos',
    selo: 'What we do',
    titulo: 'Six fronts. One single wave.',
    descricao:
      'From CRM to games in the browser: choose where the transformation begins.',
    rotulos: {
      dica: 'Scroll over the featured panel or use the arrows',
      anterior: 'Previous service',
      proximo: 'Next service',
    },
    itens: [
      {
        id: 'web',
        titulo: 'Web software',
        chamada: 'The web solution you want, in the time you need.',
        descricao:
          'CRMs, customer service and management software for healthcare, hospitality, technology and your industry.',
        etiquetas: [
          'CRM',
          'Customer service',
          'Management',
          'Healthcare',
          'Hospitality',
        ],
      },
      {
        id: 'mobile',
        titulo: 'Mobile software',
        chamada: 'Your mobile business idea becomes real in our hands.',
        descricao:
          'Apps for supermarkets, shopping, social networks and the business you are still sketching. That is how PRUMO, our construction management app, was born.',
        etiquetas: ['Supermarkets', 'Shopping', 'Social networks', 'PRUMO'],
      },
      {
        id: 'games',
        titulo: 'Games',
        chamada: 'Everything your game needs to get off the drawing board.',
        descricao:
          'Games that run right in the browser, built with Three.js, with a design team that creates and develops the characters.',
        etiquetas: ['Three.js', 'Runs in the browser', 'Characters'],
      },
      {
        id: 'chatbots',
        titulo: 'Chatbots',
        chamada: 'Customer service with real personality and quality.',
        descricao:
          'Quality chatbots for your business: they answer in your brand voice, not like a robot.',
        etiquetas: ['Automated service', 'RAG', 'Brand voice'],
      },
      {
        id: 'transformacao',
        titulo: 'Digital transformation',
        chamada: 'Everything you need to transform your company.',
        descricao:
          'For companies that need to adapt to this new reality: teams with frontend, backend and product owner working at the same pace.',
        etiquetas: ['Frontend', 'Backend', 'P.O.', 'Full team'],
      },
      {
        id: 'design-system',
        titulo: 'Design system',
        chamada: 'From zero to production, in complex systems.',
        descricao:
          'A powerful, long-lasting web tool needs an efficient design system, with quality and easy maintenance. We are specialists: we have delivered design systems for several partner companies.',
        etiquetas: [
          'Zero to production',
          'Easy to maintain',
          '800+ components',
        ],
      },
    ],
  },
  iaFirst: {
    id: 'ia-first',
    selo: 'AI first',
    titulo: [
      { texto: 'AI with' },
      { texto: 'real intelligence', destaque: true },
    ],
    descricao:
      'We use AI where it shines: to gain speed. What goes to production is another conversation.',
    etapas: [
      {
        id: 'ia',
        papel: 'AI',
        titulo: 'AI accelerates',
        descricao: 'It comes in where it pays off most and gives us speed in:',
        itens: [
          'Building components',
          'Fast proofs of concept',
          'Code that does not go to production',
          'Tests',
        ],
      },
      {
        id: 'especialista',
        papel: 'Human',
        titulo: 'The specialist reviews',
        descricao:
          'Code that goes to production always goes through a rigorous review by our specialist-level technical team.',
      },
      {
        id: 'producao',
        papel: 'Production',
        titulo: 'Production receives',
        descricao: 'Only what passed the review gets here.',
        destaque: true,
      },
    ],
    fecho: [
      { texto: 'The best of AI' },
      { texto: 'with the best of humans', destaque: true },
    ],
  },
  projetos: {
    id: 'projetos',
    selo: 'Made in-house',
    titulo: 'We also build for ourselves',
    descricao:
      'Before taking the wave to your company, we test it on our own products.',
    itens: [
      {
        ...botai,
        tipo: 'Own product · AI that builds AIs',
        frase: 'Your virtual assistant. It books, you serve.',
        descricao:
          'Tell it what your company needs and it builds a tailor-made chatbot; the chat on this site is built with it. New: try for free our Microsoft 365 and Copilot Specialist, made with Acronsoft (in Portuguese).',
        etiquetas: [
          'Chatbot',
          'WhatsApp',
          'Microsoft 365',
          '7 days free',
          'From R$ 97',
        ],
        link: { rotulo: 'Discover BotAí', href: '/en/botai', externo: false },
        conversa: [
          { de: 'cliente', texto: 'Hi! Any slots for tomorrow?' },
          { de: 'assistente', texto: 'Sure: 10am or 3:30pm. Which one?' },
          { de: 'cliente', texto: '3:30pm, please.' },
          { de: 'assistente', texto: 'Booked. See you tomorrow at 3:30pm.' },
        ],
      },
      {
        ...karmika,
        tipo: 'Own game · MMORPG in the browser',
        frase: 'The MMORPG where every choice comes back to you.',
        descricao:
          'A real-time world running right in the browser, in closed beta with sign-ups open.',
        etiquetas: ['MMORPG', 'Real time', 'Browser'],
        link: { rotulo: 'Discover KARMIKA', href: 'https://karmikaonline.com' },
        imagem: {
          src: '/projetos/karmika.webp',
          alt: 'KARMIKA artwork: a medieval village of wood and stone with a fountain at its center.',
        },
      },
      {
        ...tagged,
        tipo: 'Own product · Civic platform with AI',
        frase: 'Your outrage never had anywhere to go. Now it does.',
        descricao: 'Your voice, our strength, changes everything.',
        etiquetas: ['Mobile app', 'AI', 'Citizenship'],
        link: { rotulo: 'Discover Tagged', href: 'https://apptagged.com' },
      },
      {
        ...borai,
        tipo: 'Own product · Travel social network',
        frase: 'Your personal travel concierge, in your pocket.',
        descricao:
          'A mobile-only travel social network with a concierge that chats with you and books at places that use BotAí. It forms a trio with Tagged and Blimey.',
        etiquetas: ['Mobile app', 'AI concierge', 'Launching'],
        link: { rotulo: 'Discover Boraí', href: 'https://appborai.com' },
        fraseQueGira: {
          antes: 'Have you decided what to',
          palavras: [
            'live',
            'discover',
            'taste',
            'explore',
            'visit',
            'feel',
            'enjoy',
            'book',
          ],
          depois: 'today?',
        },
        palco: {
          tela: '/borai/foto-1-inicio.webp',
          foto: {
            src: '/borai/hero-praia.webp',
            alt: 'Surfers on the beach in the late afternoon',
          },
          avisos: [
            {
              titulo: 'Booking confirmed',
              sub: 'table on the terrace · 8pm',
              tipo: 'certo',
            },
            {
              titulo: 'Surf Clube Cambuci Dourado',
              sub: 'Cananéia · tomorrow 7am · 3 people',
              tipo: 'mare',
            },
          ],
          pedido: {
            quem: 'Traveller · Cananéia',
            texto: 'Surf lesson early tomorrow, there are three of us',
          },
        },
      },
      {
        ...qiao,
        tipo: 'Own product · Online sales platform',
        frase: 'The bridge between your sale and your customer.',
        descricao:
          'Sell your digital product online without building a store. You register it, get a link and share it anywhere. The customer pays with Pix or card, and the file reaches their inbox on its own.',
        pontos: [
          {
            nome: 'Charges',
            texto:
              'Pix and card, with the money going straight to your Mercado Pago account.',
          },
          {
            nome: 'Delivers',
            texto: 'The file goes out as soon as the payment is confirmed.',
          },
          {
            nome: 'Notifies',
            texto: 'An e-mail for every sale and a daily summary.',
          },
          {
            nome: 'Shows',
            texto:
              'Who bought, where they came from, on what day and at what time.',
          },
        ],
        etiquetas: [
          'Pix and card',
          'Automatic delivery',
          'Sales charts',
          'By invitation',
        ],
        link: { rotulo: 'Discover QIAO', href: 'https://qiao.tisunami.com' },
      },
    ],
  },
  janelaIaFirst: {
    id: 'janela-ia-first',
    selo: 'AI first',
    titulo: 'AI with real intelligence',
    paragrafos: [
      'We use AI where it shines: speed in building components, fast proofs of concept, generating code that does not go to production, and tests.',
      'Code that goes to production always goes through a rigorous review by our specialist-level technical team.',
      'It is the best of AI combined with the best of humans.',
    ],
    acao: { rotulo: 'See how it works', href: '#ia-first' },
    fechar: 'Close',
  },
  faixa: {
    rotulo: 'What we do, in short',
    itens: [
      'Web software',
      'Mobile software',
      'Games',
      'Chatbots',
      'Digital transformation',
      'Design system',
      'AI first',
    ],
  },
  faq: {
    id: 'perguntas',
    selo: 'Frequently asked questions',
    titulo: 'Straight questions, straight answers',
    descricao: 'What people ask us most before starting a project.',
    itens: [
      {
        pergunta: 'What is T.I.Sunami?',
        resposta:
          'An AI-first IT consultancy: a small, extremely fast team that builds web and mobile software, chatbots, browser games and design systems, and leads the digital transformation of companies.',
      },
      {
        pergunta: 'What does AI first mean?',
        resposta:
          'We use AI where it pays off most: building components, fast proofs of concept, code that does not go to production, and tests. What goes to production always goes through a rigorous review by our specialist-level technical team.',
      },
      {
        pergunta: 'Does AI write the code that goes to production?',
        resposta:
          'It speeds up the path, but it does not decide alone. All production code is reviewed by specialists before it goes live.',
      },
      {
        pergunta: 'What kind of projects do you take on?',
        resposta:
          'Six fronts: web software (CRMs, customer service and management), mobile software, games that run in the browser with Three.js, chatbots in your brand voice, digital transformation with a full team, and design systems from zero to production.',
      },
      {
        pergunta: 'How long does it take to build a design system?',
        resposta:
          'In the market, the numbers point to around 2 years. At T.I.Sunami it takes far less: first we understand the business rules, then we pick up the pace building the components. Our estimate is around 8 months. One reference: we took the 84 complex components of the +Unimed platform to code in 16 days.',
      },
      {
        pergunta: 'How long does it take to make a game?',
        resposta:
          'From zero to pre-alpha, 6 months of accelerated development.',
      },
      {
        pergunta: 'What about my CRM or my web solution?',
        resposta: 'Our estimate is 1 year.',
      },
      {
        pergunta: 'Why do you deliver in less time?',
        resposta:
          'Because the idea behind T.I.Sunami is not to earn more from long projects: it is to make your digital transformation fast, so you get results fast. No large company faces just one technology problem, and a job well done earns us all the others. We move fast, with quality.',
      },
      {
        pergunta: 'Do you have products of your own?',
        resposta:
          'Yes, five: QIAO, an online sales platform with Pix, card and automatic delivery; Tagged, a civic platform with AI; Boraí, a travel social network with a concierge; KARMIKA, a real-time MMORPG in the browser; and PRUMO, construction management straight from the site.',
      },
      {
        pergunta: 'How does a project start?',
        resposta:
          'You tell us what you need through the contact form, we read it and reply by e-mail, and we book a call to design the solution.',
      },
    ],
  },
  contato: {
    id: 'contato',
    selo: 'Contact',
    titulo: [{ texto: 'Call' }, { texto: 'the wave', destaque: true }],
    descricao:
      'Tell us in a few lines what your company needs. The message goes straight to the person who will run the project.',
    passos: [
      'You write what you need',
      'We read it and reply by e-mail',
      'We book a call to design the solution',
    ],
    campos: {
      nome: { rotulo: 'Your name', dica: 'What should we call you' },
      email: { rotulo: 'Your e-mail', dica: 'you@company.com' },
      empresa: { rotulo: 'Company', dica: 'Where you work' },
      interesse: {
        rotulo: 'What you are looking for',
        dica: 'optional, pick as many as you like',
        opcoes: [
          'Web software',
          'Mobile software',
          'Games',
          'Chatbots',
          'Digital transformation',
          'Design system',
        ],
      },
      mensagem: {
        rotulo: 'Your message',
        dica: 'What do you want to build or transform?',
      },
    },
    opcional: 'optional',
    acao: {
      rotulo: 'Send message',
      enviando: 'Sending…',
      aguarde: 'Sending your message. Please do not close or refresh the page.',
      demora:
        'Still sending. It is taking longer than usual, just a moment more.',
    },
    sucesso: {
      titulo: 'Message in the current',
      descricao:
        'We got what you wrote. The reply will arrive at the e-mail you left.',
      acao: 'Write another message',
    },
    falha:
      'We could not send it right now. Try again in a moment: what you wrote is still there.',
    erros: {
      nomeCurto: 'Tell us what to call you.',
      nomeLongo: 'That name is too long.',
      emailInvalido: 'Check the e-mail: that is where we will reply.',
      emailLongo: 'That e-mail is too long.',
      empresaLonga: 'That company name is too long.',
      mensagemCurta:
        'Tell us a little more: one or two sentences already help.',
      mensagemLonga: 'Message too long: keep it under 4,000 characters.',
    },
  },
  rodape: {
    chamada: 'A flow that cannot be stopped.',
    rotuloNavegacao: 'Site sections',
    links: [
      { rotulo: 'What we do', href: '#servicos' },
      { rotulo: 'Made in-house', href: '#projetos' },
      { rotulo: 'AI first', href: '#ia-first' },
      { rotulo: 'Questions', href: '#perguntas' },
      { rotulo: 'Contact', href: '#contato' },
    ],
    marca: pt.rodape.marca,
    direitos: '© 2026 T.I.Sunami',
    dominio: { rotulo: 'tisunami.com', href: 'https://www.tisunami.com/en' },
    voltar: { rotulo: 'Back to the top', href: '#topo' },
  },
})
