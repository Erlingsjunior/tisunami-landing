import { vitrineDeNegociosDataSchema } from '@/components/VitrineDeNegocios/VitrineDeNegocios.schema'

/**
 * Vitrine da aba do Dave: o chatbot que a gente cria atendendo junto com a
 * Suíte de aplicativos, em vários tipos de negócio. Cada cena é uma conversa
 * curta; `noPasso` diz depois de qual fala (0 = a primeira) a coisa aparece na
 * Suíte ou o aviso chega à equipe. [[Assim]] vira botão de resposta rápida.
 * Nomes de pessoas e negócios são de exemplo.
 *
 * REGRA DAS FOTOS: a conversa, a janela da Suíte, o aviso e a legenda de cada
 * cena precisam bater com a foto (quantas pessoas, homem ou mulher, idade,
 * lugar, o que estão fazendo). Cada cena tem um comentário "FOTO:" dizendo o
 * que a imagem mostra. Quem trocar a foto troca também o texto, nas 3 línguas.
 */
export const vitrineDeNegociosConteudo = vitrineDeNegociosDataSchema.parse({
  id: 'vitrine',
  selo: 'Dave + Suíte de aplicativos',
  titulo: 'O Dave cria o assistente do seu negócio, seja qual for',
  descricao:
    'Você conta como funciona o seu negócio; o Dave monta um assistente que atende no WhatsApp, marca, anota pedidos e tira dúvidas. Ele trabalha junto com a Suíte: tudo cai na agenda e nos pedidos na hora, e a equipe é avisada.',
  beneficios: [
    {
      icone: 'relogio',
      titulo: 'Atende 24 horas',
      texto: 'Responde na hora, de madrugada ou no meio do expediente lotado.',
    },
    {
      icone: 'agenda',
      titulo: 'Marca e remarca',
      texto:
        'Vê os horários livres de verdade e confirma só quando a agenda confirmou.',
    },
    {
      icone: 'pedido',
      titulo: 'Pedidos e reservas',
      texto:
        'Mostra o cardápio e o catálogo com preço certo e manda o pedido para quem prepara.',
    },
    {
      icone: 'sino',
      titulo: 'Equipe avisada',
      texto:
        'Cada novidade chega para a pessoa certa, sem ninguém precisar ficar no celular.',
    },
  ],
  chamada: {
    titulo: 'Veja isso funcionando no seu negócio, hoje.',
    texto:
      'Conte para o Dave como é o seu dia a dia. Em minutos o seu assistente está pronto para testar, grátis.',
    botao: 'Criar meu assistente',
    href: '#criar',
  },
  rotulos: {
    negocios: 'Tipos de negócio',
    conversa: 'O cliente pede',
    suite: 'A Suíte registra',
    equipe: 'A equipe recebe',
    assistente: 'Assistente',
    online: 'online agora',
    digitando: 'O assistente está digitando',
    novo: 'novo',
    pausar: 'Pausar',
    continuar: 'Continuar',
    anterior: 'Negócio anterior',
    proximo: 'Próximo negócio',
    rodape:
      'O assistente enxerga a agenda, o catálogo, o estoque e os pedidos da Suíte. Ele só diz "confirmado" depois que a Suíte confirmou, e o que é conta simples roda sem gastar IA.',
    destaque: 'Destaque',
    irPara: 'Ver',
    deslize: 'Deslize para ver outros negócios',
    semAviso: 'Equipe online, atendendo os outros clientes.',
    sincronizado: 'Sincronizado agora',
  },
  cenas: [
    // FOTO (mesa.jpg): três amigas comemorando, brindando com drinks e um
    // copo de uísque numa mesa de jantar à luz de velas, roupas de festa.
    {
      id: 'restaurante',
      foto: '/vitrine/mesa.jpg',
      legenda:
        'Três amigas brindando à mesa de um restaurante, à luz de velas.',
      destaque: true,
      icone: '🍽️',
      nome: 'Mesa do restaurante',
      resumo:
        'Uma telinha em cada mesa: a turma pede mais uma rodada e a sobremesa sem esperar o garçom, e o pedido vai direto para o bar e a cozinha.',
      tela: 'mesa',
      rotuloTela: 'Mesa 7',
      conversa: [
        {
          de: 'cliente',
          texto: 'Oi! Estamos comemorando 🎉 Manda mais uma rodada igual?',
        },
        {
          de: 'bot',
          texto:
            'Parabéns! 🥂 Saindo mais 2 drinks da casa e 1 uísque: R$ 96. Querem uma sobremesa para dividir? [[Petit gâteau]] [[Ver sobremesas]]',
        },
        { de: 'cliente', texto: 'Petit gâteau, com 3 colheres 😋' },
        {
          de: 'bot',
          texto:
            'Anotado ✅ A rodada já está indo e o petit gâteau sai em 12 minutos, com 3 colheres. Boa comemoração!',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Salão',
        resumo: 'Hoje: 42 pedidos · 9 mesas ocupadas',
        itens: [
          {
            hora: '20:00',
            texto: 'Mesa 12 · reserva de 4',
            detalhe: 'Aniversário',
          },
          {
            texto: 'Mesa 7 · 2 drinks + 1 uísque',
            detalhe: 'Mais uma rodada',
            noPasso: 1,
            estados: [{ noPasso: 1, rotulo: 'No bar' }],
          },
          {
            texto: 'Mesa 7 · petit gâteau',
            detalhe: 'Para dividir · 3 colheres',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Na cozinha' }],
          },
          {
            texto: 'Mesa 4 · 2 sobremesas',
            detalhe: 'Garçom Léo',
            estados: [{ noPasso: 0, rotulo: 'Servido' }],
          },
        ],
      },
      aviso: {
        quem: 'Garçom Léo',
        texto:
          'Mesa 7 está comemorando: levar a rodada e o petit gâteau com 3 colheres.',
        noPasso: 3,
      },
    },
    // FOTO (reserva.jpg): clientes de cabelos brancos (uma senhora e
    // senhores) almoçando na varanda envidraçada de um bistrô movimentado.
    {
      id: 'reserva',
      icone: '🥂',
      nome: 'Reserva de mesa',
      resumo:
        'A cliente reserva pelo WhatsApp, já vê o cardápio e o salão fica sabendo quem chega, quando e o que está comemorando.',
      foto: '/vitrine/reserva.jpg',
      legenda:
        'Clientes de cabelos brancos almoçando na varanda envidraçada de um bistrô.',
      tela: 'celular',
      rotuloTela: 'Cantina da Praça',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Boa tarde! Queria reservar uma mesa para 4 pessoas no almoço de domingo.',
        },
        {
          de: 'bot',
          texto:
            'Boa tarde! 😊 Domingo no almoço temos mesa no salão ou na varanda envidraçada. Qual prefere? [[Salão]] [[Varanda]]',
        },
        {
          de: 'cliente',
          texto:
            'Na varanda, às 12h30, por favor. É o aniversário do meu marido.',
        },
        {
          de: 'bot',
          texto:
            'Reservado: domingo, 12:30, 4 pessoas na varanda ✅ Já avisei a equipe do aniversário. Quer ver o cardápio? [[Entradas]] [[Pratos]] [[Sobremesas]]',
        },
      ],
      suite: {
        ferramenta: 'Reservas',
        titulo: 'Domingo',
        resumo: 'Domingo: 18 reservas · 64 lugares',
        itens: [
          { hora: '12:00', texto: 'Família Souza · 6', detalhe: 'Salão' },
          {
            hora: '12:30',
            texto: 'Dona Teresa · 4',
            detalhe: 'Varanda · aniversário',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Confirmada' }],
          },
          { hora: '13:30', texto: 'Pedro Lins · 2', detalhe: 'Salão' },
          { hora: '14:00', texto: 'Grupo Lima · 8', detalhe: 'Varanda' },
        ],
      },
      aviso: {
        quem: 'Salão',
        texto:
          'Domingo 12:30: Dona Teresa, 4 pessoas na varanda. Aniversário do marido.',
        noPasso: 3,
      },
    },
    // FOTO (consultorio.jpg): médico (homem, jaleco escrito "Kim, M.D.") com
    // uma prancheta, conversando com um casal de idosos: a senhora de rosa e o
    // senhor de camisa estampada, abraçado a ela. Quem escreve é o senhor.
    {
      id: 'consultorio',
      foto: '/vitrine/consultorio.jpg',
      legenda:
        'Médico de jaleco conversando com um casal de idosos no consultório.',
      icone: '🩺',
      nome: 'Consultório',
      resumo:
        'O paciente marca pelo WhatsApp, até a consulta do casal junto; a recepção vê na agenda do médico e ninguém precisa atender o telefone.',
      tela: 'celular',
      rotuloTela: 'Clínica Bem-Estar',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Boa tarde. Aqui é o Antônio Prado. Gostaria de marcar o retorno com o Dr. Kim, para mim e para a minha esposa.',
        },
        {
          de: 'bot',
          texto:
            'Boa tarde, Sr. Antônio! 😊 O Dr. Kim pode atender os dois juntos na quinta: [[9:00]] [[14:30]] [[outro dia]]',
        },
        {
          de: 'cliente',
          texto: 'Às 14h30 está ótimo. Precisamos levar os exames?',
        },
        {
          de: 'bot',
          texto:
            'Marcado: quinta, 14:30, o senhor e a Dona Lúcia com o Dr. Kim ✅ Tragam os exames e a carteirinha do convênio. Lembro o senhor na véspera.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Dr. Kim · quinta',
        resumo: 'Quinta: 11 consultas · 2 horários livres',
        itens: [
          { hora: '09:00', texto: 'Marcos Lima', detalhe: 'Retorno' },
          {
            hora: '14:30',
            texto: 'Antônio e Lúcia Prado',
            detalhe: 'Retorno do casal · convênio',
            noPasso: 3,
          },
          { hora: '16:00', texto: 'Paulo Reis', detalhe: 'Primeira consulta' },
          { hora: '17:00', texto: 'Rita Alves', detalhe: 'Retorno' },
        ],
      },
      aviso: {
        quem: 'Recepção',
        texto:
          'Retorno do casal Prado com o Dr. Kim na quinta, 14:30. Vão trazer os exames.',
        noPasso: 3,
      },
    },
    // FOTO (pizzaria.jpg): turma de amigas jovens mordendo fatias de pizza de
    // pepperoni com muito queijo, num salão escuro de bar/pizzaria.
    {
      id: 'pizzaria',
      foto: '/vitrine/pizzaria.jpg',
      legenda: 'Amigas comendo fatias de pizza de pepperoni com muito queijo.',
      icone: '🍕',
      nome: 'Pizzaria',
      resumo:
        'A turma pede mais uma sem levantar da mesa, com o preço certo do cardápio, direto na tela da cozinha.',
      tela: 'celular',
      rotuloTela: 'Pizzaria Forno a Lenha',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Oi! Estamos na mesa 4 e a de pepperoni já acabou 😅 Manda mais uma?',
        },
        {
          de: 'bot',
          texto:
            'Sai mais uma! 🍕 Qual tamanho? [[Média · R$ 48]] [[Grande · R$ 62]]',
        },
        { de: 'cliente', texto: 'Grande, com queijo extra, por favor!' },
        {
          de: 'bot',
          texto:
            'Pedido nº 418 na cozinha ✅ Grande de pepperoni com queijo extra: R$ 70. Chega na mesa 4 em uns 20 minutos!',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Cozinha',
        resumo: 'Hoje: 37 pedidos · forno a 400 °C',
        itens: [
          {
            texto: 'Nº 416 · calabresa média',
            detalhe: 'Mesa 2',
            estados: [{ noPasso: 0, rotulo: 'Servido' }],
          },
          {
            texto: 'Nº 417 · 2 médias',
            detalhe: 'Entrega',
            estados: [{ noPasso: 0, rotulo: 'Saiu para entrega' }],
          },
          {
            texto: 'Nº 418 · grande pepperoni',
            detalhe: 'Mesa 4 · queijo extra',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'No forno' }],
          },
          {
            texto: 'Nº 415 · 3 grandes',
            detalhe: 'Retirada',
            estados: [{ noPasso: 0, rotulo: 'Pronto' }],
          },
        ],
      },
      aviso: {
        quem: 'Cozinha',
        texto: 'Nº 418: grande de pepperoni com queijo extra para a mesa 4.',
        noPasso: 3,
      },
    },
    // FOTO (barbearia.jpg): barbeiro jovem (máscara preta, luvas, braços
    // tatuados, avental) secando o cabelo de um cliente jovem de barba, que
    // está sorrindo.
    {
      id: 'barbearia',
      foto: '/vitrine/barbearia.jpg',
      legenda:
        'Barbeiro finalizando o cabelo de um cliente de barba, que sorri.',
      icone: '💈',
      nome: 'Barbearia',
      resumo:
        'O cliente marca corte e barba sozinho, nos horários livres, e ainda pede para separar um produto para levar.',
      tela: 'celular',
      rotuloTela: 'Barbearia do Beto',
      conversa: [
        {
          de: 'cliente',
          texto: 'Fala! Tem horário amanhã para corte e barba?',
        },
        {
          de: 'bot',
          texto:
            'Tem sim! 💈 Corte + barba com o Beto leva 1 hora, R$ 70. Amanhã tenho: [[14:00]] [[16:00]] [[18:30]]',
        },
        { de: 'cliente', texto: '16h. Separa um óleo de barba para mim?' },
        {
          de: 'bot',
          texto:
            'Marcado: amanhã, 16:00, corte + barba com o Beto ✅ Separei 1 óleo para barba (R$ 39) para você levar.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Beto · amanhã',
        resumo: 'Amanhã: 14 horários · 3 livres',
        itens: [
          { hora: '14:00', texto: 'Rafael Costa', detalhe: 'Corte' },
          {
            hora: '16:00',
            texto: 'Carlos Dias',
            detalhe: 'Corte + barba · 1h',
            noPasso: 3,
          },
          {
            texto: '1 óleo para barba separado',
            detalhe: 'Para Carlos · estoque: 4',
            noPasso: 3,
          },
          { hora: '15:00', texto: 'Diego Alves', detalhe: 'Barba' },
          { hora: '17:00', texto: 'Thiago Reis', detalhe: 'Corte infantil' },
        ],
      },
      aviso: {
        quem: 'Beto',
        texto:
          'Carlos marcou corte + barba amanhã às 16:00 e pediu um óleo para barba.',
        noPasso: 3,
      },
    },
    // FOTO (unhas.jpg): close da mão de uma cliente com alongamento em gel,
    // tom nude e formato amendoado, sendo feito pela manicure; cabine de luz UV.
    {
      id: 'unhas',
      foto: '/vitrine/unhas.jpg',
      legenda:
        'Manicure fazendo alongamento em gel, nude e amendoado, nas unhas de uma cliente.',
      icone: '💅',
      nome: 'Salão de unhas',
      resumo:
        'O assistente explica cada serviço com preço e tempo, e marca com a profissional que tem horário.',
      tela: 'celular',
      rotuloTela: 'Studio Júlia Nails',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Vocês fazem alongamento em gel? Queria nude, formato amendoado.',
        },
        {
          de: 'bot',
          texto:
            'Fazemos! 💅 Alongamento em gel: R$ 140, leva umas 2 horas. Sábado a Júlia tem: [[9:00]] [[13:00]]',
        },
        { de: 'cliente', texto: '13h!' },
        {
          de: 'bot',
          texto:
            'Fechado: sábado às 13:00 com a Júlia ✅ Nude amendoado anotado. Venha sem esmalte, tá?',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Júlia · sábado',
        resumo: 'Sábado: 9 atendimentos · 1 livre',
        itens: [
          { hora: '09:00', texto: 'Bia Santos', detalhe: 'Pé e mão' },
          {
            hora: '13:00',
            texto: 'Larissa Melo',
            detalhe: 'Gel nude amendoado · 2h',
            noPasso: 3,
          },
          {
            hora: '16:00',
            texto: 'Camila Rocha',
            detalhe: 'Esmaltação em gel',
          },
          { hora: '11:00', texto: 'Paula Dias', detalhe: 'Manicure' },
        ],
      },
      aviso: {
        quem: 'Júlia',
        texto: 'Novo alongamento em gel no sábado às 13:00: nude, amendoado.',
        noPasso: 3,
      },
    },
    // FOTO (tatuador.jpg): tatuador (homem, boné preto, barba, luvas)
    // tatuando a parte de cima do braço de um rapaz de regata e óculos; o
    // desenho ainda está no decalque roxo; ring light ao fundo.
    {
      id: 'tatuador',
      foto: '/vitrine/tatuador.jpg',
      legenda:
        'Tatuador de boné tatuando o braço de um cliente de regata e óculos.',
      icone: '🖋️',
      nome: 'Estúdio de tatuagem',
      resumo:
        'O cliente marca a próxima sessão sozinho, já sabendo o tempo e o sinal, sem o tatuador largar a máquina.',
      tela: 'celular',
      rotuloTela: 'Rafa Tattoo',
      conversa: [
        { de: 'cliente', texto: 'E aí! Bora marcar a 2ª sessão do braço?' },
        {
          de: 'bot',
          texto:
            'Bora! 🖋️ Pelo projeto, a 2ª sessão do braço leva umas 3 horas. O Rafa tem: [[sexta 14:00]] [[sábado 10:00]]',
        },
        { de: 'cliente', texto: 'Sábado 10h. Preciso pagar sinal de novo?' },
        {
          de: 'bot',
          texto:
            'Não precisa, o sinal da 1ª sessão já cobre ✅ Marcado: sábado, 10:00, 2ª sessão do braço. Venha de regata e bem alimentado!',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Rafa · sábado',
        resumo: 'Esta semana: 6 sessões · 3 orçamentos',
        itens: [
          {
            hora: '10:00',
            texto: 'Lucas Mendes',
            detalhe: 'Braço · 2ª sessão · 3h',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Sinal já pago' }],
          },
          { hora: '14:00', texto: 'Bruna Alves', detalhe: 'Rosa no ombro' },
          {
            hora: '17:00',
            texto: 'Orçamento: fineline no pulso',
            detalhe: 'Esperando referência',
          },
          { hora: '19:00', texto: 'Nina Costa', detalhe: 'Retoque' },
        ],
      },
      aviso: {
        quem: 'Rafa',
        texto: 'Lucas marcou a 2ª sessão do braço: sábado, 10:00, 3 horas.',
        noPasso: 3,
      },
    },
  ],
})

/** English version (ready for /en/botai). Same photos: see the FOTO notes above. */
export const vitrineDeNegociosConteudoEn = vitrineDeNegociosDataSchema.parse({
  id: 'vitrine',
  selo: 'Dave + the app Suite',
  titulo: 'Dave builds the assistant for your business, whatever it is',
  descricao:
    'Tell Dave how your business works; he builds an assistant that answers on WhatsApp, books, takes orders and answers questions. It works with the Suite: everything lands on the calendar and the orders right away, and the team gets the alert.',
  beneficios: [
    {
      icone: 'relogio',
      titulo: 'Open 24 hours',
      texto:
        'Answers right away, late at night or in the middle of a packed day.',
    },
    {
      icone: 'agenda',
      titulo: 'Books and reschedules',
      texto:
        'Sees the real free slots and confirms only after the calendar has confirmed.',
    },
    {
      icone: 'pedido',
      titulo: 'Orders and bookings',
      texto:
        'Shows the menu and catalog with the right prices and sends the order to whoever makes it.',
    },
    {
      icone: 'sino',
      titulo: 'Team in the loop',
      texto:
        'Every update reaches the right person, with nobody glued to the phone.',
    },
  ],
  chamada: {
    titulo: 'See this working in your business, today.',
    texto:
      'Tell Dave about your day to day. In minutes your assistant is ready to try, for free.',
    botao: 'Build my assistant',
    href: '#criar',
  },
  rotulos: {
    negocios: 'Kinds of business',
    conversa: 'The customer asks',
    suite: 'The Suite records',
    equipe: 'The team gets it',
    assistente: 'Assistant',
    online: 'online now',
    digitando: 'The assistant is typing',
    novo: 'new',
    pausar: 'Pause',
    continuar: 'Resume',
    anterior: 'Previous business',
    proximo: 'Next business',
    rodape:
      'The assistant sees the Suite’s calendar, catalog, stock and orders. It only says "confirmed" after the Suite has confirmed, and simple math runs without spending AI.',
    destaque: 'Highlight',
    irPara: 'Show',
    deslize: 'Swipe to see other businesses',
    semAviso: 'Team online, serving other customers.',
    sincronizado: 'Synced just now',
  },
  cenas: [
    {
      id: 'restaurante',
      foto: '/vitrine/mesa.jpg',
      legenda: 'Three friends toasting at a candlelit restaurant table.',
      destaque: true,
      icone: '🍽️',
      nome: 'Restaurant table',
      resumo:
        'A small screen on every table: the group orders another round and dessert without waiting for the waiter, straight to the bar and the kitchen.',
      tela: 'mesa',
      rotuloTela: 'Table 7',
      conversa: [
        {
          de: 'cliente',
          texto: 'Hi! We’re celebrating 🎉 Can we get the same round again?',
        },
        {
          de: 'bot',
          texto:
            'Congrats! 🥂 2 house cocktails and 1 whisky coming up: $26. A dessert to share? [[Lava cake]] [[See desserts]]',
        },
        { de: 'cliente', texto: 'Lava cake, with 3 spoons 😋' },
        {
          de: 'bot',
          texto:
            'Got it ✅ Your round is on its way and the lava cake comes out in 12 minutes, with 3 spoons. Enjoy the party!',
        },
      ],
      suite: {
        ferramenta: 'Orders',
        titulo: 'Dining room',
        resumo: 'Today: 42 orders · 9 tables seated',
        itens: [
          {
            hora: '8:00 PM',
            texto: 'Table 12 · booking for 4',
            detalhe: 'Birthday',
          },
          {
            texto: 'Table 7 · 2 cocktails + 1 whisky',
            detalhe: 'Another round',
            noPasso: 1,
            estados: [{ noPasso: 1, rotulo: 'At the bar' }],
          },
          {
            texto: 'Table 7 · lava cake',
            detalhe: 'To share · 3 spoons',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'In the kitchen' }],
          },
          {
            texto: 'Table 4 · 2 desserts',
            detalhe: 'Waiter Leo',
            estados: [{ noPasso: 0, rotulo: 'Served' }],
          },
        ],
      },
      aviso: {
        quem: 'Waiter Leo',
        texto:
          'Table 7 is celebrating: bring the round and the lava cake with 3 spoons.',
        noPasso: 3,
      },
    },
    {
      id: 'reserva',
      icone: '🥂',
      nome: 'Table booking',
      resumo:
        'The guest books on WhatsApp, sees the menu right away, and the floor team knows who is coming, when, and what they are celebrating.',
      foto: '/vitrine/reserva.jpg',
      legenda:
        'Grey-haired guests having lunch on the glassed-in terrace of a bistro.',
      tela: 'celular',
      rotuloTela: 'Cantina da Praça',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Good afternoon! I’d like to book a table for 4 for Sunday lunch.',
        },
        {
          de: 'bot',
          texto:
            'Good afternoon! 😊 For Sunday lunch we have tables in the dining room or on the glassed-in terrace. Which do you prefer? [[Dining room]] [[Terrace]]',
        },
        {
          de: 'cliente',
          texto: 'The terrace, at 12:30, please. It’s my husband’s birthday.',
        },
        {
          de: 'bot',
          texto:
            'Booked: Sunday, 12:30 PM, 4 people on the terrace ✅ I’ve told the team about the birthday. Want to see the menu? [[Starters]] [[Mains]] [[Desserts]]',
        },
      ],
      suite: {
        ferramenta: 'Bookings',
        titulo: 'Sunday',
        resumo: 'Sunday: 18 bookings · 64 seats',
        itens: [
          {
            hora: '12:00 PM',
            texto: 'Souza family · 6',
            detalhe: 'Dining room',
          },
          {
            hora: '12:30 PM',
            texto: 'Mrs. Teresa · 4',
            detalhe: 'Terrace · birthday',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Confirmed' }],
          },
          { hora: '1:30 PM', texto: 'Pedro Lins · 2', detalhe: 'Dining room' },
          { hora: '2:00 PM', texto: 'Lima group · 8', detalhe: 'Terrace' },
        ],
      },
      aviso: {
        quem: 'Floor team',
        texto:
          'Sunday 12:30 PM: Mrs. Teresa, 4 people on the terrace. Her husband’s birthday.',
        noPasso: 3,
      },
    },
    {
      id: 'consultorio',
      foto: '/vitrine/consultorio.jpg',
      legenda:
        'Doctor in a white coat talking with an older couple at the office.',
      icone: '🩺',
      nome: 'Doctor’s office',
      resumo:
        'The patient books on WhatsApp, even a joint visit for a couple; the front desk sees it on the doctor’s calendar and nobody has to pick up the phone.',
      tela: 'celular',
      rotuloTela: 'Bem-Estar Clinic',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Good afternoon. This is Antônio Prado. I would like to book a follow-up with Dr. Kim, for myself and my wife.',
        },
        {
          de: 'bot',
          texto:
            'Good afternoon, Mr. Prado! 😊 Dr. Kim can see you both together on Thursday: [[9:00 AM]] [[2:30 PM]] [[another day]]',
        },
        {
          de: 'cliente',
          texto: '2:30 is perfect. Should we bring our test results?',
        },
        {
          de: 'bot',
          texto:
            'Booked: Thursday, 2:30 PM, you and Mrs. Lúcia with Dr. Kim ✅ Please bring the test results and your insurance card. I’ll remind you the day before.',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Dr. Kim · Thursday',
        resumo: 'Thursday: 11 visits · 2 open slots',
        itens: [
          { hora: '9:00 AM', texto: 'Marcos Lima', detalhe: 'Follow-up' },
          {
            hora: '2:30 PM',
            texto: 'Antônio and Lúcia Prado',
            detalhe: 'Couple’s follow-up · insurance',
            noPasso: 3,
          },
          { hora: '4:00 PM', texto: 'Paulo Reis', detalhe: 'First visit' },
          { hora: '5:00 PM', texto: 'Rita Alves', detalhe: 'Follow-up' },
        ],
      },
      aviso: {
        quem: 'Front desk',
        texto:
          'Follow-up for the Prado couple with Dr. Kim, Thursday 2:30 PM. They’ll bring their results.',
        noPasso: 3,
      },
    },
    {
      id: 'pizzaria',
      foto: '/vitrine/pizzaria.jpg',
      legenda: 'Friends biting into cheesy slices of pepperoni pizza.',
      icone: '🍕',
      nome: 'Pizzeria',
      resumo:
        'The group orders another one without leaving the table, with the right menu price, straight to the kitchen screen.',
      tela: 'celular',
      rotuloTela: 'Forno a Lenha Pizzeria',
      conversa: [
        {
          de: 'cliente',
          texto: 'Hi! We’re at table 4 and the pepperoni is gone 😅 One more?',
        },
        {
          de: 'bot',
          texto:
            'One more coming! 🍕 What size? [[Medium · $14]] [[Large · $18]]',
        },
        { de: 'cliente', texto: 'Large, with extra cheese, please!' },
        {
          de: 'bot',
          texto:
            'Order #418 is in the kitchen ✅ Large pepperoni with extra cheese: $20. It reaches table 4 in about 20 minutes!',
        },
      ],
      suite: {
        ferramenta: 'Orders',
        titulo: 'Kitchen',
        resumo: 'Today: 37 orders · oven at 750 °F',
        itens: [
          {
            texto: '#416 · medium calabresa',
            detalhe: 'Table 2',
            estados: [{ noPasso: 0, rotulo: 'Served' }],
          },
          {
            texto: '#417 · 2 mediums',
            detalhe: 'Delivery',
            estados: [{ noPasso: 0, rotulo: 'Out for delivery' }],
          },
          {
            texto: '#418 · large pepperoni',
            detalhe: 'Table 4 · extra cheese',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'In the oven' }],
          },
          {
            texto: '#415 · 3 larges',
            detalhe: 'Pickup',
            estados: [{ noPasso: 0, rotulo: 'Ready' }],
          },
        ],
      },
      aviso: {
        quem: 'Kitchen',
        texto: '#418: large pepperoni with extra cheese for table 4.',
        noPasso: 3,
      },
    },
    {
      id: 'barbearia',
      foto: '/vitrine/barbearia.jpg',
      legenda: 'Barber finishing the hair of a smiling bearded client.',
      icone: '💈',
      nome: 'Barbershop',
      resumo:
        'The client books a cut and beard trim on his own, in the free slots, and asks to set aside a product to take home.',
      tela: 'celular',
      rotuloTela: 'Beto’s Barbershop',
      conversa: [
        { de: 'cliente', texto: 'Hey! Any slot tomorrow for a cut and beard?' },
        {
          de: 'bot',
          texto:
            'Sure! 💈 Cut + beard with Beto takes 1 hour, $20. Tomorrow I have: [[2:00 PM]] [[4:00 PM]] [[6:30 PM]]',
        },
        { de: 'cliente', texto: '4 PM. Can you set aside a beard oil for me?' },
        {
          de: 'bot',
          texto:
            'Booked: tomorrow, 4:00 PM, cut + beard with Beto ✅ I set aside 1 beard oil ($12) for you to take.',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Beto · tomorrow',
        resumo: 'Tomorrow: 14 slots · 3 open',
        itens: [
          { hora: '2:00 PM', texto: 'Rafael Costa', detalhe: 'Cut' },
          {
            hora: '4:00 PM',
            texto: 'Carlos Dias',
            detalhe: 'Cut + beard · 1h',
            noPasso: 3,
          },
          {
            texto: '1 beard oil set aside',
            detalhe: 'For Carlos · stock: 4',
            noPasso: 3,
          },
          { hora: '3:00 PM', texto: 'Diego Alves', detalhe: 'Beard' },
          { hora: '5:00 PM', texto: 'Thiago Reis', detalhe: 'Kids cut' },
        ],
      },
      aviso: {
        quem: 'Beto',
        texto:
          'Carlos booked a cut + beard tomorrow at 4:00 PM and asked for a beard oil.',
        noPasso: 3,
      },
    },
    {
      id: 'unhas',
      foto: '/vitrine/unhas.jpg',
      legenda:
        'Manicurist doing nude, almond-shaped gel extensions on a client’s nails.',
      icone: '💅',
      nome: 'Nail salon',
      resumo:
        'The assistant explains each service with price and time, and books with whoever is free.',
      tela: 'celular',
      rotuloTela: 'Júlia Nails Studio',
      conversa: [
        {
          de: 'cliente',
          texto: 'Do you do gel extensions? I’d like nude, almond shape.',
        },
        {
          de: 'bot',
          texto:
            'We do! 💅 Gel extensions: $40, about 2 hours. On Saturday Júlia has: [[9:00 AM]] [[1:00 PM]]',
        },
        { de: 'cliente', texto: '1 PM!' },
        {
          de: 'bot',
          texto:
            'Done: Saturday at 1:00 PM with Júlia ✅ Nude almond noted. Come without polish, ok?',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Júlia · Saturday',
        resumo: 'Saturday: 9 clients · 1 open slot',
        itens: [
          { hora: '9:00 AM', texto: 'Bia Santos', detalhe: 'Mani + pedi' },
          {
            hora: '1:00 PM',
            texto: 'Larissa Melo',
            detalhe: 'Nude almond gel · 2h',
            noPasso: 3,
          },
          { hora: '4:00 PM', texto: 'Camila Rocha', detalhe: 'Gel polish' },
          { hora: '11:00 AM', texto: 'Paula Dias', detalhe: 'Manicure' },
        ],
      },
      aviso: {
        quem: 'Júlia',
        texto: 'New gel extensions on Saturday at 1:00 PM: nude, almond.',
        noPasso: 3,
      },
    },
    {
      id: 'tatuador',
      foto: '/vitrine/tatuador.jpg',
      legenda:
        'Tattoo artist in a cap tattooing the arm of a client in a tank top and glasses.',
      icone: '🖋️',
      nome: 'Tattoo studio',
      resumo:
        'The client books the next session on his own, already knowing the time and the deposit, with the artist never putting the machine down.',
      tela: 'celular',
      rotuloTela: 'Rafa Tattoo',
      conversa: [
        {
          de: 'cliente',
          texto: 'Hey! Shall we book the 2nd session for the arm?',
        },
        {
          de: 'bot',
          texto:
            'Let’s do it! 🖋️ Based on the design, the 2nd arm session takes about 3 hours. Rafa has: [[Fri 2:00 PM]] [[Sat 10:00 AM]]',
        },
        { de: 'cliente', texto: 'Saturday 10. Do I pay a deposit again?' },
        {
          de: 'bot',
          texto:
            'No need, the 1st session’s deposit covers it ✅ Booked: Saturday, 10:00 AM, 2nd arm session. Wear a tank top and eat well before!',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Rafa · Saturday',
        resumo: 'This week: 6 sessions · 3 quotes',
        itens: [
          {
            hora: '10:00 AM',
            texto: 'Lucas Mendes',
            detalhe: 'Arm · 2nd session · 3h',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Deposit paid' }],
          },
          {
            hora: '2:00 PM',
            texto: 'Bruna Alves',
            detalhe: 'Rose on the shoulder',
          },
          {
            hora: '5:00 PM',
            texto: 'Quote: fineline on the wrist',
            detalhe: 'Waiting for reference',
          },
          { hora: '7:00 PM', texto: 'Nina Costa', detalhe: 'Touch-up' },
        ],
      },
      aviso: {
        quem: 'Rafa',
        texto: 'Lucas booked the 2nd arm session: Saturday, 10:00 AM, 3 hours.',
        noPasso: 3,
      },
    },
  ],
})

/** Versión en español (lista para /es/botai). Mismas fotos: ver las notas FOTO arriba. */
export const vitrineDeNegociosConteudoEs = vitrineDeNegociosDataSchema.parse({
  id: 'vitrine',
  selo: 'Dave + Suite de aplicaciones',
  titulo: 'Dave crea el asistente de tu negocio, sea cual sea',
  descricao:
    'Le cuentas a Dave cómo funciona tu negocio; él arma un asistente que atiende por WhatsApp, agenda, toma pedidos y resuelve dudas. Trabaja junto con la Suite: todo cae en la agenda y en los pedidos al instante, y el equipo recibe el aviso.',
  beneficios: [
    {
      icone: 'relogio',
      titulo: 'Atiende 24 horas',
      texto: 'Responde al momento, de madrugada o en plena hora pico.',
    },
    {
      icone: 'agenda',
      titulo: 'Agenda y reagenda',
      texto:
        'Ve los horarios libres de verdad y confirma solo cuando la agenda confirmó.',
    },
    {
      icone: 'pedido',
      titulo: 'Pedidos y reservas',
      texto:
        'Muestra la carta y el catálogo con el precio correcto y envía el pedido a quien lo prepara.',
    },
    {
      icone: 'sino',
      titulo: 'Equipo avisado',
      texto:
        'Cada novedad llega a la persona correcta, sin nadie pegado al celular.',
    },
  ],
  chamada: {
    titulo: 'Míralo funcionando en tu negocio, hoy.',
    texto:
      'Cuéntale a Dave cómo es tu día a día. En minutos tu asistente está listo para probar, gratis.',
    botao: 'Crear mi asistente',
    href: '#criar',
  },
  rotulos: {
    negocios: 'Tipos de negocio',
    conversa: 'El cliente pide',
    suite: 'La Suite registra',
    equipe: 'El equipo recibe',
    assistente: 'Asistente',
    online: 'en línea',
    digitando: 'El asistente está escribiendo',
    novo: 'nuevo',
    pausar: 'Pausar',
    continuar: 'Continuar',
    anterior: 'Negocio anterior',
    proximo: 'Siguiente negocio',
    rodape:
      'El asistente ve la agenda, el catálogo, el stock y los pedidos de la Suite. Solo dice "confirmado" cuando la Suite lo confirmó, y las cuentas simples corren sin gastar IA.',
    destaque: 'Destacado',
    irPara: 'Ver',
    deslize: 'Desliza para ver otros negocios',
    semAviso: 'Equipo en línea, atendiendo a otros clientes.',
    sincronizado: 'Sincronizado ahora',
  },
  cenas: [
    {
      id: 'restaurante',
      foto: '/vitrine/mesa.jpg',
      legenda:
        'Tres amigas brindando en la mesa de un restaurante, a la luz de las velas.',
      destaque: true,
      icone: '🍽️',
      nome: 'Mesa del restaurante',
      resumo:
        'Una pantallita en cada mesa: el grupo pide otra ronda y el postre sin esperar al mesero, y el pedido va directo a la barra y a la cocina.',
      tela: 'mesa',
      rotuloTela: 'Mesa 7',
      conversa: [
        {
          de: 'cliente',
          texto: '¡Hola! Estamos celebrando 🎉 ¿Nos traen otra ronda igual?',
        },
        {
          de: 'bot',
          texto:
            '¡Felicidades! 🥂 Salen 2 tragos de la casa y 1 whisky: $96. ¿Un postre para compartir? [[Volcán de chocolate]] [[Ver postres]]',
        },
        { de: 'cliente', texto: 'Volcán de chocolate, con 3 cucharas 😋' },
        {
          de: 'bot',
          texto:
            'Anotado ✅ La ronda ya va en camino y el volcán sale en 12 minutos, con 3 cucharas. ¡Feliz celebración!',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Salón',
        resumo: 'Hoy: 42 pedidos · 9 mesas ocupadas',
        itens: [
          {
            hora: '20:00',
            texto: 'Mesa 12 · reserva de 4',
            detalhe: 'Cumpleaños',
          },
          {
            texto: 'Mesa 7 · 2 tragos + 1 whisky',
            detalhe: 'Otra ronda',
            noPasso: 1,
            estados: [{ noPasso: 1, rotulo: 'En la barra' }],
          },
          {
            texto: 'Mesa 7 · volcán de chocolate',
            detalhe: 'Para compartir · 3 cucharas',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'En la cocina' }],
          },
          {
            texto: 'Mesa 4 · 2 postres',
            detalhe: 'Mesero Léo',
            estados: [{ noPasso: 0, rotulo: 'Servido' }],
          },
        ],
      },
      aviso: {
        quem: 'Mesero Léo',
        texto:
          'La mesa 7 está celebrando: llevar la ronda y el volcán con 3 cucharas.',
        noPasso: 3,
      },
    },
    {
      id: 'reserva',
      icone: '🥂',
      nome: 'Reserva de mesa',
      resumo:
        'La clienta reserva por WhatsApp, ve la carta al instante y el salón sabe quién llega, cuándo y qué está celebrando.',
      foto: '/vitrine/reserva.jpg',
      legenda:
        'Clientes de cabello blanco almorzando en la terraza acristalada de un bistró.',
      tela: 'celular',
      rotuloTela: 'Cantina da Praça',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Buenas tardes! Quisiera reservar una mesa para 4 personas para el almuerzo del domingo.',
        },
        {
          de: 'bot',
          texto:
            '¡Buenas tardes! 😊 El domingo al mediodía tenemos mesa en el salón o en la terraza acristalada. ¿Cuál prefiere? [[Salón]] [[Terraza]]',
        },
        {
          de: 'cliente',
          texto:
            'En la terraza, a las 12:30, por favor. Es el cumpleaños de mi esposo.',
        },
        {
          de: 'bot',
          texto:
            'Reservado: domingo, 12:30, 4 personas en la terraza ✅ Ya avisé al equipo del cumpleaños. ¿Quiere ver la carta? [[Entradas]] [[Platos]] [[Postres]]',
        },
      ],
      suite: {
        ferramenta: 'Reservas',
        titulo: 'Domingo',
        resumo: 'Domingo: 18 reservas · 64 lugares',
        itens: [
          { hora: '12:00', texto: 'Familia Souza · 6', detalhe: 'Salón' },
          {
            hora: '12:30',
            texto: 'Doña Teresa · 4',
            detalhe: 'Terraza · cumpleaños',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Confirmada' }],
          },
          { hora: '13:30', texto: 'Pedro Lins · 2', detalhe: 'Salón' },
          { hora: '14:00', texto: 'Grupo Lima · 8', detalhe: 'Terraza' },
        ],
      },
      aviso: {
        quem: 'Salón',
        texto:
          'Domingo 12:30: Doña Teresa, 4 personas en la terraza. Cumpleaños del esposo.',
        noPasso: 3,
      },
    },
    {
      id: 'consultorio',
      foto: '/vitrine/consultorio.jpg',
      legenda:
        'Médico con bata conversando con una pareja de adultos mayores en el consultorio.',
      icone: '🩺',
      nome: 'Consultorio',
      resumo:
        'El paciente agenda por WhatsApp, incluso la consulta de la pareja juntos; la recepción lo ve en la agenda del médico y nadie tiene que contestar el teléfono.',
      tela: 'celular',
      rotuloTela: 'Clínica Bem-Estar',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Buenas tardes. Habla Antônio Prado. Quisiera agendar el control con el Dr. Kim, para mí y para mi esposa.',
        },
        {
          de: 'bot',
          texto:
            '¡Buenas tardes, Sr. Prado! 😊 El Dr. Kim puede atenderlos juntos el jueves: [[9:00]] [[14:30]] [[otro día]]',
        },
        {
          de: 'cliente',
          texto: 'A las 14:30 está muy bien. ¿Debemos llevar los exámenes?',
        },
        {
          de: 'bot',
          texto:
            'Agendado: jueves, 14:30, usted y Doña Lúcia con el Dr. Kim ✅ Traigan los exámenes y la credencial del seguro. Le recuerdo el día anterior.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Dr. Kim · jueves',
        resumo: 'Jueves: 11 consultas · 2 horarios libres',
        itens: [
          { hora: '09:00', texto: 'Marcos Lima', detalhe: 'Control' },
          {
            hora: '14:30',
            texto: 'Antônio y Lúcia Prado',
            detalhe: 'Control de la pareja · seguro',
            noPasso: 3,
          },
          { hora: '16:00', texto: 'Paulo Reis', detalhe: 'Primera consulta' },
          { hora: '17:00', texto: 'Rita Alves', detalhe: 'Control' },
        ],
      },
      aviso: {
        quem: 'Recepción',
        texto:
          'Control de la pareja Prado con el Dr. Kim el jueves, 14:30. Traerán los exámenes.',
        noPasso: 3,
      },
    },
    {
      id: 'pizzaria',
      foto: '/vitrine/pizzaria.jpg',
      legenda:
        'Amigas comiendo porciones de pizza de pepperoni con mucho queso.',
      icone: '🍕',
      nome: 'Pizzería',
      resumo:
        'El grupo pide otra sin levantarse de la mesa, con el precio correcto de la carta, directo a la pantalla de la cocina.',
      tela: 'celular',
      rotuloTela: 'Pizzería Forno a Lenha',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! Estamos en la mesa 4 y la de pepperoni ya se acabó 😅 ¿Nos mandan otra?',
        },
        {
          de: 'bot',
          texto:
            '¡Sale otra! 🍕 ¿Qué tamaño? [[Mediana · $48]] [[Grande · $62]]',
        },
        { de: 'cliente', texto: '¡Grande, con queso extra, por favor!' },
        {
          de: 'bot',
          texto:
            'Pedido n.º 418 en la cocina ✅ Grande de pepperoni con queso extra: $70. ¡Llega a la mesa 4 en unos 20 minutos!',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Cocina',
        resumo: 'Hoy: 37 pedidos · horno a 400 °C',
        itens: [
          {
            texto: 'N.º 416 · calabresa mediana',
            detalhe: 'Mesa 2',
            estados: [{ noPasso: 0, rotulo: 'Servido' }],
          },
          {
            texto: 'N.º 417 · 2 medianas',
            detalhe: 'Envío',
            estados: [{ noPasso: 0, rotulo: 'En camino' }],
          },
          {
            texto: 'N.º 418 · grande pepperoni',
            detalhe: 'Mesa 4 · queso extra',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'En el horno' }],
          },
          {
            texto: 'N.º 415 · 3 grandes',
            detalhe: 'Para llevar',
            estados: [{ noPasso: 0, rotulo: 'Listo' }],
          },
        ],
      },
      aviso: {
        quem: 'Cocina',
        texto: 'N.º 418: grande de pepperoni con queso extra para la mesa 4.',
        noPasso: 3,
      },
    },
    {
      id: 'barbearia',
      foto: '/vitrine/barbearia.jpg',
      legenda:
        'Barbero terminando el cabello de un cliente con barba, que sonríe.',
      icone: '💈',
      nome: 'Barbería',
      resumo:
        'El cliente agenda corte y barba solo, en los horarios libres, y pide apartar un producto para llevar.',
      tela: 'celular',
      rotuloTela: 'Barbería do Beto',
      conversa: [
        {
          de: 'cliente',
          texto: '¡Qué tal! ¿Hay hora mañana para corte y barba?',
        },
        {
          de: 'bot',
          texto:
            '¡Claro! 💈 Corte + barba con Beto toma 1 hora, $70. Mañana tengo: [[14:00]] [[16:00]] [[18:30]]',
        },
        { de: 'cliente', texto: 'A las 16. ¿Me apartas un aceite para barba?' },
        {
          de: 'bot',
          texto:
            'Agendado: mañana, 16:00, corte + barba con Beto ✅ Aparté 1 aceite para barba ($39) para que lo lleves.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Beto · mañana',
        resumo: 'Mañana: 14 horarios · 3 libres',
        itens: [
          { hora: '14:00', texto: 'Rafael Costa', detalhe: 'Corte' },
          {
            hora: '16:00',
            texto: 'Carlos Dias',
            detalhe: 'Corte + barba · 1h',
            noPasso: 3,
          },
          {
            texto: '1 aceite para barba apartado',
            detalhe: 'Para Carlos · stock: 4',
            noPasso: 3,
          },
          { hora: '15:00', texto: 'Diego Alves', detalhe: 'Barba' },
          { hora: '17:00', texto: 'Thiago Reis', detalhe: 'Corte infantil' },
        ],
      },
      aviso: {
        quem: 'Beto',
        texto:
          'Carlos agendó corte + barba mañana a las 16:00 y pidió un aceite para barba.',
        noPasso: 3,
      },
    },
    {
      id: 'unhas',
      foto: '/vitrine/unhas.jpg',
      legenda:
        'Manicurista haciendo extensiones de gel, nude y almendradas, en las uñas de una clienta.',
      icone: '💅',
      nome: 'Salón de uñas',
      resumo:
        'El asistente explica cada servicio con precio y tiempo, y agenda con la profesional que tiene hora.',
      tela: 'celular',
      rotuloTela: 'Studio Júlia Nails',
      conversa: [
        {
          de: 'cliente',
          texto: '¿Hacen extensiones de gel? Las quiero nude, forma almendra.',
        },
        {
          de: 'bot',
          texto:
            '¡Sí! 💅 Extensiones de gel: $140, unas 2 horas. El sábado Júlia tiene: [[9:00]] [[13:00]]',
        },
        { de: 'cliente', texto: '¡13h!' },
        {
          de: 'bot',
          texto:
            'Listo: sábado a las 13:00 con Júlia ✅ Nude almendra anotado. Ven sin esmalte, ¿sí?',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Júlia · sábado',
        resumo: 'Sábado: 9 atenciones · 1 libre',
        itens: [
          { hora: '09:00', texto: 'Bia Santos', detalhe: 'Manos y pies' },
          {
            hora: '13:00',
            texto: 'Larissa Melo',
            detalhe: 'Gel nude almendra · 2h',
            noPasso: 3,
          },
          { hora: '16:00', texto: 'Camila Rocha', detalhe: 'Esmaltado en gel' },
          { hora: '11:00', texto: 'Paula Dias', detalhe: 'Manicura' },
        ],
      },
      aviso: {
        quem: 'Júlia',
        texto:
          'Nuevas extensiones de gel el sábado a las 13:00: nude, almendra.',
        noPasso: 3,
      },
    },
    {
      id: 'tatuador',
      foto: '/vitrine/tatuador.jpg',
      legenda:
        'Tatuador con gorra tatuando el brazo de un cliente con camiseta sin mangas y lentes.',
      icone: '🖋️',
      nome: 'Estudio de tatuajes',
      resumo:
        'El cliente agenda la próxima sesión solo, ya sabiendo el tiempo y la seña, sin que el tatuador suelte la máquina.',
      tela: 'celular',
      rotuloTela: 'Rafa Tattoo',
      conversa: [
        { de: 'cliente', texto: '¡Hola! ¿Agendamos la 2.ª sesión del brazo?' },
        {
          de: 'bot',
          texto:
            '¡Vamos! 🖋️ Según el diseño, la 2.ª sesión del brazo toma unas 3 horas. Rafa tiene: [[viernes 14:00]] [[sábado 10:00]]',
        },
        { de: 'cliente', texto: 'Sábado a las 10. ¿Pago seña otra vez?' },
        {
          de: 'bot',
          texto:
            'No hace falta, la seña de la 1.ª sesión ya lo cubre ✅ Agendado: sábado, 10:00, 2.ª sesión del brazo. ¡Ven con camiseta sin mangas y bien comido!',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Rafa · sábado',
        resumo: 'Esta semana: 6 sesiones · 3 presupuestos',
        itens: [
          {
            hora: '10:00',
            texto: 'Lucas Mendes',
            detalhe: 'Brazo · 2.ª sesión · 3h',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Seña ya pagada' }],
          },
          { hora: '14:00', texto: 'Bruna Alves', detalhe: 'Rosa en el hombro' },
          {
            hora: '17:00',
            texto: 'Presupuesto: fineline en la muñeca',
            detalhe: 'Esperando referencia',
          },
          { hora: '19:00', texto: 'Nina Costa', detalhe: 'Retoque' },
        ],
      },
      aviso: {
        quem: 'Rafa',
        texto: 'Lucas agendó la 2.ª sesión del brazo: sábado, 10:00, 3 horas.',
        noPasso: 3,
      },
    },
  ],
})
