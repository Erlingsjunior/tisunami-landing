import { vitrineDeNegociosDataSchema } from '@/components/VitrineDeNegocios/VitrineDeNegocios.schema'

/**
 * Vitrine da aba do Dave: o chatbot que a gente cria atendendo junto com a
 * Suíte de aplicativos, em vários tipos de negócio. Cada cena é uma conversa
 * curta; `noPasso` diz depois de qual fala (0 = a primeira) a coisa aparece na
 * Suíte ou o aviso chega à equipe. [[Assim]] vira botão de resposta rápida.
 * Nomes de pessoas e negócios são de exemplo.
 */
export const vitrineDeNegociosConteudo = vitrineDeNegociosDataSchema.parse({
  id: 'vitrine',
  selo: 'Chatbot + Suíte, juntos',
  titulo: 'Seu negócio atendendo sozinho',
  descricao:
    'O assistente conversa com o cliente, marca, anota o pedido e tira dúvidas. Ao mesmo tempo, a Suíte se atualiza na hora e a equipe recebe o aviso. Escolha um negócio e veja acontecer.',
  rotulos: {
    negocios: 'Tipos de negócio',
    conversa: 'O cliente conversa',
    suite: 'A Suíte se atualiza',
    equipe: 'A equipe é avisada',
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
  },
  cenas: [
    {
      id: 'restaurante',
      icone: '🍽️',
      nome: 'Restaurante',
      resumo:
        'Uma telinha em cada mesa: o cliente vê o cardápio, tira dúvidas e faz o pedido, que vai direto para a cozinha e para o garçom.',
      tela: 'mesa',
      rotuloTela: 'Mesa 7',
      conversa: [
        { de: 'cliente', texto: 'Oi! O que vocês têm sem glúten?' },
        {
          de: 'bot',
          texto:
            'Boa noite! 🌿 Sem glúten temos: [[Risoto de cogumelos]] [[Peixe grelhado]]',
        },
        { de: 'cliente', texto: 'Um risoto e uma limonada, por favor' },
        {
          de: 'bot',
          texto:
            'Pedido enviado para a cozinha ✅ Risoto + limonada: R$ 74. A limonada já está chegando!',
        },
        { de: 'cliente', texto: 'O risoto leva queijo?' },
        {
          de: 'bot',
          texto:
            'Leva parmesão. Quer sem? Ainda dá tempo: [[Sem queijo]] [[Pode manter]]',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Salão',
        itens: [
          {
            hora: '20:00',
            texto: 'Reserva · 4 pessoas',
            detalhe: 'Mesa 12 · aniversário',
          },
          {
            texto: 'Mesa 3 · 2 massas, 1 suco',
            detalhe: 'Garçom Léo',
            estados: [{ noPasso: 0, rotulo: 'Servido' }],
          },
          {
            texto: 'Mesa 7 · risoto + limonada',
            detalhe: 'Sem glúten',
            noPasso: 3,
            estados: [
              { noPasso: 3, rotulo: 'Na cozinha' },
              { noPasso: 5, rotulo: 'Limonada a caminho' },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Garçom Léo',
        texto: 'Mesa 7: levar a limonada. Risoto na cozinha.',
        noPasso: 3,
      },
    },
    {
      id: 'consultorio',
      icone: '🩺',
      nome: 'Consultório',
      resumo:
        'O paciente marca pelo WhatsApp, a recepção vê na agenda da médica e ninguém precisa atender o telefone.',
      tela: 'celular',
      rotuloTela: 'Clínica Bem-Estar',
      conversa: [
        {
          de: 'cliente',
          texto: 'Oi, queria marcar consulta com a Dra. Helena',
        },
        {
          de: 'bot',
          texto:
            'Claro! A Dra. Helena tem horário na terça: [[9:00]] [[10:30]] [[outro dia]]',
        },
        { de: 'cliente', texto: '10:30 está ótimo' },
        {
          de: 'bot',
          texto:
            'Marcado: terça, 10:30, com a Dra. Helena ✅ Traga a carteirinha do convênio. Lembro você na véspera!',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Dra. Helena · terça',
        itens: [
          { hora: '09:00', texto: 'Marcos Lima', detalhe: 'Retorno' },
          {
            hora: '10:30',
            texto: 'Ana Prado',
            detalhe: 'Consulta · convênio',
            noPasso: 3,
          },
          { hora: '14:00', texto: 'Paulo Reis', detalhe: 'Primeira consulta' },
        ],
      },
      aviso: {
        quem: 'Recepção',
        texto: 'Nova consulta na terça às 10:30, marcada pelo assistente.',
        noPasso: 3,
      },
    },
    {
      id: 'pizzaria',
      icone: '🍕',
      nome: 'Pizzaria',
      resumo:
        'Pedido completo pelo WhatsApp, com preço certo do cardápio, direto na tela da cozinha.',
      tela: 'celular',
      rotuloTela: 'Pizzaria Forno a Lenha',
      conversa: [
        {
          de: 'cliente',
          texto: 'Quero uma grande, meia calabresa e meia marguerita',
        },
        {
          de: 'bot',
          texto:
            'Anotado! 🍕 Grande meio a meio: R$ 62. [[Entrega]] [[Retirada]]',
        },
        { de: 'cliente', texto: 'Entrega, rua das Flores, 120' },
        {
          de: 'bot',
          texto:
            'Pedido nº 418 na cozinha ✅ Chega em uns 40 minutos. Aviso você quando sair para entrega!',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Cozinha',
        itens: [
          {
            texto: 'Nº 417 · 2 médias',
            detalhe: 'Retirada',
            estados: [{ noPasso: 0, rotulo: 'Pronto' }],
          },
          {
            texto: 'Nº 418 · grande meio a meio',
            detalhe: 'Entrega · rua das Flores, 120',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'No forno' }],
          },
        ],
      },
      aviso: {
        quem: 'Cozinha',
        texto: 'Pedido nº 418 entrou: grande meio calabresa, meio marguerita.',
        noPasso: 3,
      },
    },
    {
      id: 'barbearia',
      icone: '💈',
      nome: 'Barbearia',
      resumo:
        'O cliente remarca sozinho, escolhendo entre os horários livres, e ainda pede para separar um produto para comprar na hora.',
      tela: 'celular',
      rotuloTela: 'Barbearia do Beto',
      conversa: [
        { de: 'cliente', texto: 'Tenho corte amanhã às 15h, dá para mudar?' },
        {
          de: 'bot',
          texto:
            'Sim! Você tem Corte com o Beto amanhã às 15:00. Tenho livre: [[16:00]] [[17:30]] [[outro dia]]',
        },
        { de: 'cliente', texto: '16h. E separa uma pomada para mim?' },
        {
          de: 'bot',
          texto:
            'Remarcado para amanhã às 16:00 ✅ Separei 1 pomada modeladora (R$ 35) para você pagar aqui.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Beto · amanhã',
        itens: [
          { hora: '14:00', texto: 'Rafael Costa', detalhe: 'Corte + barba' },
          {
            hora: '16:00',
            texto: 'Carlos Dias',
            detalhe: 'Corte · antes 15:00',
            noPasso: 3,
          },
          {
            texto: '1 pomada modeladora separada',
            detalhe: 'Para Carlos · estoque: 2',
            noPasso: 3,
          },
        ],
      },
      aviso: {
        quem: 'Beto',
        texto: 'Carlos passou o corte das 15:00 para as 16:00.',
        noPasso: 3,
      },
    },
    {
      id: 'unhas',
      icone: '💅',
      nome: 'Salão de unhas',
      resumo:
        'O assistente explica cada serviço com preço e tempo, e marca com a profissional que tem horário.',
      tela: 'celular',
      rotuloTela: 'Studio Júlia Nails',
      conversa: [
        {
          de: 'cliente',
          texto: 'Vocês fazem alongamento em gel? Quanto fica?',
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
            'Fechado: sábado às 13:00 com a Júlia ✅ Venha sem esmalte, tá?',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Júlia · sábado',
        itens: [
          { hora: '09:00', texto: 'Bia Santos', detalhe: 'Pé e mão' },
          {
            hora: '13:00',
            texto: 'Larissa Melo',
            detalhe: 'Alongamento em gel · 2h',
            noPasso: 3,
          },
        ],
      },
      aviso: {
        quem: 'Júlia',
        texto: 'Novo alongamento em gel no sábado às 13:00.',
        noPasso: 3,
      },
    },
    {
      id: 'tatuador',
      icone: '🖋️',
      nome: 'Estúdio de tatuagem',
      resumo:
        'Orçamento com referência, valor de entrada e sessão marcada, sem o tatuador largar a máquina.',
      tela: 'celular',
      rotuloTela: 'Rafa Tattoo',
      conversa: [
        {
          de: 'cliente',
          texto: 'Queria orçar uma fineline no pulso, uns 5 cm',
        },
        {
          de: 'bot',
          texto:
            'Fineline de até 5 cm sai a partir de R$ 350. Tem uma referência para me mandar?',
        },
        { de: 'cliente', texto: '📎 referencia.jpg' },
        {
          de: 'bot',
          texto:
            'Linda! Fica em uma sessão de 1h30. Um sinal de R$ 100 garante o horário: [[sexta 15:00]] [[segunda 10:00]]',
        },
      ],
      suite: {
        ferramenta: 'Orçamentos',
        titulo: 'Rafa',
        itens: [
          {
            texto: 'Rosa no ombro',
            detalhe: 'Sessão marcada · quinta',
            estados: [{ noPasso: 0, rotulo: 'Sinal pago' }],
          },
          {
            texto: 'Fineline no pulso · 5 cm',
            detalhe: 'Com referência · R$ 350',
            noPasso: 2,
            estados: [
              { noPasso: 2, rotulo: 'Referência recebida' },
              { noPasso: 3, rotulo: 'Esperando sinal' },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Rafa',
        texto: 'Novo orçamento com referência: fineline no pulso.',
        noPasso: 3,
      },
    },
  ],
})

/** English version (ready for /en/botai). */
export const vitrineDeNegociosConteudoEn = vitrineDeNegociosDataSchema.parse({
  id: 'vitrine',
  selo: 'Chatbot + Suite, together',
  titulo: 'Your business, serving on its own',
  descricao:
    'The assistant talks to the customer, books, takes the order and answers questions. Meanwhile the Suite updates on the spot and the team gets the alert. Pick a business and watch it happen.',
  rotulos: {
    negocios: 'Kinds of business',
    conversa: 'The customer chats',
    suite: 'The Suite updates',
    equipe: 'The team is alerted',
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
  },
  cenas: [
    {
      id: 'restaurante',
      icone: '🍽️',
      nome: 'Restaurant',
      resumo:
        'A small screen on every table: guests browse the menu, ask questions and order, straight to the kitchen and the waiter.',
      tela: 'mesa',
      rotuloTela: 'Table 7',
      conversa: [
        { de: 'cliente', texto: 'Hi! What do you have that’s gluten free?' },
        {
          de: 'bot',
          texto:
            'Good evening! 🌿 Gluten free we have: [[Mushroom risotto]] [[Grilled fish]]',
        },
        { de: 'cliente', texto: 'One risotto and a lemonade, please' },
        {
          de: 'bot',
          texto:
            'Order sent to the kitchen ✅ Risotto + lemonade: $18. Your lemonade is on its way!',
        },
        { de: 'cliente', texto: 'Does the risotto have cheese?' },
        {
          de: 'bot',
          texto:
            'It has parmesan. Want it without? There’s still time: [[No cheese]] [[Keep it]]',
        },
      ],
      suite: {
        ferramenta: 'Orders',
        titulo: 'Dining room',
        itens: [
          {
            hora: '8:00 pm',
            texto: 'Booking · 4 people',
            detalhe: 'Table 12 · birthday',
          },
          {
            texto: 'Table 3 · 2 pastas, 1 juice',
            detalhe: 'Waiter Leo',
            estados: [{ noPasso: 0, rotulo: 'Served' }],
          },
          {
            texto: 'Table 7 · risotto + lemonade',
            detalhe: 'Gluten free',
            noPasso: 3,
            estados: [
              { noPasso: 3, rotulo: 'In the kitchen' },
              { noPasso: 5, rotulo: 'Lemonade on its way' },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Waiter Leo',
        texto: 'Table 7: take the lemonade. Risotto in the kitchen.',
        noPasso: 3,
      },
    },
    {
      id: 'consultorio',
      icone: '🩺',
      nome: 'Medical office',
      resumo:
        'Patients book on WhatsApp, the front desk sees it on the doctor’s calendar, and nobody has to pick up the phone.',
      tela: 'celular',
      rotuloTela: 'Well-Being Clinic',
      conversa: [
        { de: 'cliente', texto: 'Hi, I’d like an appointment with Dr. Helen' },
        {
          de: 'bot',
          texto:
            'Sure! Dr. Helen is free on Tuesday: [[9:00]] [[10:30]] [[another day]]',
        },
        { de: 'cliente', texto: '10:30 works' },
        {
          de: 'bot',
          texto:
            'Booked: Tuesday, 10:30, with Dr. Helen ✅ Please bring your insurance card. I’ll remind you the day before!',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Dr. Helen · Tuesday',
        itens: [
          { hora: '09:00', texto: 'Mark Lee', detalhe: 'Follow-up' },
          {
            hora: '10:30',
            texto: 'Anna Price',
            detalhe: 'Appointment · insurance',
            noPasso: 3,
          },
          { hora: '14:00', texto: 'Paul Reed', detalhe: 'First visit' },
        ],
      },
      aviso: {
        quem: 'Front desk',
        texto: 'New appointment Tuesday at 10:30, booked by the assistant.',
        noPasso: 3,
      },
    },
    {
      id: 'pizzaria',
      icone: '🍕',
      nome: 'Pizzeria',
      resumo:
        'The whole order over WhatsApp, priced right from the menu, straight to the kitchen screen.',
      tela: 'celular',
      rotuloTela: 'Wood Oven Pizza',
      conversa: [
        {
          de: 'cliente',
          texto: 'A large one, half pepperoni and half margherita',
        },
        {
          de: 'bot',
          texto:
            'Got it! 🍕 Large half and half: $16. [[Delivery]] [[Pick up]]',
        },
        { de: 'cliente', texto: 'Delivery, 120 Flower Street' },
        {
          de: 'bot',
          texto:
            'Order #418 is in the kitchen ✅ About 40 minutes. I’ll let you know when it leaves!',
        },
      ],
      suite: {
        ferramenta: 'Orders',
        titulo: 'Kitchen',
        itens: [
          {
            texto: '#417 · 2 mediums',
            detalhe: 'Pick up',
            estados: [{ noPasso: 0, rotulo: 'Ready' }],
          },
          {
            texto: '#418 · large half and half',
            detalhe: 'Delivery · 120 Flower St.',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'In the oven' }],
          },
        ],
      },
      aviso: {
        quem: 'Kitchen',
        texto: 'Order #418 is in: large, half pepperoni, half margherita.',
        noPasso: 3,
      },
    },
    {
      id: 'barbearia',
      icone: '💈',
      nome: 'Barbershop',
      resumo:
        'Customers reschedule on their own, picking from free slots, and ask to hold a product to buy at the visit.',
      tela: 'celular',
      rotuloTela: 'Beto’s Barbershop',
      conversa: [
        {
          de: 'cliente',
          texto: 'I have a haircut tomorrow at 3pm, can I move it?',
        },
        {
          de: 'bot',
          texto:
            'Sure! You have a Haircut with Beto tomorrow at 3:00. Free slots: [[4:00]] [[5:30]] [[another day]]',
        },
        { de: 'cliente', texto: '4pm. And can you hold a pomade for me?' },
        {
          de: 'bot',
          texto:
            'Moved to tomorrow at 4:00 ✅ I set aside 1 styling pomade ($9) for you to pay here.',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Beto · tomorrow',
        itens: [
          { hora: '2:00', texto: 'Ralph Cole', detalhe: 'Haircut + beard' },
          {
            hora: '4:00',
            texto: 'Carl Day',
            detalhe: 'Haircut · was 3:00',
            noPasso: 3,
          },
          {
            texto: '1 styling pomade on hold',
            detalhe: 'For Carl · stock: 2',
            noPasso: 3,
          },
        ],
      },
      aviso: {
        quem: 'Beto',
        texto: 'Carl moved his 3:00 haircut to 4:00.',
        noPasso: 3,
      },
    },
    {
      id: 'unhas',
      icone: '💅',
      nome: 'Nail salon',
      resumo:
        'The assistant explains every service with price and time, and books with whoever is free.',
      tela: 'celular',
      rotuloTela: 'Julia Nails Studio',
      conversa: [
        { de: 'cliente', texto: 'Do you do gel extensions? How much?' },
        {
          de: 'bot',
          texto:
            'We do! 💅 Gel extensions: $35, about 2 hours. On Saturday Julia has: [[9:00]] [[1:00]]',
        },
        { de: 'cliente', texto: '1pm!' },
        {
          de: 'bot',
          texto:
            'Done: Saturday at 1:00 with Julia ✅ Come without polish, okay?',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Julia · Saturday',
        itens: [
          { hora: '9:00', texto: 'Bea Sands', detalhe: 'Mani + pedi' },
          {
            hora: '1:00',
            texto: 'Lara Mills',
            detalhe: 'Gel extensions · 2h',
            noPasso: 3,
          },
        ],
      },
      aviso: {
        quem: 'Julia',
        texto: 'New gel extensions on Saturday at 1:00.',
        noPasso: 3,
      },
    },
    {
      id: 'tatuador',
      icone: '🖋️',
      nome: 'Tattoo studio',
      resumo:
        'Quote with a reference, deposit and session booked, without the artist putting the machine down.',
      tela: 'celular',
      rotuloTela: 'Rafa Tattoo',
      conversa: [
        {
          de: 'cliente',
          texto: 'I’d like a quote for a fineline on my wrist, about 2 inches',
        },
        {
          de: 'bot',
          texto:
            'Finelines up to 2 inches start at $90. Do you have a reference to send me?',
        },
        { de: 'cliente', texto: '📎 reference.jpg' },
        {
          de: 'bot',
          texto:
            'Beautiful! One 1h30 session. A $25 deposit holds the slot: [[Friday 3:00]] [[Monday 10:00]]',
        },
      ],
      suite: {
        ferramenta: 'Quotes',
        titulo: 'Rafa',
        itens: [
          {
            texto: 'Rose on the shoulder',
            detalhe: 'Session booked · Thursday',
            estados: [{ noPasso: 0, rotulo: 'Deposit paid' }],
          },
          {
            texto: 'Wrist fineline · 2 in',
            detalhe: 'With reference · $90',
            noPasso: 2,
            estados: [
              { noPasso: 2, rotulo: 'Reference received' },
              { noPasso: 3, rotulo: 'Waiting for deposit' },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Rafa',
        texto: 'New quote with a reference: wrist fineline.',
        noPasso: 3,
      },
    },
  ],
})

/** Versión en español (lista para /es/botai). */
export const vitrineDeNegociosConteudoEs = vitrineDeNegociosDataSchema.parse({
  id: 'vitrine',
  selo: 'Chatbot + Suite, juntos',
  titulo: 'Tu negocio atendiendo solo',
  descricao:
    'El asistente conversa con el cliente, agenda, toma el pedido y resuelve dudas. Al mismo tiempo la Suite se actualiza al instante y el equipo recibe el aviso. Elige un negocio y míralo pasar.',
  rotulos: {
    negocios: 'Tipos de negocio',
    conversa: 'El cliente conversa',
    suite: 'La Suite se actualiza',
    equipe: 'El equipo recibe el aviso',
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
  },
  cenas: [
    {
      id: 'restaurante',
      icone: '🍽️',
      nome: 'Restaurante',
      resumo:
        'Una pantallita en cada mesa: el cliente ve la carta, pregunta y pide, y el pedido va directo a la cocina y al mesero.',
      tela: 'mesa',
      rotuloTela: 'Mesa 7',
      conversa: [
        { de: 'cliente', texto: '¡Hola! ¿Qué tienen sin gluten?' },
        {
          de: 'bot',
          texto:
            '¡Buenas noches! 🌿 Sin gluten tenemos: [[Risotto de hongos]] [[Pescado a la plancha]]',
        },
        { de: 'cliente', texto: 'Un risotto y una limonada, por favor' },
        {
          de: 'bot',
          texto:
            'Pedido enviado a la cocina ✅ Risotto + limonada: $74. ¡La limonada ya va en camino!',
        },
        { de: 'cliente', texto: '¿El risotto lleva queso?' },
        {
          de: 'bot',
          texto:
            'Lleva parmesano. ¿Lo quieres sin? Todavía hay tiempo: [[Sin queso]] [[Así está bien]]',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Salón',
        itens: [
          {
            hora: '20:00',
            texto: 'Reserva · 4 personas',
            detalhe: 'Mesa 12 · cumpleaños',
          },
          {
            texto: 'Mesa 3 · 2 pastas, 1 jugo',
            detalhe: 'Mesero Leo',
            estados: [{ noPasso: 0, rotulo: 'Servido' }],
          },
          {
            texto: 'Mesa 7 · risotto + limonada',
            detalhe: 'Sin gluten',
            noPasso: 3,
            estados: [
              { noPasso: 3, rotulo: 'En la cocina' },
              { noPasso: 5, rotulo: 'Limonada en camino' },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Mesero Leo',
        texto: 'Mesa 7: llevar la limonada. Risotto en la cocina.',
        noPasso: 3,
      },
    },
    {
      id: 'consultorio',
      icone: '🩺',
      nome: 'Consultorio',
      resumo:
        'El paciente agenda por WhatsApp, la recepción lo ve en la agenda de la doctora y nadie tiene que contestar el teléfono.',
      tela: 'celular',
      rotuloTela: 'Clínica Bienestar',
      conversa: [
        {
          de: 'cliente',
          texto: 'Hola, quiero una consulta con la Dra. Helena',
        },
        {
          de: 'bot',
          texto:
            '¡Claro! La Dra. Helena tiene el martes: [[9:00]] [[10:30]] [[otro día]]',
        },
        { de: 'cliente', texto: 'A las 10:30 está perfecto' },
        {
          de: 'bot',
          texto:
            'Agendado: martes, 10:30, con la Dra. Helena ✅ Trae tu credencial del seguro. ¡Te lo recuerdo un día antes!',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Dra. Helena · martes',
        itens: [
          { hora: '09:00', texto: 'Marcos Lima', detalhe: 'Control' },
          {
            hora: '10:30',
            texto: 'Ana Prado',
            detalhe: 'Consulta · seguro',
            noPasso: 3,
          },
          { hora: '14:00', texto: 'Pablo Ruiz', detalhe: 'Primera consulta' },
        ],
      },
      aviso: {
        quem: 'Recepción',
        texto:
          'Nueva consulta el martes a las 10:30, agendada por el asistente.',
        noPasso: 3,
      },
    },
    {
      id: 'pizzaria',
      icone: '🍕',
      nome: 'Pizzería',
      resumo:
        'El pedido completo por WhatsApp, con el precio correcto de la carta, directo en la pantalla de la cocina.',
      tela: 'celular',
      rotuloTela: 'Pizzería Horno de Leña',
      conversa: [
        {
          de: 'cliente',
          texto: 'Quiero una grande, mitad peperoni y mitad margarita',
        },
        {
          de: 'bot',
          texto:
            '¡Anotado! 🍕 Grande mitad y mitad: $62. [[A domicilio]] [[Para recoger]]',
        },
        { de: 'cliente', texto: 'A domicilio, calle de las Flores 120' },
        {
          de: 'bot',
          texto:
            'Pedido nº 418 en la cocina ✅ Llega en unos 40 minutos. ¡Te aviso cuando salga!',
        },
      ],
      suite: {
        ferramenta: 'Pedidos',
        titulo: 'Cocina',
        itens: [
          {
            texto: 'Nº 417 · 2 medianas',
            detalhe: 'Para recoger',
            estados: [{ noPasso: 0, rotulo: 'Lista' }],
          },
          {
            texto: 'Nº 418 · grande mitad y mitad',
            detalhe: 'Domicilio · calle de las Flores 120',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'En el horno' }],
          },
        ],
      },
      aviso: {
        quem: 'Cocina',
        texto:
          'Entró el pedido nº 418: grande, mitad peperoni, mitad margarita.',
        noPasso: 3,
      },
    },
    {
      id: 'barbearia',
      icone: '💈',
      nome: 'Barbería',
      resumo:
        'El cliente cambia su cita solo, eligiendo entre los horarios libres, y además pide apartar un producto para comprar ahí.',
      tela: 'celular',
      rotuloTela: 'Barbería de Beto',
      conversa: [
        {
          de: 'cliente',
          texto: 'Tengo corte mañana a las 15h, ¿puedo cambiarlo?',
        },
        {
          de: 'bot',
          texto:
            '¡Sí! Tienes Corte con Beto mañana a las 15:00. Libres: [[16:00]] [[17:30]] [[otro día]]',
        },
        { de: 'cliente', texto: 'A las 16h. ¿Y me apartas una pomada?' },
        {
          de: 'bot',
          texto:
            'Cambiado a mañana a las 16:00 ✅ Aparté 1 pomada para peinar ($35) para que la pagues aquí.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Beto · mañana',
        itens: [
          { hora: '14:00', texto: 'Rafael Costa', detalhe: 'Corte + barba' },
          {
            hora: '16:00',
            texto: 'Carlos Díaz',
            detalhe: 'Corte · antes 15:00',
            noPasso: 3,
          },
          {
            texto: '1 pomada apartada',
            detalhe: 'Para Carlos · stock: 2',
            noPasso: 3,
          },
        ],
      },
      aviso: {
        quem: 'Beto',
        texto: 'Carlos movió su corte de las 15:00 a las 16:00.',
        noPasso: 3,
      },
    },
    {
      id: 'unhas',
      icone: '💅',
      nome: 'Salón de uñas',
      resumo:
        'El asistente explica cada servicio con precio y tiempo, y agenda con la profesional que tiene horario.',
      tela: 'celular',
      rotuloTela: 'Studio Julia Nails',
      conversa: [
        {
          de: 'cliente',
          texto: '¿Hacen uñas acrílicas en gel? ¿Cuánto cuesta?',
        },
        {
          de: 'bot',
          texto:
            '¡Sí! 💅 Uñas en gel: $140, unas 2 horas. El sábado Julia tiene: [[9:00]] [[13:00]]',
        },
        { de: 'cliente', texto: '¡A las 13h!' },
        {
          de: 'bot',
          texto: 'Listo: sábado a las 13:00 con Julia ✅ Ven sin esmalte, ¿sí?',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Julia · sábado',
        itens: [
          { hora: '09:00', texto: 'Bea Santos', detalhe: 'Manos y pies' },
          {
            hora: '13:00',
            texto: 'Larisa Melo',
            detalhe: 'Uñas en gel · 2h',
            noPasso: 3,
          },
        ],
      },
      aviso: {
        quem: 'Julia',
        texto: 'Nuevas uñas en gel el sábado a las 13:00.',
        noPasso: 3,
      },
    },
    {
      id: 'tatuador',
      icone: '🖋️',
      nome: 'Estudio de tatuajes',
      resumo:
        'Cotización con referencia, anticipo y sesión agendada, sin que el tatuador suelte la máquina.',
      tela: 'celular',
      rotuloTela: 'Rafa Tattoo',
      conversa: [
        {
          de: 'cliente',
          texto: 'Quiero cotizar un fineline en la muñeca, de unos 5 cm',
        },
        {
          de: 'bot',
          texto:
            'Un fineline de hasta 5 cm parte de $350. ¿Tienes una referencia para enviarme?',
        },
        { de: 'cliente', texto: '📎 referencia.jpg' },
        {
          de: 'bot',
          texto:
            '¡Precioso! Es una sesión de 1h30. Un anticipo de $100 asegura el horario: [[viernes 15:00]] [[lunes 10:00]]',
        },
      ],
      suite: {
        ferramenta: 'Cotizaciones',
        titulo: 'Rafa',
        itens: [
          {
            texto: 'Rosa en el hombro',
            detalhe: 'Sesión agendada · jueves',
            estados: [{ noPasso: 0, rotulo: 'Anticipo pagado' }],
          },
          {
            texto: 'Fineline en la muñeca · 5 cm',
            detalhe: 'Con referencia · $350',
            noPasso: 2,
            estados: [
              { noPasso: 2, rotulo: 'Referencia recibida' },
              { noPasso: 3, rotulo: 'Esperando anticipo' },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Rafa',
        texto: 'Nueva cotización con referencia: fineline en la muñeca.',
        noPasso: 3,
      },
    },
  ],
})
