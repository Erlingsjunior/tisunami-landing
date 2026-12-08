import { ABRE_CONTATO } from '@/content/atalhos'
import { chamadaDoBoraiConteudoEn } from '@/content/borai'
import { janelaDeContatoConteudoEn } from '@/content/contatoDoBotai'
import { especialistaConteudoEn } from '@/content/especialista'
import { seletorDeIdioma } from '@/content/idiomas'
import { planosDoBotaiEn } from '@/content/planosDoBotai'
import { vitrineDeNegociosConteudoEn } from '@/content/vitrineDeNegocios'
import { botaiTemplateDataSchema } from '@/templates/BotaiTemplate/BotaiTemplate.schema'

/** Page title and description (HTML head). */
export const botaiSeoEn = {
  titulo: 'BotAí — A WhatsApp assistant in minutes · T.I.Sunami',
  descricao:
    'Chat with Dave and, in a few minutes, build a WhatsApp assistant that answers customers, clears up questions, quotes prices and books appointments. 7 days free. A T.I.Sunami product.',
}

const negocios = [
  'Doctor’s office',
  'Pizzeria',
  'Barbershop',
  'Restaurant',
  'Nail salon',
  'Tattoo studio',
  'Clinic',
  'Gym',
  'Pet shop',
  'Shop',
]

/** BotAí page in English. Same contract as the Portuguese one; only the words change. */
export const botaiConteudoEn = botaiTemplateDataSchema.parse({
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '/en' },
    inicio: 'home',
    acao: { rotulo: 'Build my assistant', href: '#criar' },
    entrar: { rotulo: 'Log in', href: '/login' },
    idiomas: {
      rotulo: 'Site language',
      opcoes: seletorDeIdioma('en', 'botai'),
    },
  },
  abas: {
    rotulo: 'What would you like to try',
    abas: [
      { id: 'dave', titulo: 'Build your assistant', apoio: 'With Dave' },
      {
        id: 'especialista',
        titulo: 'Microsoft 365 Specialist',
        apoio: 'Free trial',
      },
    ],
  },
  dave: {
    pessoa: { rotulo: 'Talk to a person', href: ABRE_CONTATO },
    vitrine: vitrineDeNegociosConteudoEn,
    borai: chamadaDoBoraiConteudoEn,
    faixa: {
      rotulo: 'Businesses that can already have an assistant',
      itens: negocios,
    },
    hero: {
      selo: 'BotAí · AI that builds AIs',
      titulo: {
        antes: 'Put an assistant to work',
        palavras: [
          { texto: 'at your pizzeria' },
          { texto: 'at your guesthouse' },
          { texto: 'at your salon' },
          { texto: 'at your hotel' },
          { texto: 'at your barbershop' },
          { texto: 'at your surf school' },
          { texto: 'at your restaurant' },
          { texto: 'at your yoga studio' },
          { texto: 'at your studio' },
          { texto: 'at your spa' },
          { texto: 'at your clinic' },
          { texto: 'at your pilates studio' },
          { texto: 'at your practice' },
          { texto: 'at your pet shop' },
          { texto: 'at your bakery' },
          { texto: 'at your language school' },
          { texto: 'at your gym' },
          { texto: 'on your boat tours' },
          { texto: 'in your shop' },
          { texto: 'at your beauty clinic' },
        ],
      },
      apoio:
        'Chat with Dave for a few minutes and your business gets a tailor-made WhatsApp assistant: it answers 24 hours a day, clears up questions, quotes prices and books appointments, in your brand’s voice and without making anything up.',
      acoes: [
        { rotulo: 'Build my assistant for free', href: '#criar' },
        { rotulo: 'How it works', href: '#como-funciona', variante: 'vidro' },
      ],
      garantias: [
        '7 days free, no card needed',
        'Ready in minutes',
        'Never makes up a price or a time',
      ],
      tela: {
        descricao:
          'Sample chat: a customer asks the barbershop’s WhatsApp for a slot and the assistant shows the free times and books one.',
        canais: [
          { nome: 'WhatsApp', ativo: true },
          { nome: 'Calendar' },
          { nome: 'Customers' },
          { nome: 'Items' },
        ],
        titulo: 'Zé’s Barbershop',
        status: 'assistant · replies instantly',
        campo: 'Message',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · customer',
            texto: 'Hi! Any slots tomorrow morning for a haircut?',
          },
          {
            de: 'especialista',
            autor: 'Assistant',
            texto: 'Yes! Tomorrow morning these are free:',
            passos: ['9am with Léo', '10:30am with Bia', '11am with Léo'],
          },
          {
            de: 'pessoa',
            autor: 'Carla · customer',
            texto: '10:30 with Bia, please.',
          },
          {
            de: 'especialista',
            autor: 'Assistant',
            texto:
              'Booked! Haircut with Bia, tomorrow at 10:30am. See you then!',
          },
        ],
      },
      // One chat per business in the title (same order); null = the screen above.
      telas: [
        {
          descricao:
            'Sample chat: a customer orders a half-and-half pizza on the pizzeria’s WhatsApp and the assistant takes the delivery order.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Orders' },
            { nome: 'Menu' },
            { nome: 'Customers' },
          ],
          titulo: 'Bella Massa Pizzeria',
          falas: [
            {
              de: 'pessoa',
              autor: 'Rafael · customer',
              texto: 'Good evening! Can I get half pepperoni, half margherita?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Of course! Half-and-half comes like this:',
              passos: ['Medium · R$ 48', 'Large · R$ 62', 'Family · R$ 74'],
            },
            {
              de: 'pessoa',
              autor: 'Rafael · customer',
              texto: 'Large, delivered to the town centre.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Got it! Your order is already in the oven. It’ll be there in about 40 minutes.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a couple books a sea-view room on the guesthouse’s WhatsApp and asks whether they can bring their little dog.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Bookings' },
            { nome: 'Rooms' },
            { nome: 'Guests' },
          ],
          titulo: 'Maré Mansa Guesthouse',
          falas: [
            {
              de: 'pessoa',
              autor: 'Ana · guest',
              texto:
                'Hi! Do you have a sea-view room over the long weekend? We’re a couple.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! Friday to Monday, with a balcony:',
              passos: [
                'Balcony with hammock',
                'Ground-floor balcony',
                'Suite with bathtub',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Ana · guest',
              texto: 'Balcony with hammock! Can I bring my little dog?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Of course! Booked: balcony with hammock, Friday to Monday, pet included. Check-in from 2pm.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer asks the salon’s WhatsApp for a keratin blow-dry slot and the assistant books her with the stylist.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Customers' },
            { nome: 'Services' },
          ],
          titulo: 'Rê’s Salon',
          falas: [
            {
              de: 'pessoa',
              autor: 'Juliana · customer',
              texto: 'Hi! Do you do keratin blow-dries on Saturday?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! On Saturday these are free:',
              passos: ['9am with Rê', '1pm with Paty', '3:30pm with Rê'],
            },
            {
              de: 'pessoa',
              autor: 'Juliana · customer',
              texto: '1pm with Paty, please.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Booked! Keratin blow-dry with Paty, Saturday at 1pm. I’ll remind you on Friday.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a guest books a double room on the hotel’s WhatsApp, says she’ll arrive late and asks about parking.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Bookings' },
            { nome: 'Rooms' },
            { nome: 'Guests' },
          ],
          titulo: 'Jardim Secreto Hotel',
          falas: [
            {
              de: 'pessoa',
              autor: 'Renata · guest',
              texto:
                'Good afternoon! Any double rooms for Thursday? I’ll get there around 11pm.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Yes! Thursday, 1 night, breakfast included:',
              passos: [
                'Garden double · R$ 420',
                'Double with balcony · R$ 470',
                'Superior double · R$ 510',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Renata · guest',
              texto: 'Garden double. Is there parking?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'There is, and it’s free! Booked: Thursday, arriving at 11pm. Your parking space is already set aside.',
            },
          ],
        },
        null,
        {
          descricao:
            'Sample chat: a student asks the surf school’s WhatsApp for a beginner lesson and the assistant books it, board and wetsuit included.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Students' },
            { nome: 'Boards' },
          ],
          titulo: 'Onda Boa Surf School',
          falas: [
            {
              de: 'pessoa',
              autor: 'Lucas · student',
              texto: 'Any beginner lessons on Saturday morning?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Yes! Board and wetsuit included, and the tide will be good:',
              passos: [
                '7am · beginners group',
                '8:30am · beginners group',
                '10am · private lesson',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Lucas · student',
              texto: '8:30! Do I need to bring anything?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Booked! Saturday at 8:30am. Just bring sunscreen and a towel, we’ll take care of the rest.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer books a table for six on the restaurant’s WhatsApp.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Bookings' },
            { nome: 'Menu' },
            { nome: 'Customers' },
          ],
          titulo: 'Sabor da Casa Restaurant',
          falas: [
            {
              de: 'pessoa',
              autor: 'Marcos · customer',
              texto: 'Can I book a table for 6 on Friday night?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Sure! On Friday we have a table for 6 at:',
              passos: ['7:30pm', '8pm', '9pm'],
            },
            {
              de: 'pessoa',
              autor: 'Marcos · customer',
              texto: '8pm, under Marcos.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Booked! Table for 6, Friday at 8pm. Would you like me to send the menu?',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a student asks the yoga studio’s WhatsApp for a trial class and the assistant books her into the right group.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Students' },
            { nome: 'Plans' },
          ],
          titulo: 'Yoga Raiz Studio',
          falas: [
            {
              de: 'pessoa',
              autor: 'Helena · student',
              texto: 'Hi! Can I try a yoga class first?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Of course, it’s free! This week’s classes:',
              passos: [
                'Tuesday 7am · hatha',
                'Wednesday 7pm · beginners',
                'Saturday 9am · vinyasa',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Helena · student',
              texto: 'Wednesday at 7pm. Do I need to bring a mat?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Booked! Wednesday at 7pm. We have mats to lend, but feel free to bring your own.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: someone books a trial pilates class on the studio’s WhatsApp.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Students' },
            { nome: 'Plans' },
          ],
          titulo: 'Movimento Studio',
          falas: [
            {
              de: 'pessoa',
              autor: 'Paula · customer',
              texto: 'Hi! I’d like to try a pilates class.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Great! The first class is free. This week:',
              passos: ['Tuesday at 7am', 'Wednesday at 6pm', 'Friday at noon'],
            },
            {
              de: 'pessoa',
              autor: 'Paula · customer',
              texto: 'Wednesday at 6pm.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'All set! Wednesday at 6pm. Wear something comfortable.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer buys a couples’ spa day as a gift on the spa’s WhatsApp and gets the gift voucher.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Packages' },
            { nome: 'Gift vouchers' },
          ],
          titulo: 'Águas Claras Spa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Diego · customer',
              texto:
                'Hi! Do you do couples’ massages? It’s a birthday present.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! For couples we have:',
              passos: [
                'Relaxing massage · 60 min',
                'Spa day · 4 hours',
                'Gift voucher card',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Diego · customer',
              texto: 'The spa day, as a gift voucher, for Saturday.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Done! Couples’ spa day gift voucher for Saturday. I’ll send the card here for you to give.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a patient asks about their health insurance and books an appointment on the clinic’s WhatsApp.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Patients' },
            { nome: 'Insurers' },
          ],
          titulo: 'Bem Viver Clinic',
          falas: [
            {
              de: 'pessoa',
              autor: 'Roberto · customer',
              texto: 'Do you take my health insurance for dermatology?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! Next slots with Dr. Lúcia:',
              passos: ['Monday at 2pm', 'Tuesday at 9am', 'Thursday at 4pm'],
            },
            {
              de: 'pessoa',
              autor: 'Roberto · customer',
              texto: 'Tuesday at 9am.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Appointment booked! Tuesday at 9am with Dr. Lúcia. Please bring your insurance card.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a student with back pain asks the studio’s WhatsApp for an evening pilates slot and books a trial class.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Students' },
            { nome: 'Plans' },
          ],
          titulo: 'Equilíbrio Pilates Studio',
          falas: [
            {
              de: 'pessoa',
              autor: 'Sônia · student',
              texto: 'Good afternoon! Any evening pilates? I have back pain.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Yes! Evening classes have 3 students at most:',
              passos: ['Mon & Wed · 6pm', 'Tue & Thu · 7pm', 'Mon & Wed · 8pm'],
            },
            {
              de: 'pessoa',
              autor: 'Sônia · student',
              texto: 'Tuesday and Thursday at 7pm. Can I try a class first?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Of course! Trial class on Tuesday at 7pm. The instructor already knows about your back.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a patient with toothache asks the dental practice’s WhatsApp to be squeezed in.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Patients' },
            { nome: 'Treatments' },
          ],
          titulo: 'Sorriso Dental Practice',
          falas: [
            {
              de: 'pessoa',
              autor: 'Fernanda · customer',
              texto: 'I have toothache. Can you fit me in today?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'I’m sorry to hear that! Today we still have:',
              passos: [
                '4pm with Dr. André',
                '5:30pm with Dr. André',
                '6pm with Dr. Carla',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Fernanda · customer',
              texto: '4pm, please.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'You’re in at 4pm. If it gets worse, call the front desk.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer books a bath and groom with home pick-up on the pet shop’s WhatsApp.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Pets' },
            { nome: 'Products' },
          ],
          titulo: 'Patinhas Pet Shop',
          falas: [
            {
              de: 'pessoa',
              autor: 'Fernanda · customer',
              texto: 'Hi! Any bath and groom on Friday? He’s a shih-tzu.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Yes! On Friday these are free:',
              passos: [
                '9am · bath and groom',
                '11am · bath and groom',
                '2pm · bath only',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Fernanda · customer',
              texto: '9am! Do you pick up from home?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'We do! Friday at 9am, bath and groom with pick-up and drop-off. We’ll send a photo when he’s ready.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer orders a birthday cake on the bakery’s WhatsApp.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Orders' },
            { nome: 'Products' },
            { nome: 'Customers' },
          ],
          titulo: 'Pão Quente Bakery',
          falas: [
            {
              de: 'pessoa',
              autor: 'Sônia · customer',
              texto:
                'Do you make birthday cakes for Saturday? About 30 slices.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! For 30 slices we have:',
              passos: [
                'Chocolate and strawberry · R$ 140',
                'Chocolate and coconut · R$ 130',
                'Milk cream and strawberry · R$ 150',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Sônia · customer',
              texto: 'Milk cream and strawberry!',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Order taken! It’ll be ready on Saturday at 10am. Would you like a message on the cake?',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a student looks for evening beginner English on the language school’s WhatsApp and books a placement test.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Students' },
            { nome: 'Classes' },
          ],
          titulo: 'Mundo Fala Language School',
          falas: [
            {
              de: 'pessoa',
              autor: 'Pedro · student',
              texto: 'Hi! Do you have beginner English in the evening?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! New classes start in March:',
              passos: ['Mon & Wed · 7pm', 'Tue & Thu · 7pm', 'Saturday · 9am'],
            },
            {
              de: 'pessoa',
              autor: 'Pedro · student',
              texto: 'Tuesday and Thursday. Can I take a placement test first?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Of course! Placement test booked for Tuesday at 6:30pm, before class. It takes about 20 minutes.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: someone asks about memberships and picks one on the gym’s WhatsApp.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Sign-ups' },
            { nome: 'Plans' },
            { nome: 'Members' },
          ],
          titulo: 'Força Total Gym',
          falas: [
            {
              de: 'pessoa',
              autor: 'Diego · customer',
              texto:
                'How much is the membership? I want to train in the evening.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'All plans include evenings:',
              passos: [
                'Monthly · R$ 119',
                'Quarterly · R$ 99 a month',
                'Yearly · R$ 89 a month',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Diego · customer',
              texto: 'I’ll take the quarterly one.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Great! See you at reception to sign up. You can start training tomorrow.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer books a boat tour for 4 on WhatsApp and asks about a life jacket for a child.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Bookings' },
            { nome: 'Tours' },
            { nome: 'Customers' },
          ],
          titulo: 'Mar Azul Boat Tours',
          falas: [
            {
              de: 'pessoa',
              autor: 'Júlia · customer',
              texto: 'Hi! Any boat tours tomorrow for 4 people?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'Yes! Tomorrow we leave at:',
              passos: [
                '9am · islands and snorkelling',
                '1pm · deserted beaches',
                '5pm · sunset',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Júlia · customer',
              texto: 'The sunset one! Do you have a life jacket for a child?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'We do! Booked: tomorrow at 5pm, 4 people, with a child’s life jacket. We leave from the central pier.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer asks about a dress and asks the shop’s WhatsApp to put it aside.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Orders' },
            { nome: 'Products' },
            { nome: 'Customers' },
          ],
          titulo: 'Moda Viva Shop',
          falas: [
            {
              de: 'pessoa',
              autor: 'Bianca · customer',
              texto: 'Do you have the floral dress from Instagram in size M?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'We do! It’s R$ 159 and, in M, we have:',
              passos: ['Blue', 'Rosé', 'Green'],
            },
            {
              de: 'pessoa',
              autor: 'Bianca · customer',
              texto: 'I’d like the rosé. Can I pick it up tomorrow?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Set aside under your name! You can pick it up tomorrow from 9am.',
            },
          ],
        },
        {
          descricao:
            'Sample chat: a customer asks the beauty clinic’s WhatsApp about the price of a facial and books a slot.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Calendar' },
            { nome: 'Customers' },
            { nome: 'Treatments' },
          ],
          titulo: 'Pele Leve Beauty Clinic',
          falas: [
            {
              de: 'pessoa',
              autor: 'Camila · customer',
              texto: 'Hi! How much is a facial? Any slots this week?',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto: 'It’s R$ 180. This week these are free:',
              passos: ['Wednesday · 10am', 'Thursday · 3pm', 'Saturday · 9am'],
            },
            {
              de: 'pessoa',
              autor: 'Camila · customer',
              texto: 'Thursday at 3pm, please.',
            },
            {
              de: 'especialista',
              autor: 'Assistant',
              texto:
                'Booked! Facial on Thursday at 3pm. If you can, come without make-up.',
            },
          ],
        },
      ],
    },
    passos: {
      id: 'como-funciona',
      selo: 'How it works',
      titulo: 'From a chat to an assistant on air',
      formato: 'passos',
      itens: [
        {
          titulo: 'Tell us about your business',
          descricao:
            'Your company name, what gets in the way of serving customers today and the WhatsApp number the assistant will answer on.',
          detalhe:
            'It all happens here in the site’s chat, in a few minutes and with no long forms. You tell it your way; Dave puts it in order.',
        },
        {
          titulo: 'Dave interviews you',
          descricao:
            'A relaxed chat: services, prices, opening hours, team, rules and frequent questions. Lots of products? Send the spreadsheet.',
          detalhe:
            'He asks one thing at a time, and only what matters for your line of business: a barbershop talks about times and barbers; a pizzeria, about the menu, sizes and delivery.',
        },
        {
          titulo: 'Try it before anyone else',
          descricao:
            'The assistant passes our quality test and then yours: chat with it as if you were a customer.',
          detalhe:
            'Before it reaches you, it goes through our quality test. Then it’s your turn: ask a price, request a slot, try to trip it up. Something out of place? Tell Dave before switching it on.',
        },
        {
          titulo: 'Approve it, switch it on',
          descricao:
            '7 days free, no card needed. Like it? Carry on paying by PIX. Don’t like it? Just don’t pay.',
          detalhe:
            'The assistant starts answering on the WhatsApp number you gave. After the 7 free days, you pay by PIX here on the site. To cancel, just skip the next PIX payment, with no fee.',
        },
      ],
    },
    criador: {
      id: 'criar',
      selo: 'Live',
      titulo: 'Build yours now',
      descricao:
        'This isn’t a recorded demo: the real Dave is going to chat with you.',
      campos: {
        empresa: {
          rotulo: 'Company name',
          dica: 'Zé’s Barbershop',
          ok: 'Great name!',
          confira: 'Write your business name the way your customers know it.',
        },
        whatsapp: {
          rotulo: 'WhatsApp number for customers',
          dica: '(11) 98888-7777',
          ok: 'WhatsApp looks right',
          confira:
            'Check the area code and the number, for example (11) 98888-7777.',
        },
        dificuldades: {
          rotulo: 'What gets in the way of serving customers today?',
          dica: 'E.g.: I take too long to reply and lose customers; everyone asks about prices and times...',
          ok: 'That helps Dave get it right first time.',
        },
      },
      confianca: {
        frases: [
          'Free to try, no card needed',
          'Your assistant is ready in minutes',
          'You approve everything before it goes live',
          'Your data stays yours (Brazil’s LGPD)',
        ],
        passosTitulo: 'After you click',
        passos: [
          'You chat with Dave',
          'Try out the assistant right here',
          'Approve it, and it starts answering',
        ],
      },
      previa: {
        rotulo: 'Assistant',
        semNome: 'your company',
        saudacao: 'Hello! I’m the {empresa} assistant. How can I help?',
      },
      acaoIniciar: 'Start with Dave',
      conversa: {
        titulo: 'Dave · BotAí',
        dica: 'Answer your way...',
        enviar: 'Send',
        pensando: 'Dave is thinking...',
        progresso: 'Sign-up',
      },
      planilha: {
        titulo: 'Lots of items?',
        descricao:
          'Download the template for your line of business, fill it in on Excel or Google Sheets, save it as CSV and send it. Dave checks it line by line and tells you what to fix.',
        baixar: 'Download template',
        enviar: 'Send spreadsheet',
      },
      testDrive: {
        titulo: 'Test drive',
        descricao:
          'This is your assistant. Chat as if you were one of your customers: ask about prices, try to book.',
        dica: 'E.g.: how much is it? any slots on Saturday?',
        aprovar: 'Approve',
      },
      ativo: {
        titulo: 'Assistant approved',
        pagar: 'Pay with PIX',
        avisoTeste:
          'Test mode: the payment is simulated and nothing is charged.',
      },
      foraDoAr: {
        titulo: 'The live demo is switched off right now',
        descricao:
          'The BotAí engine is under maintenance at the moment. Leave your contact details and we’ll get in touch to build your assistant.',
        acao: { rotulo: 'Talk to T.I.Sunami', href: ABRE_CONTATO },
      },
      recomecar: 'Start over',
    },
    recursos: {
      id: 'o-que-faz',
      selo: 'What the assistant does',
      titulo: 'Customer service that never makes things up',
      rotuloExemplo: 'In practice',
      formato: 'grade',
      itens: [
        {
          titulo: 'Answers and books',
          descricao:
            'Replies straight away, asks one thing at a time and books the slot without clashing with the calendar.',
          detalhe:
            'It talks like someone at the front desk: it asks for the service, the day and the professional, one at a time, and only offers slots that are genuinely free.',
          exemplo:
            '“Any slots on Saturday morning?” It shows the free times and confirms the one chosen.',
        },
        {
          titulo: 'Only tells the truth',
          descricao:
            'Prices, services, times and discounts come from your records. Every reply is checked before it reaches the customer.',
          detalhe:
            'Everything it says comes from what you entered, and every reply is checked before it goes to the customer. If the information doesn’t exist, it says so instead of making it up.',
          exemplo:
            'Someone asked for a service you don’t offer? It explains it isn’t on the list and shows what is.',
        },
        {
          titulo: 'Sells your catalogue',
          descricao:
            'Products, a menu with sizes, treatments: everything from your spreadsheet, at the right price.',
          detalhe:
            'Send the spreadsheet of products, menu or treatments. Sizes, flavours and prices go in as they are, and the customer always gets the right amount.',
          exemplo:
            '“How much is a large pepperoni pizza?” The price comes from your spreadsheet, in the right size.',
        },
        {
          titulo: 'Calls you when needed',
          descricao:
            'A customer asked to talk to a person? You get a ready-made summary on WhatsApp and take over the chat.',
          detalhe:
            'If the customer asks for a person or the topic goes beyond your records, you get a summary of the chat and the customer’s details on WhatsApp. The assistant stays quiet while you reply.',
        },
        {
          titulo: 'Focused on your business',
          descricao:
            'It’s not a free AI for everyone: off-topic requests are politely turned down.',
          detalhe:
            'It’s there for your business. Requests for essays, homework or off-topic chat are politely turned down, and the conversation goes back to what the customer needs.',
        },
        {
          titulo: 'In your brand’s voice',
          descricao:
            'Formal, relaxed, with or without emoji: the assistant talks the way you choose.',
          detalhe:
            'In the interview, Dave asks how you talk to your customers. Formal or relaxed, with or without emoji: the assistant keeps that tone in every reply.',
        },
      ],
    },
    suite: {
      id: 'suite',
      selo: 'Full Suite included',
      titulo: 'Your whole business in one place',
      descricao:
        'Build your assistant with Dave and you also get the T.I.Sunami Suite: the everyday apps of your business, with a login for you and for everyone on your team. The assistant reads everything from there before it replies, so it never offers a slot that’s taken or an item that’s sold out.',
      rotuloExemplo: 'In practice',
      formato: 'grade',
      itens: [
        {
          titulo: 'Calendar',
          descricao:
            'A real calendar, with a card for every booked customer and a schedule for each professional.',
          detalhe:
            'Whatever the assistant books on WhatsApp shows up here instantly, under the right professional. You can also book, move and cancel on screen, and the assistant only offers what is still free.',
          exemplo:
            'A customer booked a blow-dry at 3pm on WhatsApp: her card shows up in Rê’s calendar, with name and phone number.',
        },
        {
          titulo: 'Today’s tasks',
          descricao:
            'Today’s appointments turn into tasks automatically, alongside the ones you jot down yourself.',
          detalhe:
            'When you open the day, the list already has every booked appointment as a task. You add your own (call the supplier, check the delivery) and tick off what’s done.',
          exemplo:
            '“10am Marcos haircut”, “2pm delivery in the centre” and “pay the gas bill” on the same list, in order.',
        },
        {
          titulo: 'Customers',
          descricao:
            'A customer list that builds itself: whoever reaches you on WhatsApp goes on the list and you get a heads-up.',
          detalhe:
            'Bring the customer list you already have. When someone arrives with a phone number or e-mail that isn’t there yet, the assistant creates the record and lets you know, without duplicating anyone.',
          exemplo:
            'A new customer ordered a pizza: their name, phone number and delivery address are saved for the next order.',
        },
        {
          titulo: 'Catalogue and stock',
          descricao:
            'Services and products with price, description and quantity. The assistant always sells in line with it.',
          detalhe:
            'Add, change or remove an item and the assistant starts talking about it at once. If something is out of stock, it doesn’t offer it; it shows what’s available.',
          exemplo:
            'The floral dress in M sold out? The assistant says so and offers the sizes still in stock.',
        },
        {
          titulo: 'Daily cash book',
          descricao:
            'How much came in from appointments and sales, day by day, with a heads-up when an item needs restocking.',
          detalhe:
            'The cash book adds up what was served and sold that day. When an item is running low, you get a restock alert before you lose a sale.',
          exemplo:
            'At the end of the day: 18 appointments, 7 products sold and a reminder to restock the shampoo.',
        },
        {
          titulo: 'Team',
          descricao:
            'Everyone with their own login, their own calendar and only what they need to see.',
          detalhe:
            'Add the people who work with you. Each one logs in with their own account, sees their own calendar and tasks, and gets notified when a customer books with them.',
          exemplo:
            'A customer booked with Carlos: the alert goes to him, not to the whole team.',
        },
      ],
    },
    planos: planosDoBotaiEn,
    perguntas: {
      id: 'perguntas',
      selo: 'Questions',
      titulo: 'Frequently asked questions',
      itens: [
        {
          pergunta: 'Do I need a credit card to try it?',
          resposta:
            'No. You get 7 days free. After that, if you want to carry on, you pay by PIX here on the site.',
        },
        {
          pergunta: 'Can the assistant make up a price or a service?',
          resposta:
            'No. It only says what is in your records, and every reply is checked before it goes out. If it doesn’t know, it says it doesn’t have that information.',
        },
        {
          pergunta: 'What if a customer wants to talk to a person?',
          resposta:
            'The assistant lets you know straight away, with a summary of the chat and the customer’s details, and stays quiet so you can take over.',
        },
        {
          pergunta: 'Does it work for my line of business?',
          resposta:
            'Barbershops, salons, clinics, doctors’ offices, pizzerias, shops and much more. Dave adapts his questions to your kind of business.',
        },
        {
          pergunta: 'My company is large. Is it right for me?',
          resposta:
            'Yes. In “Build your package” you switch on the pieces you need, including VIP service and technical support. Hotels with more than 30 rooms have the Hotel package, on request, with integration with the hotel system. Nobody gets cut off for using it a lot: go past your allowance and the assistant keeps answering. Integration with other systems is quoted separately.',
        },
        {
          pergunta: 'What is the difference between BotAí and Boraí packages?',
          resposta:
            'BotAí serves any business and charges no commission. Boraí is for those who host travellers (accommodation, bars and restaurants, tours and shops): the monthly fee is lower and you pay a commission only when the customer arrives through the QR Code. The discount lasts for as long as you are active on Boraí. Airbnb hosts start free, with 5 guests a month.',
        },
        {
          pergunta: 'How do I cancel?',
          resposta: 'Just don’t pay the next PIX. No fees and no lock-in.',
        },
      ],
    },
    chamada: {
      id: 'comecar',
      selo: 'Start today',
      titulo: {
        antes: 'Start today: in a few minutes it’s already',
        palavras: ['answering', 'booking', 'replying', 'confirming'],
        depois: 'on your WhatsApp',
      },
      apoio:
        'Chat with Dave for a few minutes, try out the assistant and approve it. It starts answering on your WhatsApp, 24 hours a day.',
      acao: {
        rotulo: 'Build my assistant for free',
        href: '#criar',
      },
      chips: negocios,
      fotos: [
        { src: '/vitrine/barbearia.jpg', alt: 'Barbershop' },
        { src: '/vitrine/pizzaria.jpg', alt: 'Pizzeria' },
        { src: '/vitrine/consultorio.jpg', alt: 'Doctor’s office' },
        { src: '/vitrine/unhas.jpg', alt: 'Nail salon' },
        { src: '/vitrine/tatuador.jpg', alt: 'Tattoo studio' },
        { src: '/vitrine/mesa.jpg', alt: 'Restaurant' },
      ],
      provas: [
        '7 days free, no card needed',
        'You approve it before it goes live',
        'No fees and no lock-in',
      ],
    },
  },
  especialista: especialistaConteudoEn,
  contato: janelaDeContatoConteudoEn,
})
