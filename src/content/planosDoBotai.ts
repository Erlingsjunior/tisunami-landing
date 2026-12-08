import { produtoPlanosDataSchema } from '@/components/ProdutoPlanos/ProdutoPlanos.schema'
import { ABRE_CONTATO } from '@/content/atalhos'

// Os pacotes do BotAí, aprovados pelo Erling em 07/12/2026: duas famílias em
// abas (BotAí: atendimento para qualquer negócio, sem comissão; Boraí: para
// quem recebe viajantes, mensalidade com desconto e comissão só pelo QR Code)
// e o "Monte seu pacote". Os preços ficam aqui em cima, iguais nos 3 idiomas
// (em reais também no inglês e no espanhol). Para mudar um preço, troque só
// aqui. Médico, psicólogo, advogado e escola NUNCA entram na família Boraí.

/** Destino dos botões de contratar (o criador do assistente, com o Dave). */
const CONTRATAR = '#criar'

const BOTAI = {
  beleza: 'R$ 147',
  consultorio: 'R$ 167',
  aulas: 'R$ 147',
  restaurante: 'R$ 197',
  loja: 'R$ 197',
}

const BORAI = {
  gratis: 'R$ 0',
  temporada: 'R$ 147',
  pousada: 'R$ 347',
  hotel: 'R$ 597',
  bares: 'R$ 147',
  passeios: 'R$ 97',
  lojas: 'R$ 97',
}

/** O mesmo serviço fora do Boraí (quem sai da rede volta a este preço). */
const FORA_DO_BORAI = {
  temporada: 'R$ 197',
  pousada: 'R$ 447',
  bares: 'R$ 197',
  passeios: 'R$ 147',
  lojas: 'R$ 197',
}

/** Monte seu pacote: preços em reais por mês. */
const MONTADOR = {
  base: 97,
  agenda: 49,
  lembretes: 39,
  caixa: 39,
  estoque: 49,
  resumo: 19,
  equipe: 29,
  airbnb: 99,
  vip: 99,
  /** A chave "Estou no Boraí": 25% de desconto na soma. */
  desconto: 0.25,
}

/** Tipos de negócio do montador: `borai` mostra a chave "Estou no Boraí". */
const TIPOS = [
  { id: 'hospedagem', borai: true },
  { id: 'restaurante', borai: true },
  { id: 'bar', borai: true },
  { id: 'passeio', borai: true },
  { id: 'loja', borai: true },
  { id: 'beleza', borai: false },
  { id: 'saude', borai: false },
  { id: 'advocacia', borai: false },
  { id: 'escola', borai: false },
  { id: 'outro', borai: false },
] as const

type NomesDosTipos = Record<(typeof TIPOS)[number]['id'], string>

const tipos = (nomes: NomesDosTipos) =>
  TIPOS.map((tipo) => ({ ...tipo, nome: nomes[tipo.id] }))

type NomesDasPecas = Record<
  Exclude<keyof typeof MONTADOR, 'base' | 'desconto'>,
  { nome: string; descricao: string }
>

/** As peças do montador, na mesma ordem e com os mesmos preços nos 3 idiomas. */
const pecas = (nomes: NomesDasPecas) =>
  (Object.keys(nomes) as (keyof NomesDasPecas)[]).map((id) => ({
    id,
    ...nomes[id],
    preco: MONTADOR[id],
  }))

export const planosDoBotai = produtoPlanosDataSchema.parse({
  id: 'planos',
  selo: 'Pacotes',
  titulo: 'Comece grátis. Pague só se gostar.',
  descricao:
    'Escolha o pacote do seu tipo de negócio. Quem recebe viajantes entra no Boraí e paga menos por mês, com comissão só quando o cliente chega pelo QR Code. Ninguém é cortado por usar muito: passou da franquia, o assistente continua atendendo.',
  rotuloDasAbas: 'Famílias de pacotes',
  familias: [
    {
      id: 'pacotes-botai',
      titulo: 'BotAí: atendimento para o seu negócio',
      faixa: {
        titulo: 'Todos os pacotes BotAí têm',
        texto:
          'o chatbot com IA no WhatsApp, os clientes lembrados (gostos, compras e aniversário) e o app no celular. Sem comissão.',
      },
      pacotes: [
        {
          nome: 'Beleza e bem-estar',
          paraQuem: 'Barbearia, salão, manicure, estética, pilates e estúdio',
          preco: BOTAI.beleza,
          periodo: '/mês',
          itens: [
            'Agenda pelo chatbot',
            'Lembrete e confirmação do horário',
            'Aviso de retorno, uns 30 dias depois',
            'Caixa simples',
            'Até 3 profissionais',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Consultório e escritório',
          paraQuem:
            'Médico, psicólogo, dentista, nutricionista, fisioterapeuta, advogado e contador',
          preco: BOTAI.consultorio,
          periodo: '/mês',
          itens: [
            'Agenda pelo chatbot',
            'Confirmação, remarcação e aviso de falta',
            'Pré-cadastro só com o necessário',
            'Sigilo: o chatbot agenda e informa, nunca orienta sobre o caso',
            'Até 3 profissionais',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Aulas e cursos',
          paraQuem: 'Escola de idiomas, música, reforço e academia pequena',
          preco: BOTAI.aulas,
          periodo: '/mês',
          itens: [
            'Aula experimental marcada pelo chatbot',
            'Matrícula',
            'Agenda de turmas',
            'Lembrete de mensalidade',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Restaurante e delivery',
          paraQuem: 'Restaurante, lanchonete, pizzaria e bar de bairro',
          preco: BOTAI.restaurante,
          periodo: '/mês',
          itens: [
            'Pedido pelo WhatsApp, com o cardápio',
            'Reserva de mesa',
            'Estoque',
            'Caixa',
            'Resumo do dia no celular',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Loja e varejo',
          paraQuem: 'Loja física ou on-line',
          preco: BOTAI.loja,
          periodo: '/mês',
          itens: [
            'Catálogo',
            'Pedido pelo chatbot',
            'Estoque',
            'Caixa',
            'Resumo do dia no celular',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
      ],
    },
    {
      id: 'pacotes-borai',
      titulo: 'Boraí: para quem recebe viajantes',
      faixa: {
        titulo: 'Desconto enquanto você estiver ativo no Boraí.',
        texto:
          'Os pacotes Boraí têm tudo do BotAí, mais a sua página no Boraí, o QR Code e o concierge da rede. Quem sai do Boraí volta ao preço do BotAí.',
      },
      comissao: {
        rotulo: 'Comissão:',
        nota: 'Só quando o cliente chega pelo QR Code.',
        foraDoBorai: 'Fora do Boraí:',
      },
      pacotes: [
        {
          nome: 'Boraí Grátis Airbnb',
          paraQuem: 'Qualquer anfitrião do Airbnb',
          preco: BORAI.gratis,
          periodo: '/mês',
          comissao: '11% por reserva',
          itens: [
            'Sua casa no Boraí',
            'Concierge depois da reserva',
            'Até 5 hóspedes por mês',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Temporada',
          paraQuem:
            'Casa ou apartamento no Airbnb ou Booking, de 1 a 5 imóveis',
          preco: BORAI.temporada,
          periodo: '/mês',
          foraDoBorai: FORA_DO_BORAI.temporada,
          comissao: '7% por reserva',
          itens: [
            'Vendedor antes da reserva e concierge depois',
            'Até 30 hóspedes por mês',
            'Agenda de entrada, saída e limpeza',
            'Tarefas da equipe',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Pousada',
          paraQuem: 'Pousada, hostel e hotel pequeno, até 30 quartos',
          preco: BORAI.pousada,
          periodo: '/mês',
          foraDoBorai: FORA_DO_BORAI.pousada,
          comissao: '5% por reserva',
          itens: [
            'Tudo do Temporada, com até 200 hóspedes por mês',
            'Reserva de quartos',
            'Consumo no caixa e estoque do frigobar e do café',
            'Resumo do dia no celular',
            'Equipe de até 10 pessoas',
            'Atendimento VIP e suporte',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Hotel',
          paraQuem: 'Hotel com mais de 30 quartos',
          prefixo: 'Sob consulta, a partir de',
          preco: BORAI.hotel,
          periodo: '/mês',
          comissao: '5% por reserva',
          itens: [
            'Tudo da Pousada',
            'Integração com o sistema do hotel',
            'Projeto feito com a nossa equipe',
          ],
          acao: { rotulo: 'Pedir orçamento', href: ABRE_CONTATO },
        },
        {
          nome: 'Bares e restaurantes',
          paraQuem: 'Restaurante, bar, quiosque e café que recebem turista',
          preco: BORAI.bares,
          periodo: '/mês',
          foraDoBorai: FORA_DO_BORAI.bares,
          comissao: 'R$ 4 por pessoa',
          itens: [
            'Reserva de mesa pelo concierge',
            'Cardápio',
            'Fila de espera',
            'Caixa e estoque',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Passeios e experiências',
          paraQuem: 'Surfe, yoga, mergulho, trilha, guia, barco e agência',
          preco: BORAI.passeios,
          periodo: '/mês',
          foraDoBorai: FORA_DO_BORAI.passeios,
          comissao: '9% por passeio',
          itens: [
            'Agenda de saídas e vagas',
            'Aviso de clima e cancelamento',
            'Lista de participantes',
          ],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
        {
          nome: 'Lojas do viajante',
          paraQuem: 'Surf shop, artesanato, lembranças e moda praia',
          preco: BORAI.lojas,
          periodo: '/mês',
          foraDoBorai: FORA_DO_BORAI.lojas,
          comissao: '8% por item',
          itens: ['Catálogo com QR Code de desconto (mínimo de 10%, no item que você escolher)', 'Estoque', 'Caixa'],
          acao: { rotulo: 'Começar grátis', href: CONTRATAR },
        },
      ],
    },
  ],
  montador: {
    id: 'monte-seu-pacote',
    selo: 'Sob medida',
    titulo: 'Monte seu pacote',
    descricao:
      'Comece pela base e ligue só as peças que o seu negócio usa. O total muda na hora.',
    tipos: {
      rotulo: 'Qual é o seu negócio?',
      opcoes: tipos({
        hospedagem: 'Hospedagem',
        restaurante: 'Restaurante',
        bar: 'Bar',
        passeio: 'Passeio ou experiência',
        loja: 'Loja',
        beleza: 'Beleza e bem-estar',
        saude: 'Saúde',
        advocacia: 'Advocacia',
        escola: 'Escola ou curso',
        outro: 'Outro',
      }),
    },
    base: {
      nome: 'Base',
      preco: MONTADOR.base,
      fixa: 'Vem sempre',
      itens: [
        'Chatbot com IA',
        'Clientes com memória',
        'App no celular',
        '2.000 respostas',
      ],
    },
    pecas: {
      rotulo: 'Ligue as peças que quiser',
      itens: pecas({
        agenda: { nome: 'Agenda', descricao: 'Horários marcados pelo chatbot' },
        lembretes: {
          nome: 'Lembretes e retorno',
          descricao: 'Confirma o horário e chama o cliente de volta',
        },
        caixa: {
          nome: 'Caixa',
          descricao: 'Quanto entrou no dia, sem fazer conta',
        },
        estoque: {
          nome: 'Estoque',
          descricao: 'O que tem e o que está acabando',
        },
        resumo: { nome: 'Resumo do dia', descricao: 'Chega no seu celular' },
        equipe: {
          nome: 'Equipe e tarefas',
          descricao: 'Cada pessoa com o seu login',
        },
        airbnb: { nome: 'Airbnb', descricao: 'Até 30 hóspedes por mês' },
        vip: {
          nome: 'VIP e suporte',
          descricao: 'Fale direto com a nossa equipe',
        },
      }),
    },
    chave: {
      rotulo: 'Estou no Boraí',
      apoio: '25% de desconto na soma',
      ligada:
        'A comissão pelo QR Code passa a valer: você paga só quando o cliente chega pelo QR Code. O desconto vale enquanto você estiver ativo no Boraí.',
      desconto: MONTADOR.desconto,
    },
    total: {
      rotulo: 'Seu pacote',
      periodo: '/mês',
      dentro: 'O que vem dentro',
      soma: 'Soma das peças',
      desconto: 'Desconto do Boraí (25%)',
    },
    acao: { rotulo: 'Quero este pacote', href: CONTRATAR },
  },
  nota: 'Todos os pacotes: 7 dias grátis, sem cartão. No pagamento anual, 2 meses saem de graça. Sem fidelidade.',
  pessoa: {
    texto:
      'Prefere conversar com alguém? Na conversa com o Dave, é só pedir “falar com uma pessoa” que ele chama a equipe da T.I.Sunami.',
    rotulo: 'Falar com uma pessoa',
    href: ABRE_CONTATO,
  },
})

/** English version (ready for /en/botai). Prices stay in reais. */
export const planosDoBotaiEn = produtoPlanosDataSchema.parse({
  id: 'planos',
  selo: 'Packages',
  titulo: 'Start free. Pay only if you like it.',
  descricao:
    'Pick the package for your kind of business. If you host travellers, join Boraí and pay less each month, with a commission only when the customer arrives through the QR Code. Nobody gets cut off for using it a lot: go past your allowance and the assistant keeps answering.',
  rotuloDasAbas: 'Package families',
  familias: [
    {
      id: 'pacotes-botai',
      titulo: 'BotAí: customer service for your business',
      faixa: {
        titulo: 'Every BotAí package has',
        texto:
          'the AI chatbot on WhatsApp, customers remembered (tastes, purchases and birthday) and the mobile app. No commission.',
      },
      pacotes: [
        {
          nome: 'Beauty and wellness',
          paraQuem: 'Barbershop, salon, nails, aesthetics, pilates and studio',
          preco: BOTAI.beleza,
          periodo: '/month',
          itens: [
            'Bookings through the chatbot',
            'Appointment reminder and confirmation',
            'Come-back reminder, about 30 days later',
            'Simple cash book',
            'Up to 3 professionals',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Practice and office',
          paraQuem:
            'Doctor, psychologist, dentist, nutritionist, physiotherapist, lawyer and accountant',
          preco: BOTAI.consultorio,
          periodo: '/month',
          itens: [
            'Bookings through the chatbot',
            'Confirmation, rescheduling and no-show alert',
            'Pre-registration with only what is needed',
            'Confidential: the chatbot books and informs, never advises on the case',
            'Up to 3 professionals',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Classes and courses',
          paraQuem: 'Language and music schools, tutoring and small gyms',
          preco: BOTAI.aulas,
          periodo: '/month',
          itens: [
            'Trial class booked by the chatbot',
            'Enrolment',
            'Class schedule',
            'Monthly fee reminder',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Restaurant and delivery',
          paraQuem: 'Restaurant, snack bar, pizzeria and neighbourhood bar',
          preco: BOTAI.restaurante,
          periodo: '/month',
          itens: [
            'Orders on WhatsApp, with the menu',
            'Table bookings',
            'Stock',
            'Cash book',
            'Daily summary on your phone',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Shop and retail',
          paraQuem: 'Physical or online shop',
          preco: BOTAI.loja,
          periodo: '/month',
          itens: [
            'Catalogue',
            'Orders through the chatbot',
            'Stock',
            'Cash book',
            'Daily summary on your phone',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
      ],
    },
    {
      id: 'pacotes-borai',
      titulo: 'Boraí: for those who host travellers',
      faixa: {
        titulo: 'A discount for as long as you are active on Boraí.',
        texto:
          'Boraí packages have everything BotAí has, plus your page on Boraí, the QR Code and the network concierge. Leave Boraí and you go back to the BotAí price.',
      },
      comissao: {
        rotulo: 'Commission:',
        nota: 'Only when the customer arrives through the QR Code.',
        foraDoBorai: 'Outside Boraí:',
      },
      pacotes: [
        {
          nome: 'Boraí Free Airbnb',
          paraQuem: 'Any Airbnb host',
          preco: BORAI.gratis,
          periodo: '/month',
          comissao: '11% per booking',
          itens: [
            'Your home on Boraí',
            'Concierge after the booking',
            'Up to 5 guests a month',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Holiday rental',
          paraQuem: 'House or flat on Airbnb or Booking, 1 to 5 properties',
          preco: BORAI.temporada,
          periodo: '/month',
          foraDoBorai: FORA_DO_BORAI.temporada,
          comissao: '7% per booking',
          itens: [
            'Seller before the booking and concierge after',
            'Up to 30 guests a month',
            'Check-in, check-out and cleaning schedule',
            'Team tasks',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Guesthouse',
          paraQuem: 'Guesthouse, hostel and small hotel, up to 30 rooms',
          preco: BORAI.pousada,
          periodo: '/month',
          foraDoBorai: FORA_DO_BORAI.pousada,
          comissao: '5% per booking',
          itens: [
            'Everything in Holiday rental, with up to 200 guests a month',
            'Room bookings',
            'Charges on the cash book and stock for minibar and breakfast',
            'Daily summary on your phone',
            'Team of up to 10 people',
            'VIP service and support',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Hotel',
          paraQuem: 'Hotel with more than 30 rooms',
          prefixo: 'On request, from',
          preco: BORAI.hotel,
          periodo: '/month',
          comissao: '5% per booking',
          itens: [
            'Everything in Guesthouse',
            'Integration with the hotel system',
            'A project built with our team',
          ],
          acao: { rotulo: 'Ask for a quote', href: ABRE_CONTATO },
        },
        {
          nome: 'Bars and restaurants',
          paraQuem:
            'Restaurant, bar, beach kiosk and café that welcome tourists',
          preco: BORAI.bares,
          periodo: '/month',
          foraDoBorai: FORA_DO_BORAI.bares,
          comissao: 'R$ 4 per person',
          itens: [
            'Table bookings through the concierge',
            'Menu',
            'Waiting list',
            'Cash book and stock',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Tours and experiences',
          paraQuem: 'Surfing, yoga, diving, hiking, guides, boats and agencies',
          preco: BORAI.passeios,
          periodo: '/month',
          foraDoBorai: FORA_DO_BORAI.passeios,
          comissao: '9% per tour',
          itens: [
            'Departures and spots schedule',
            'Weather and cancellation alerts',
            'Participant list',
          ],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
        {
          nome: 'Shops for travellers',
          paraQuem: 'Surf shop, crafts, souvenirs and beachwear',
          preco: BORAI.lojas,
          periodo: '/month',
          foraDoBorai: FORA_DO_BORAI.lojas,
          comissao: '8% per item',
          itens: ['Catalogue with a discount QR Code (at least 10%, on the item you choose)', 'Stock', 'Cash book'],
          acao: { rotulo: 'Start free', href: CONTRATAR },
        },
      ],
    },
  ],
  montador: {
    id: 'monte-seu-pacote',
    selo: 'Made to measure',
    titulo: 'Build your package',
    descricao:
      'Start with the base and switch on only the pieces your business uses. The total changes right away.',
    tipos: {
      rotulo: 'What is your business?',
      opcoes: tipos({
        hospedagem: 'Accommodation',
        restaurante: 'Restaurant',
        bar: 'Bar',
        passeio: 'Tour or experience',
        loja: 'Shop',
        beleza: 'Beauty and wellness',
        saude: 'Health',
        advocacia: 'Law firm',
        escola: 'School or course',
        outro: 'Other',
      }),
    },
    base: {
      nome: 'Base',
      preco: MONTADOR.base,
      fixa: 'Always included',
      itens: [
        'AI chatbot',
        'Customers with memory',
        'Mobile app',
        '2,000 replies',
      ],
    },
    pecas: {
      rotulo: 'Switch on the pieces you want',
      itens: pecas({
        agenda: { nome: 'Calendar', descricao: 'Slots booked by the chatbot' },
        lembretes: {
          nome: 'Reminders and come-backs',
          descricao: 'Confirms the slot and brings the customer back',
        },
        caixa: { nome: 'Cash book', descricao: 'What came in today, no maths' },
        estoque: {
          nome: 'Stock',
          descricao: 'What you have and what is running out',
        },
        resumo: { nome: 'Daily summary', descricao: 'Lands on your phone' },
        equipe: {
          nome: 'Team and tasks',
          descricao: 'Everyone with their own login',
        },
        airbnb: { nome: 'Airbnb', descricao: 'Up to 30 guests a month' },
        vip: {
          nome: 'VIP and support',
          descricao: 'Talk straight to our team',
        },
      }),
    },
    chave: {
      rotulo: 'I am on Boraí',
      apoio: '25% off the total',
      ligada:
        'The QR Code commission now applies: you pay only when the customer arrives through the QR Code. The discount lasts for as long as you are active on Boraí.',
      desconto: MONTADOR.desconto,
    },
    total: {
      rotulo: 'Your package',
      periodo: '/month',
      dentro: 'What is inside',
      soma: 'Pieces added up',
      desconto: 'Boraí discount (25%)',
    },
    acao: { rotulo: 'I want this package', href: CONTRATAR },
  },
  nota: 'All packages: 7 days free, no card needed. Pay yearly and 2 months are free. No lock-in.',
  pessoa: {
    texto:
      'Rather talk to someone? In the chat with Dave, just ask to “talk to a person” and he calls the T.I.Sunami team.',
    rotulo: 'Talk to a person',
    href: ABRE_CONTATO,
  },
})

/** Versión en español (lista para /es/botai). Los precios siguen en reales. */
export const planosDoBotaiEs = produtoPlanosDataSchema.parse({
  id: 'planos',
  selo: 'Paquetes',
  titulo: 'Empieza gratis. Paga solo si te gusta.',
  descricao:
    'Elige el paquete de tu tipo de negocio. Si recibes viajeros, entra en Boraí y paga menos al mes, con comisión solo cuando el cliente llega por el código QR. Nadie queda cortado por usar mucho: si pasas la franquicia, el asistente sigue atendiendo.',
  rotuloDasAbas: 'Familias de paquetes',
  familias: [
    {
      id: 'pacotes-botai',
      titulo: 'BotAí: atención para tu negocio',
      faixa: {
        titulo: 'Todos los paquetes BotAí tienen',
        texto:
          'el chatbot con IA en WhatsApp, los clientes recordados (gustos, compras y cumpleaños) y la app en el celular. Sin comisión.',
      },
      pacotes: [
        {
          nome: 'Belleza y bienestar',
          paraQuem: 'Barbería, salón, manicura, estética, pilates y estudio',
          preco: BOTAI.beleza,
          periodo: '/mes',
          itens: [
            'Agenda por el chatbot',
            'Recordatorio y confirmación de la hora',
            'Aviso de regreso, unos 30 días después',
            'Caja simple',
            'Hasta 3 profesionales',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Consultorio y oficina',
          paraQuem:
            'Médico, psicólogo, dentista, nutricionista, fisioterapeuta, abogado y contador',
          preco: BOTAI.consultorio,
          periodo: '/mes',
          itens: [
            'Agenda por el chatbot',
            'Confirmación, cambio de hora y aviso de ausencia',
            'Registro previo solo con lo necesario',
            'Confidencial: el chatbot agenda e informa, nunca orienta sobre el caso',
            'Hasta 3 profesionales',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Clases y cursos',
          paraQuem:
            'Escuela de idiomas, música, refuerzo escolar y gimnasio pequeño',
          preco: BOTAI.aulas,
          periodo: '/mes',
          itens: [
            'Clase de prueba agendada por el chatbot',
            'Inscripción',
            'Agenda de grupos',
            'Recordatorio de la mensualidad',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Restaurante y delivery',
          paraQuem: 'Restaurante, cafetería, pizzería y bar de barrio',
          preco: BOTAI.restaurante,
          periodo: '/mes',
          itens: [
            'Pedidos por WhatsApp, con el menú',
            'Reserva de mesa',
            'Stock',
            'Caja',
            'Resumen del día en el celular',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Tienda y comercio',
          paraQuem: 'Tienda física u online',
          preco: BOTAI.loja,
          periodo: '/mes',
          itens: [
            'Catálogo',
            'Pedidos por el chatbot',
            'Stock',
            'Caja',
            'Resumen del día en el celular',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
      ],
    },
    {
      id: 'pacotes-borai',
      titulo: 'Boraí: para quien recibe viajeros',
      faixa: {
        titulo: 'Descuento mientras estés activo en Boraí.',
        texto:
          'Los paquetes Boraí tienen todo lo de BotAí, más tu página en Boraí, el código QR y el conserje de la red. Quien sale de Boraí vuelve al precio de BotAí.',
      },
      comissao: {
        rotulo: 'Comisión:',
        nota: 'Solo cuando el cliente llega por el código QR.',
        foraDoBorai: 'Fuera de Boraí:',
      },
      pacotes: [
        {
          nome: 'Boraí Gratis Airbnb',
          paraQuem: 'Cualquier anfitrión de Airbnb',
          preco: BORAI.gratis,
          periodo: '/mes',
          comissao: '11% por reserva',
          itens: [
            'Tu casa en Boraí',
            'Conserje después de la reserva',
            'Hasta 5 huéspedes al mes',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Temporada',
          paraQuem:
            'Casa o departamento en Airbnb o Booking, de 1 a 5 inmuebles',
          preco: BORAI.temporada,
          periodo: '/mes',
          foraDoBorai: FORA_DO_BORAI.temporada,
          comissao: '7% por reserva',
          itens: [
            'Vendedor antes de la reserva y conserje después',
            'Hasta 30 huéspedes al mes',
            'Agenda de entrada, salida y limpieza',
            'Tareas del equipo',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Posada',
          paraQuem: 'Posada, hostel y hotel pequeño, hasta 30 habitaciones',
          preco: BORAI.pousada,
          periodo: '/mes',
          foraDoBorai: FORA_DO_BORAI.pousada,
          comissao: '5% por reserva',
          itens: [
            'Todo lo de Temporada, con hasta 200 huéspedes al mes',
            'Reserva de habitaciones',
            'Consumos en la caja y stock del minibar y del desayuno',
            'Resumen del día en el celular',
            'Equipo de hasta 10 personas',
            'Atención VIP y soporte',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Hotel',
          paraQuem: 'Hotel con más de 30 habitaciones',
          prefixo: 'A consultar, desde',
          preco: BORAI.hotel,
          periodo: '/mes',
          comissao: '5% por reserva',
          itens: [
            'Todo lo de Posada',
            'Integración con el sistema del hotel',
            'Proyecto hecho con nuestro equipo',
          ],
          acao: { rotulo: 'Pedir presupuesto', href: ABRE_CONTATO },
        },
        {
          nome: 'Bares y restaurantes',
          paraQuem: 'Restaurante, bar, quiosco y café que reciben turistas',
          preco: BORAI.bares,
          periodo: '/mes',
          foraDoBorai: FORA_DO_BORAI.bares,
          comissao: 'R$ 4 por persona',
          itens: [
            'Reserva de mesa por el conserje',
            'Menú',
            'Lista de espera',
            'Caja y stock',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Paseos y experiencias',
          paraQuem: 'Surf, yoga, buceo, senderismo, guías, barcos y agencias',
          preco: BORAI.passeios,
          periodo: '/mes',
          foraDoBorai: FORA_DO_BORAI.passeios,
          comissao: '9% por paseo',
          itens: [
            'Agenda de salidas y cupos',
            'Aviso de clima y cancelación',
            'Lista de participantes',
          ],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
        {
          nome: 'Tiendas del viajero',
          paraQuem: 'Surf shop, artesanía, recuerdos y moda de playa',
          preco: BORAI.lojas,
          periodo: '/mes',
          foraDoBorai: FORA_DO_BORAI.lojas,
          comissao: '8% por artículo',
          itens: ['Catálogo con código QR de descuento (mínimo 10%, en el artículo que elijas)', 'Stock', 'Caja'],
          acao: { rotulo: 'Empezar gratis', href: CONTRATAR },
        },
      ],
    },
  ],
  montador: {
    id: 'monte-seu-pacote',
    selo: 'A medida',
    titulo: 'Arma tu paquete',
    descricao:
      'Empieza por la base y activa solo las piezas que usa tu negocio. El total cambia al instante.',
    tipos: {
      rotulo: '¿Cuál es tu negocio?',
      opcoes: tipos({
        hospedagem: 'Alojamiento',
        restaurante: 'Restaurante',
        bar: 'Bar',
        passeio: 'Paseo o experiencia',
        loja: 'Tienda',
        beleza: 'Belleza y bienestar',
        saude: 'Salud',
        advocacia: 'Abogacía',
        escola: 'Escuela o curso',
        outro: 'Otro',
      }),
    },
    base: {
      nome: 'Base',
      preco: MONTADOR.base,
      fixa: 'Siempre incluida',
      itens: [
        'Chatbot con IA',
        'Clientes con memoria',
        'App en el celular',
        '2.000 respuestas',
      ],
    },
    pecas: {
      rotulo: 'Activa las piezas que quieras',
      itens: pecas({
        agenda: {
          nome: 'Agenda',
          descricao: 'Horas reservadas por el chatbot',
        },
        lembretes: {
          nome: 'Recordatorios y regreso',
          descricao: 'Confirma la hora y trae al cliente de vuelta',
        },
        caixa: {
          nome: 'Caja',
          descricao: 'Cuánto entró en el día, sin hacer cuentas',
        },
        estoque: {
          nome: 'Stock',
          descricao: 'Lo que tienes y lo que se acaba',
        },
        resumo: { nome: 'Resumen del día', descricao: 'Llega a tu celular' },
        equipe: {
          nome: 'Equipo y tareas',
          descricao: 'Cada persona con su acceso',
        },
        airbnb: { nome: 'Airbnb', descricao: 'Hasta 30 huéspedes al mes' },
        vip: {
          nome: 'VIP y soporte',
          descricao: 'Habla directo con nuestro equipo',
        },
      }),
    },
    chave: {
      rotulo: 'Estoy en Boraí',
      apoio: '25% de descuento en el total',
      ligada:
        'La comisión por el código QR pasa a valer: pagas solo cuando el cliente llega por el código QR. El descuento vale mientras estés activo en Boraí.',
      desconto: MONTADOR.desconto,
    },
    total: {
      rotulo: 'Tu paquete',
      periodo: '/mes',
      dentro: 'Lo que trae',
      soma: 'Suma de las piezas',
      desconto: 'Descuento de Boraí (25%)',
    },
    acao: { rotulo: 'Quiero este paquete', href: CONTRATAR },
  },
  nota: 'Todos los paquetes: 7 días gratis, sin tarjeta. Con el pago anual, 2 meses salen gratis. Sin permanencia.',
  pessoa: {
    texto:
      '¿Prefieres hablar con alguien? En la conversación con Dave, solo pide “hablar con una persona” y él llama al equipo de T.I.Sunami.',
    rotulo: 'Hablar con una persona',
    href: ABRE_CONTATO,
  },
})
