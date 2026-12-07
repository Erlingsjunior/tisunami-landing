import { produtoPlanosDataSchema } from '@/components/ProdutoPlanos/ProdutoPlanos.schema'
import { ABRE_CONTATO } from '@/content/atalhos'

// Os 3 planos do BotAí (preços fechados pelo Erling). Para mudar o preço,
// troque só o campo `preco`. Nunca mostrar contagem (mensagens, itens ou
// profissionais): ninguém é cortado por usar muito. Exceção aprovada pelo
// Erling (06/12/2026): hóspedes do Airbnb por mês (grátis 5; 30 / 80 / 200). Integração com outros
// sistemas aparece só como "orçada à parte".

export const planosDoBotai = produtoPlanosDataSchema.parse({
  id: 'planos',
  selo: 'Planos',
  titulo: 'Comece grátis. Pague só se gostar.',
  descricao:
    'Os três planos têm o assistente com IA, a Suíte e o seu negócio no Boraí. Ninguém é cortado por usar muito: passou da franquia, o assistente continua atendendo.',
  planos: [
    {
      nome: 'Essencial',
      preco: 'R$ 197',
      periodo: '/mês',
      realce: 'Seu negócio no Boraí',
      itens: [
        'Um assistente com IA que atende por você no WhatsApp e no site, a qualquer hora',
        'Agenda e Tarefas que se organizam sozinhas, sem papel nem planilha',
        'Cada cliente lembrado: gostos, compras e aniversário, para você atender como amigo',
        'Tudo na mão, no aplicativo do celular',
        'Seu negócio no Boraí, o concierge pessoal de quem viaja, com a rede de reservas da região',
        'Atende e vende no Airbnb: até 30 hóspedes por mês',
      ],
      acao: { rotulo: 'Começar grátis', href: '#criar' },
    },
    {
      nome: 'Profissional',
      preco: 'R$ 397',
      periodo: '/mês',
      destaque: true,
      realce: 'Seu negócio no Boraí',
      itens: [
        'Tudo do Essencial, com o Boraí incluído',
        'Produtos com estoque: o assistente separa o produto e você vê o que tem sem contar prateleira',
        'Livro caixa que fecha o dia: você sabe quanto entrou sem fazer conta',
        'O resumo do dia chega no seu celular: o que vendeu, quem voltou e o que falta',
        'Atende e vende no Airbnb: até 80 hóspedes por mês',
      ],
      acao: { rotulo: 'Começar grátis', href: '#criar' },
    },
    {
      nome: 'Master',
      preco: 'R$ 597',
      periodo: '/mês',
      realce: 'Seu negócio no Boraí',
      itens: [
        'Tudo do Profissional, com o Boraí incluído',
        'Atende e vende no Airbnb: até 200 hóspedes por mês',
        'Atendimento VIP: você fala direto com a nossa equipe',
        'Suporte técnico, pedido no próprio chat',
      ],
      rodape: 'Integração com outros sistemas: orçada à parte.',
      acao: { rotulo: 'Começar grátis', href: '#criar' },
    },
  ],
  faixa: {
    titulo: 'Anfitrião do Airbnb? Comece de graça.',
    texto: 'O assistente cuida de 5 hóspedes por mês depois da reserva. Basta a sua casa estar no Boraí.',
  },
  nota: 'Todos os planos: 7 dias grátis, sem cartão. No plano anual, 2 meses saem de graça. Sem fidelidade.',
  pessoa: {
    texto:
      'Prefere conversar com alguém? Na conversa com o Dave, é só pedir “falar com uma pessoa” que ele chama a equipe da T.I.Sunami.',
    rotulo: 'Falar com uma pessoa',
    href: ABRE_CONTATO,
  },
})

/** English version (ready for /en/botai). */
export const planosDoBotaiEn = produtoPlanosDataSchema.parse({
  id: 'planos',
  selo: 'Plans',
  titulo: 'Start free. Pay only if you like it.',
  descricao:
    'All three plans include the AI assistant, the Suite and your business on Boraí. Nobody gets cut off for using it a lot: go past your allowance and the assistant keeps answering.',
  planos: [
    {
      nome: 'Essential',
      preco: 'R$ 197',
      periodo: '/month',
      realce: 'Your business on Boraí',
      itens: [
        'An AI assistant that answers for you on WhatsApp and on your website, any time',
        'Calendar and Tasks that organise themselves, no paper or spreadsheets',
        'Every customer remembered: tastes, purchases and birthday, so you serve them like a friend',
        'Everything at hand, in the mobile app',
        'Your business on Boraí, the personal concierge for travellers, with the local booking network',
        'Answers and sells on Airbnb: up to 30 guests a month',
      ],
      acao: { rotulo: 'Start free', href: '#criar' },
    },
    {
      nome: 'Professional',
      preco: 'R$ 397',
      periodo: '/month',
      destaque: true,
      realce: 'Your business on Boraí',
      itens: [
        'Everything in Essential, Boraí included',
        'Products with stock: the assistant sets the item aside and you see what you have without counting shelves',
        'A cash book that closes the day: you know what came in without doing the maths',
        'The daily summary lands on your phone: what sold, who came back and what is missing',
        'Answers and sells on Airbnb: up to 80 guests a month',
      ],
      acao: { rotulo: 'Start free', href: '#criar' },
    },
    {
      nome: 'Master',
      preco: 'R$ 597',
      periodo: '/month',
      realce: 'Your business on Boraí',
      itens: [
        'Everything in Professional, Boraí included',
        'Answers and sells on Airbnb: up to 200 guests a month',
        'VIP service: you talk straight to our team',
        'Technical support, requested in the chat itself',
      ],
      rodape: 'Integration with other systems: quoted separately.',
      acao: { rotulo: 'Start free', href: '#criar' },
    },
  ],
  faixa: {
    titulo: 'Airbnb host? Start free.',
    texto: 'The assistant looks after 5 guests a month after the booking. All it takes is your home on Boraí.',
  },
  nota: 'All plans: 7 days free, no card needed. On the yearly plan, 2 months are free. No lock-in.',
  pessoa: {
    texto:
      'Rather talk to someone? In the chat with Dave, just ask to “talk to a person” and he calls the T.I.Sunami team.',
    rotulo: 'Talk to a person',
    href: ABRE_CONTATO,
  },
})

/** Versión en español (lista para /es/botai). */
export const planosDoBotaiEs = produtoPlanosDataSchema.parse({
  id: 'planos',
  selo: 'Planes',
  titulo: 'Empieza gratis. Paga solo si te gusta.',
  descricao:
    'Los tres planes tienen el asistente con IA, la Suite y tu negocio en Boraí. Nadie queda cortado por usar mucho: si pasas la franquicia, el asistente sigue atendiendo.',
  planos: [
    {
      nome: 'Esencial',
      preco: 'R$ 197',
      periodo: '/mes',
      realce: 'Tu negocio en Boraí',
      itens: [
        'Un asistente con IA que atiende por ti en WhatsApp y en tu sitio, a cualquier hora',
        'Agenda y Tareas que se organizan solas, sin papel ni planillas',
        'Cada cliente recordado: gustos, compras y cumpleaños, para atenderlo como a un amigo',
        'Todo a mano, en la app del celular',
        'Tu negocio en Boraí, el conserje personal de quien viaja, con la red de reservas de la región',
        'Atiende y vende en Airbnb: hasta 30 huéspedes al mes',
      ],
      acao: { rotulo: 'Empezar gratis', href: '#criar' },
    },
    {
      nome: 'Profesional',
      preco: 'R$ 397',
      periodo: '/mes',
      destaque: true,
      realce: 'Tu negocio en Boraí',
      itens: [
        'Todo lo del Esencial, con Boraí incluido',
        'Productos con stock: el asistente aparta el producto y ves lo que tienes sin contar estantes',
        'Libro de caja que cierra el día: sabes cuánto entró sin hacer cuentas',
        'El resumen del día llega a tu celular: qué vendiste, quién volvió y qué falta',
        'Atiende y vende en Airbnb: hasta 80 huéspedes al mes',
      ],
      acao: { rotulo: 'Empezar gratis', href: '#criar' },
    },
    {
      nome: 'Master',
      preco: 'R$ 597',
      periodo: '/mes',
      realce: 'Tu negocio en Boraí',
      itens: [
        'Todo lo del Profesional, con Boraí incluido',
        'Atiende y vende en Airbnb: hasta 200 huéspedes al mes',
        'Atención VIP: hablas directo con nuestro equipo',
        'Soporte técnico, pedido en el mismo chat',
      ],
      rodape: 'Integración con otros sistemas: presupuesto aparte.',
      acao: { rotulo: 'Empezar gratis', href: '#criar' },
    },
  ],
  faixa: {
    titulo: '¿Anfitrión de Airbnb? Empieza gratis.',
    texto: 'El asistente cuida de 5 huéspedes al mes después de la reserva. Solo hace falta que tu casa esté en Boraí.',
  },
  nota: 'Todos los planes: 7 días gratis, sin tarjeta. En el plan anual, 2 meses salen gratis. Sin permanencia.',
  pessoa: {
    texto:
      '¿Prefieres hablar con alguien? En la conversación con Dave, solo pide “hablar con una persona” y él llama al equipo de T.I.Sunami.',
    rotulo: 'Hablar con una persona',
    href: ABRE_CONTATO,
  },
})
