import { chamadaDoBoraiDataSchema } from '@/components/ChamadaDoBorai/ChamadaDoBorai.schema'

/** Endereço do Boraí (app de viagens da família da Tagged). Troque só aqui. */
export const BORAI_URL = 'https://appborai.com'

// O Boraí está em lançamento: nunca prometer data nem dizer que já está pronto.
// O leque mostra 5 telas reais do concierge do Boraí (modo demonstração), uma
// reserva em cada negócio: surfe, pousada, restaurante, barbearia e ioga. Os
// nomes dos lugares são inventados e não há foto de pessoas.

export const chamadaDoBoraiConteudo = chamadaDoBoraiDataSchema.parse({
  id: 'borai',
  selo: 'Boraí · rede de viagens',
  titulo: 'Seu negócio também aparece no Boraí',
  descricao:
    'O Boraí é a rede social de viagens da família da Tagged, só para celular e com concierge. Quem viaja descobre pousadas, hotéis, aulas de surfe, passeios de barco e restaurantes. Quem tem o BotAí aparece lá, e o concierge conversa direto com o seu assistente.',
  passos: [
    {
      titulo: 'O viajante acha você',
      texto:
        'Ele procura um lugar no Boraí e o seu negócio aparece, com fotos e notas.',
    },
    {
      titulo: 'O concierge pergunta',
      texto:
        'O concierge do Boraí fala com o seu assistente, que responde com os seus preços e horários.',
    },
    {
      titulo: 'A reserva cai na Suíte',
      texto:
        'Fechou? A reserva entra na sua Agenda, e a equipe recebe o aviso na hora.',
    },
  ],
  botao: { rotulo: 'Conhecer o Boraí', href: BORAI_URL },
  nota: 'Em lançamento, com o mesmo login da Tagged',
  leque: { rotulo: 'Reservas no Boraí', ver: 'Ver a reserva:' },
  telas: [
    {
      id: 'surfe',
      negocio: 'aula de surfe',
      imagem: '/borai/pt-1-surfe.webp',
      descricao:
        'Tela do concierge do Boraí: o viajante pede aula de surfe para iniciante no sábado às 8h, com prancha, para dois. O concierge acha o Surf Clube Cambuci Dourado, em Cananéia, e a reserva fica feita.',
      suite: {
        ferramenta: 'Agenda · pelo Boraí',
        texto: 'Sábado 8h · aula de surfe para 2',
      },
    },
    {
      id: 'pousada',
      negocio: 'pousada',
      imagem: '/borai/pt-2-pousada.webp',
      descricao:
        'Tela do concierge do Boraí: um casal com cachorrinho pede pousada na praia com varanda e rede. O concierge acha a Pousada Tiê-Sangue, em Caraguatatuba, e a reserva fica feita.',
      suite: {
        ferramenta: 'Reservas · pelo Boraí',
        texto: 'Hoje 16h · varanda com rede, casal e pet',
      },
    },
    {
      id: 'restaurante',
      negocio: 'restaurante',
      imagem: '/borai/pt-3-restaurante.webp',
      descricao:
        'Tela do concierge do Boraí: mesa para 2 hoje às 20h num restaurante caiçara de frente para o mar. O concierge acha o Rancho Quaresmeira Lilás, em Iguape, e a reserva fica feita.',
      suite: {
        ferramenta: 'Reservas · pelo Boraí',
        texto: 'Hoje 20h · mesa para 2 de frente para o mar',
      },
    },
    {
      id: 'barbearia',
      negocio: 'barbearia',
      imagem: '/borai/pt-4-barbearia.webp',
      descricao:
        'Tela do concierge do Boraí: corte de cabelo e barba amanhã às 10h. O concierge acha a Barbearia Sapucaia, em Serra Negra, e a reserva fica feita.',
      suite: {
        ferramenta: 'Agenda · pelo Boraí',
        texto: 'Amanhã 10h · corte e barba',
      },
    },
    {
      id: 'ioga',
      negocio: 'aula de ioga',
      imagem: '/borai/pt-5-ioga.webp',
      descricao:
        'Tela do concierge do Boraí: aula de ioga na praia amanhã às 7h, para dois. O concierge acha a Ioga Peroba Rosa, em Bertioga, e a reserva fica feita.',
      suite: {
        ferramenta: 'Agenda · pelo Boraí',
        texto: 'Amanhã 7h · ioga na praia para 2',
      },
    },
  ],
})

/** English version (ready for /en/botai). */
export const chamadaDoBoraiConteudoEn = chamadaDoBoraiDataSchema.parse({
  id: 'borai',
  selo: 'Boraí · travel network',
  titulo: 'Your business shows up on Boraí too',
  descricao:
    'Boraí is the travel social network from the Tagged family, mobile only and with a concierge. Travellers discover inns, hotels, surf lessons, boat tours and restaurants. Businesses with BotAí show up there, and the concierge talks straight to your assistant.',
  passos: [
    {
      titulo: 'The traveller finds you',
      texto:
        'They look for a place on Boraí and your business shows up, with photos and ratings.',
    },
    {
      titulo: 'The concierge asks',
      texto:
        'Boraí’s concierge talks to your assistant, which answers with your prices and hours.',
    },
    {
      titulo: 'The booking lands in the Suite',
      texto:
        'Done? The booking goes into your Calendar and your team is notified right away.',
    },
  ],
  botao: { rotulo: 'Discover Boraí', href: BORAI_URL },
  nota: 'Launching now, with the same Tagged login',
  leque: { rotulo: 'Bookings on Boraí', ver: 'See the booking:' },
  telas: [
    {
      id: 'surfe',
      negocio: 'surf lesson',
      imagem: '/borai/en-1-surfe.webp',
      descricao:
        'Boraí concierge screen: the traveller asks for a beginner surf lesson on Saturday at 8am, board included, for two. The concierge finds Surf Clube Cambuci Dourado in Cananéia and the booking is done.',
      suite: {
        ferramenta: 'Calendar · via Boraí',
        texto: 'Saturday 8am · surf lesson for 2',
      },
    },
    {
      id: 'pousada',
      negocio: 'inn',
      imagem: '/borai/en-2-pousada.webp',
      descricao:
        'Boraí concierge screen: a couple with a little dog asks for a beach inn with a veranda and hammock. The concierge finds Pousada Tiê-Sangue in Caraguatatuba and the booking is done.',
      suite: {
        ferramenta: 'Bookings · via Boraí',
        texto: 'Today 4pm · hammock veranda, couple and dog',
      },
    },
    {
      id: 'restaurante',
      negocio: 'restaurant',
      imagem: '/borai/en-3-restaurante.webp',
      descricao:
        'Boraí concierge screen: a table for 2 tonight at 8pm at a seafood restaurant facing the sea. The concierge finds Rancho Quaresmeira Lilás in Iguape and the booking is done.',
      suite: {
        ferramenta: 'Bookings · via Boraí',
        texto: 'Tonight 8pm · table for 2 facing the sea',
      },
    },
    {
      id: 'barbearia',
      negocio: 'barbershop',
      imagem: '/borai/en-4-barbearia.webp',
      descricao:
        'Boraí concierge screen: a haircut and beard trim tomorrow at 10am. The concierge finds Barbearia Sapucaia in Serra Negra and the booking is done.',
      suite: {
        ferramenta: 'Calendar · via Boraí',
        texto: 'Tomorrow 10am · haircut and beard',
      },
    },
    {
      id: 'ioga',
      negocio: 'yoga class',
      imagem: '/borai/en-5-ioga.webp',
      descricao:
        'Boraí concierge screen: a beach yoga class tomorrow at 7am for two. The concierge finds Ioga Peroba Rosa in Bertioga and the booking is done.',
      suite: {
        ferramenta: 'Calendar · via Boraí',
        texto: 'Tomorrow 7am · beach yoga for 2',
      },
    },
  ],
})

/** Versión en español (lista para /es/botai). */
export const chamadaDoBoraiConteudoEs = chamadaDoBoraiDataSchema.parse({
  id: 'borai',
  selo: 'Boraí · red de viajes',
  titulo: 'Tu negocio también aparece en Boraí',
  descricao:
    'Boraí es la red social de viajes de la familia de Tagged, solo para celular y con conserje. Quien viaja descubre posadas, hoteles, clases de surf, paseos en barco y restaurantes. Quien tiene BotAí aparece allí, y el conserje habla directo con tu asistente.',
  passos: [
    {
      titulo: 'El viajero te encuentra',
      texto: 'Busca un lugar en Boraí y tu negocio aparece, con fotos y notas.',
    },
    {
      titulo: 'El conserje pregunta',
      texto:
        'El conserje de Boraí habla con tu asistente, que responde con tus precios y horarios.',
    },
    {
      titulo: 'La reserva llega a la Suite',
      texto:
        '¿Listo? La reserva entra en tu Agenda y el equipo recibe el aviso al instante.',
    },
  ],
  botao: { rotulo: 'Conocer Boraí', href: BORAI_URL },
  nota: 'En lanzamiento, con el mismo acceso de Tagged',
  leque: { rotulo: 'Reservas en Boraí', ver: 'Ver la reserva:' },
  telas: [
    {
      id: 'surfe',
      negocio: 'clase de surf',
      imagem: '/borai/es-1-surfe.webp',
      descricao:
        'Pantalla del conserje de Boraí: el viajero pide una clase de surf para principiantes el sábado a las 8, con tabla, para dos. El conserje encuentra el Surf Clube Cambuci Dourado, en Cananéia, y la reserva queda hecha.',
      suite: {
        ferramenta: 'Agenda · por Boraí',
        texto: 'Sábado 8 h · clase de surf para 2',
      },
    },
    {
      id: 'pousada',
      negocio: 'posada',
      imagem: '/borai/es-2-pousada.webp',
      descricao:
        'Pantalla del conserje de Boraí: una pareja con su perrito pide una posada en la playa con terraza y hamaca. El conserje encuentra la Pousada Tiê-Sangue, en Caraguatatuba, y la reserva queda hecha.',
      suite: {
        ferramenta: 'Reservas · por Boraí',
        texto: 'Hoy 16 h · terraza con hamaca, pareja y perrito',
      },
    },
    {
      id: 'restaurante',
      negocio: 'restaurante',
      imagem: '/borai/es-3-restaurante.webp',
      descricao:
        'Pantalla del conserje de Boraí: mesa para 2 esta noche a las 20 h en un restaurante caiçara frente al mar. El conserje encuentra el Rancho Quaresmeira Lilás, en Iguape, y la reserva queda hecha.',
      suite: {
        ferramenta: 'Reservas · por Boraí',
        texto: 'Hoy 20 h · mesa para 2 frente al mar',
      },
    },
    {
      id: 'barbearia',
      negocio: 'barbería',
      imagem: '/borai/es-4-barbearia.webp',
      descricao:
        'Pantalla del conserje de Boraí: corte de pelo y barba mañana a las 10. El conserje encuentra la Barbearia Sapucaia, en Serra Negra, y la reserva queda hecha.',
      suite: {
        ferramenta: 'Agenda · por Boraí',
        texto: 'Mañana 10 h · corte y barba',
      },
    },
    {
      id: 'ioga',
      negocio: 'clase de yoga',
      imagem: '/borai/es-5-ioga.webp',
      descricao:
        'Pantalla del conserje de Boraí: clase de yoga en la playa mañana a las 7, para dos. El conserje encuentra Ioga Peroba Rosa, en Bertioga, y la reserva queda hecha.',
      suite: {
        ferramenta: 'Agenda · por Boraí',
        texto: 'Mañana 7 h · yoga en la playa para 2',
      },
    },
  ],
})
