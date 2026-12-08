import { ABRE_CONTATO } from '@/content/atalhos'
import { chamadaDoBoraiConteudo } from '@/content/borai'
import { janelaDeContatoConteudo } from '@/content/contatoDoBotai'
import { especialistaConteudo } from '@/content/especialista'
import { seletorDeIdioma } from '@/content/idiomas'
import { planosDoBotai } from '@/content/planosDoBotai'
import { vitrineDeNegociosConteudo } from '@/content/vitrineDeNegocios'
import { botaiTemplateDataSchema } from '@/templates/BotaiTemplate/BotaiTemplate.schema'

/** Título e descrição da página (cabeça do HTML). */
export const botaiSeo = {
  titulo: 'BotAí — Assistente virtual de WhatsApp em minutos · T.I.Sunami',
  descricao:
    'Converse com o Dave e crie, em poucos minutos, um assistente de WhatsApp que atende, tira dúvidas, informa preços e agenda. 7 dias grátis. Um produto T.I.Sunami.',
}

/**
 * Conteúdo da página do BotAí. "BotAí" é o nome de trabalho do produto:
 * trocar o nome é trocar os textos deste arquivo. Versões em inglês e
 * espanhol: botai.en.ts e botai.es.ts.
 */
export const botaiConteudo = botaiTemplateDataSchema.parse({
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '/' },
    acao: { rotulo: 'Criar meu assistente', href: '#criar' },
    entrar: { rotulo: 'Entrar', href: '/login' },
    idiomas: {
      rotulo: 'Idioma do site',
      opcoes: seletorDeIdioma('pt', 'botai'),
    },
  },
  abas: {
    rotulo: 'O que você quer experimentar',
    abas: [
      { id: 'dave', titulo: 'Crie o seu assistente', apoio: 'Com o Dave' },
      {
        id: 'especialista',
        titulo: 'Especialista Microsoft 365',
        apoio: 'Teste grátis',
      },
    ],
  },
  dave: {
    pessoa: { rotulo: 'Falar com uma pessoa', href: ABRE_CONTATO },
    vitrine: vitrineDeNegociosConteudo,
    borai: chamadaDoBoraiConteudo,
    faixa: {
      rotulo: 'Negócios que já podem ter um assistente',
      itens: [
        'Consultório',
        'Pizzaria',
        'Barbearia',
        'Restaurante',
        'Salão de unhas',
        'Estúdio de tatuagem',
        'Clínica',
        'Academia',
        'Pet shop',
        'Loja',
      ],
    },
    hero: {
      selo: 'BotAí · IA que cria IAs',
      titulo: {
        antes: 'Bota aí um assistente',
        palavras: [
          { texto: 'na sua pizzaria' },
          { texto: 'na sua pousada' },
          { texto: 'no seu salão' },
          { texto: 'no seu hotel' },
          { texto: 'na sua barbearia' },
          { texto: 'na sua aula de surfe' },
          { texto: 'no seu restaurante' },
          { texto: 'na sua aula de yoga' },
          { texto: 'no seu estúdio' },
          { texto: 'no seu spa' },
          { texto: 'na sua clínica' },
          { texto: 'no seu estúdio de pilates' },
          { texto: 'no seu consultório' },
          { texto: 'no seu pet shop' },
          { texto: 'na sua padaria' },
          { texto: 'na sua escola de idiomas' },
          { texto: 'na sua academia' },
          { texto: 'nos seus passeios de barco' },
          { texto: 'na sua loja' },
          { texto: 'na sua clínica de estética' },
        ],
      },
      apoio:
        'Converse com o Dave por alguns minutos e seu negócio ganha um assistente de WhatsApp sob medida: atende 24 horas, tira dúvidas, informa preços e agenda, com a voz da sua marca e sem inventar nada.',
      acoes: [
        { rotulo: 'Criar meu assistente grátis', href: '#criar' },
        { rotulo: 'Como funciona', href: '#como-funciona', variante: 'vidro' },
      ],
      garantias: [
        '7 dias grátis, sem cartão',
        'Pronto em minutos',
        'Não inventa preço nem horário',
      ],
      tela: {
        descricao:
          'Exemplo de conversa: uma cliente pede horário no WhatsApp da barbearia e o assistente mostra os horários livres e marca.',
        canais: [
          { nome: 'WhatsApp', ativo: true },
          { nome: 'Agenda' },
          { nome: 'Clientes' },
          { nome: 'Itens' },
        ],
        titulo: 'Barbearia do Zé',
        status: 'assistente · responde na hora',
        campo: 'Mensagem',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · cliente',
            texto: 'Oi! Tem horário amanhã de manhã para corte?',
          },
          {
            de: 'especialista',
            autor: 'Assistente',
            texto: 'Tenho sim! Amanhã de manhã estão livres:',
            passos: ['9h com o Léo', '10h30 com a Bia', '11h com o Léo'],
          },
          {
            de: 'pessoa',
            autor: 'Carla · cliente',
            texto: '10h30 com a Bia, por favor.',
          },
          {
            de: 'especialista',
            autor: 'Assistente',
            texto: 'Marcado! Corte com a Bia, amanhã às 10h30. Até lá!',
          },
        ],
      },
      // Uma conversa por negócio do título (mesma ordem); null = a tela acima.
      telas: [
        {
          descricao:
            'Exemplo de conversa: um cliente pede pizza meio a meio no WhatsApp da pizzaria e o assistente anota o pedido para entrega.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Pedidos',
            },
            {
              nome: 'Cardápio',
            },
            {
              nome: 'Clientes',
            },
          ],
          titulo: 'Pizzaria Bella Massa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Rafael · cliente',
              texto: 'Boa noite! Tem pizza meia calabresa, meia marguerita?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Tem sim! Meio a meio sai assim:',
              passos: ['Média · R$ 48', 'Grande · R$ 62', 'Família · R$ 74'],
            },
            {
              de: 'pessoa',
              autor: 'Rafael · cliente',
              texto: 'Grande, para entregar no Centro.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Anotado! Seu pedido já foi para o forno. Chega em uns 40 minutos.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: um casal reserva quarto com vista para o mar no WhatsApp da pousada e pergunta se pode levar a cachorrinha.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Quartos' },
            { nome: 'Hóspedes' },
          ],
          titulo: 'Pousada Maré Mansa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Ana · hóspede',
              texto:
                'Oi! Tem quarto com vista pro mar no feriado? Somos um casal.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Tem sim! De sexta a segunda, com varanda:',
              passos: [
                'Varanda com rede',
                'Varanda térrea',
                'Suíte com banheira',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Ana · hóspede',
              texto: 'Varanda com rede! Posso levar minha cachorrinha?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Pode sim! Reservado: varanda com rede, sexta a segunda, com pet. Check-in a partir das 14h.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma cliente pede horário de escova progressiva no WhatsApp do salão e o assistente marca com a profissional.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Agenda',
            },
            {
              nome: 'Clientes',
            },
            {
              nome: 'Serviços',
            },
          ],
          titulo: 'Salão da Rê',
          falas: [
            {
              de: 'pessoa',
              autor: 'Juliana · cliente',
              texto: 'Oi! Vocês fazem escova progressiva no sábado?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Fazemos! Sábado estão livres:',
              passos: ['9h com a Rê', '13h com a Paty', '15h30 com a Rê'],
            },
            {
              de: 'pessoa',
              autor: 'Juliana · cliente',
              texto: '13h com a Paty, por favor.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Marcado! Progressiva com a Paty, sábado às 13h. Te lembro na sexta.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma hóspede reserva quarto de casal no WhatsApp do hotel, avisa que chega tarde e pergunta da garagem.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Quartos' },
            { nome: 'Hóspedes' },
          ],
          titulo: 'Hotel Jardim Secreto',
          falas: [
            {
              de: 'pessoa',
              autor: 'Renata · hóspede',
              texto:
                'Boa tarde! Tem quarto de casal para quinta? Chego lá pelas 23h.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Tem sim! Quinta, 1 noite, com café da manhã:',
              passos: [
                'Casal do jardim · R$ 420',
                'Casal com varanda · R$ 470',
                'Casal superior · R$ 510',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Renata · hóspede',
              texto: 'Casal do jardim. Tem estacionamento?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Tem, e é grátis! Reservado: quinta, chegada às 23h. A sua vaga na garagem já fica separada.',
            },
          ],
        },
        null,
        {
          descricao:
            'Exemplo de conversa: um aluno pede aula de surfe para iniciante no WhatsApp da escola e o assistente marca, com prancha e roupa inclusas.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alunos' },
            { nome: 'Pranchas' },
          ],
          titulo: 'Escola de Surfe Onda Boa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Lucas · aluno',
              texto: 'Tem aula pra iniciante sábado de manhã?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Tem sim! Prancha e roupa de borracha inclusas, e a maré vai estar boa:',
              passos: [
                '7h · turma iniciante',
                '8h30 · turma iniciante',
                '10h · aula particular',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Lucas · aluno',
              texto: '8h30! Preciso levar alguma coisa?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Marcado! Sábado às 8h30. Traga só protetor solar e toalha, o resto é com a gente.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: um cliente reserva mesa para seis pessoas no WhatsApp do restaurante.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Reservas',
            },
            {
              nome: 'Cardápio',
            },
            {
              nome: 'Clientes',
            },
          ],
          titulo: 'Restaurante Sabor da Casa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Marcos · cliente',
              texto: 'Dá para reservar mesa para 6 pessoas na sexta à noite?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Dá sim! Sexta temos mesa para 6 às:',
              passos: ['19h30', '20h', '21h'],
            },
            {
              de: 'pessoa',
              autor: 'Marcos · cliente',
              texto: '20h, no nome do Marcos.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Reservado! Mesa para 6, sexta às 20h. Quer que eu mande o cardápio?',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma aluna pede aula experimental no WhatsApp do espaço de yoga e o assistente marca na turma certa.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alunos' },
            { nome: 'Planos' },
          ],
          titulo: 'Espaço Yoga Raiz',
          falas: [
            {
              de: 'pessoa',
              autor: 'Helena · aluna',
              texto: 'Oi! Posso fazer uma aula experimental de yoga?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Pode sim, é grátis! As turmas desta semana:',
              passos: [
                'Terça 7h · hatha',
                'Quarta 19h · iniciantes',
                'Sábado 9h · vinyasa',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Helena · aluna',
              texto: 'Quarta às 19h. Preciso levar tapetinho?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Marcado! Quarta às 19h. Temos tapetinho para emprestar, mas se tiver o seu, pode trazer.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma pessoa marca uma aula experimental de pilates no WhatsApp do estúdio.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Agenda',
            },
            {
              nome: 'Alunos',
            },
            {
              nome: 'Planos',
            },
          ],
          titulo: 'Estúdio Movimento',
          falas: [
            {
              de: 'pessoa',
              autor: 'Paula · cliente',
              texto: 'Oi! Queria fazer uma aula experimental de pilates.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Que bom! A primeira aula é grátis. Nesta semana:',
              passos: ['Terça às 7h', 'Quarta às 18h', 'Sexta às 12h'],
            },
            {
              de: 'pessoa',
              autor: 'Paula · cliente',
              texto: 'Quarta às 18h.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Prontinho! Quarta às 18h. Venha com roupa confortável.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: um cliente compra um dia de spa para casal como presente no WhatsApp do spa e recebe o vale-presente.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Pacotes' },
            { nome: 'Vale-presente' },
          ],
          titulo: 'Spa Águas Claras',
          falas: [
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto:
                'Oi! Vocês fazem massagem para casal? É presente de aniversário.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Fazemos! Para casal temos:',
              passos: [
                'Massagem relaxante · 60 min',
                'Dia de spa · 4 horas',
                'Vale-presente em cartão',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto: 'Dia de spa, em vale-presente, para sábado.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Feito! Vale-presente do dia de spa para casal, sábado. Mando o cartão aqui para você entregar.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: um paciente pergunta pelo convênio e marca consulta no WhatsApp da clínica.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Agenda',
            },
            {
              nome: 'Pacientes',
            },
            {
              nome: 'Convênios',
            },
          ],
          titulo: 'Clínica Bem Viver',
          falas: [
            {
              de: 'pessoa',
              autor: 'Roberto · cliente',
              texto: 'Vocês atendem pelo meu convênio na dermatologia?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Atendemos! Próximos horários com a Dra. Lúcia:',
              passos: ['Segunda às 14h', 'Terça às 9h', 'Quinta às 16h'],
            },
            {
              de: 'pessoa',
              autor: 'Roberto · cliente',
              texto: 'Terça às 9h.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Consulta marcada! Terça às 9h com a Dra. Lúcia. Traga a carteirinha.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma aluna com dor nas costas pede horário de pilates à noite no WhatsApp do estúdio e marca uma aula experimental.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alunos' },
            { nome: 'Planos' },
          ],
          titulo: 'Estúdio Pilates Equilíbrio',
          falas: [
            {
              de: 'pessoa',
              autor: 'Sônia · aluna',
              texto: 'Boa tarde! Tem pilates à noite? Tenho dor nas costas.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Temos! As turmas da noite têm no máximo 3 alunos:',
              passos: ['Seg e qua · 18h', 'Ter e qui · 19h', 'Seg e qua · 20h'],
            },
            {
              de: 'pessoa',
              autor: 'Sônia · aluna',
              texto: 'Terça e quinta às 19h. Posso fazer uma aula antes?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Pode! Aula experimental terça às 19h. A professora já fica sabendo das suas costas.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma paciente com dor de dente pede um encaixe no WhatsApp do consultório.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Agenda',
            },
            {
              nome: 'Pacientes',
            },
            {
              nome: 'Tratamentos',
            },
          ],
          titulo: 'Consultório Sorriso',
          falas: [
            {
              de: 'pessoa',
              autor: 'Fernanda · cliente',
              texto: 'Estou com dor de dente. Tem encaixe hoje?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Sinto muito! Hoje ainda temos:',
              passos: [
                '16h com o Dr. André',
                '17h30 com o Dr. André',
                '18h com a Dra. Carla',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Fernanda · cliente',
              texto: '16h, por favor.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Encaixe confirmado às 16h. Se piorar, ligue para a recepção.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma cliente marca banho e tosa com busca em casa no WhatsApp do pet shop.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Pets' },
            { nome: 'Produtos' },
          ],
          titulo: 'Pet Shop Patinhas',
          falas: [
            {
              de: 'pessoa',
              autor: 'Fernanda · cliente',
              texto: 'Oi! Tem banho e tosa na sexta? É um shih-tzu.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Tem sim! Sexta estão livres:',
              passos: [
                '9h · banho e tosa',
                '11h · banho e tosa',
                '14h · só banho',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Fernanda · cliente',
              texto: '9h! Vocês buscam em casa?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Buscamos! Sexta às 9h, banho e tosa com busca e entrega. Mandamos foto quando ele ficar pronto.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma cliente encomenda bolo de aniversário no WhatsApp da padaria.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Encomendas',
            },
            {
              nome: 'Produtos',
            },
            {
              nome: 'Clientes',
            },
          ],
          titulo: 'Padaria Pão Quente',
          falas: [
            {
              de: 'pessoa',
              autor: 'Sônia · cliente',
              texto: 'Fazem bolo de aniversário para sábado? Uns 30 pedaços.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Fazemos! Para 30 pedaços temos:',
              passos: [
                'Chocolate com morango · R$ 140',
                'Prestígio · R$ 130',
                'Ninho com morango · R$ 150',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Sônia · cliente',
              texto: 'Ninho com morango!',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Encomenda anotada! Fica pronto sábado às 10h. Quer uma frase no bolo?',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: um aluno procura inglês para iniciante à noite no WhatsApp da escola e marca o teste de nível.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alunos' },
            { nome: 'Turmas' },
          ],
          titulo: 'Escola de Idiomas Mundo Fala',
          falas: [
            {
              de: 'pessoa',
              autor: 'Pedro · aluno',
              texto: 'Oi! Vocês têm inglês para iniciante à noite?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Temos! As turmas novas começam em março:',
              passos: ['Seg e qua · 19h', 'Ter e qui · 19h', 'Sábado · 9h'],
            },
            {
              de: 'pessoa',
              autor: 'Pedro · aluno',
              texto: 'Terça e quinta. Posso fazer um teste de nível antes?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Pode! Teste de nível marcado para terça às 18h30, antes da aula. Leva uns 20 minutos.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma pessoa pergunta os planos e escolhe um no WhatsApp da academia.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Matrículas',
            },
            {
              nome: 'Planos',
            },
            {
              nome: 'Alunos',
            },
          ],
          titulo: 'Academia Força Total',
          falas: [
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto: 'Quanto custa a mensalidade? Quero treinar à noite.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Todos os planos valem para a noite:',
              passos: [
                'Mensal · R$ 119',
                'Trimestral · R$ 99 por mês',
                'Anual · R$ 89 por mês',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto: 'Quero o trimestral.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Ótimo! Te espero na recepção para a matrícula. Já pode treinar amanhã.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma cliente reserva passeio de barco para 4 pessoas no WhatsApp e pergunta do colete para criança.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Passeios' },
            { nome: 'Clientes' },
          ],
          titulo: 'Passeios Mar Azul',
          falas: [
            {
              de: 'pessoa',
              autor: 'Júlia · cliente',
              texto: 'Oi! Tem passeio de barco amanhã para 4 pessoas?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Tem! Amanhã saem:',
              passos: [
                '9h · ilhas e mergulho',
                '13h · praias desertas',
                '17h · pôr do sol',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Júlia · cliente',
              texto: 'O do pôr do sol! Tem colete para criança?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Tem sim! Reservado: amanhã às 17h, 4 pessoas, com colete infantil. Saída do píer central.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma cliente pergunta por um vestido e pede para separar no WhatsApp da loja.',
          canais: [
            {
              nome: 'WhatsApp',
              ativo: true,
            },
            {
              nome: 'Pedidos',
            },
            {
              nome: 'Produtos',
            },
            {
              nome: 'Clientes',
            },
          ],
          titulo: 'Loja Moda Viva',
          falas: [
            {
              de: 'pessoa',
              autor: 'Bianca · cliente',
              texto: 'Tem o vestido floral do Instagram no tamanho M?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Tem sim! Sai R$ 159 e, no M, temos:',
              passos: ['Azul', 'Rosê', 'Verde'],
            },
            {
              de: 'pessoa',
              autor: 'Bianca · cliente',
              texto: 'Quero o rosê. Posso retirar amanhã?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Separado no seu nome! Pode retirar amanhã, a partir das 9h.',
            },
          ],
        },
        {
          descricao:
            'Exemplo de conversa: uma cliente pergunta o preço da limpeza de pele no WhatsApp da clínica de estética e marca o horário.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Clientes' },
            { nome: 'Tratamentos' },
          ],
          titulo: 'Clínica Pele Leve',
          falas: [
            {
              de: 'pessoa',
              autor: 'Camila · cliente',
              texto:
                'Oi! Quanto custa a limpeza de pele? Tem horário essa semana?',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto: 'Sai R$ 180. Essa semana estão livres:',
              passos: ['Quarta · 10h', 'Quinta · 15h', 'Sábado · 9h'],
            },
            {
              de: 'pessoa',
              autor: 'Camila · cliente',
              texto: 'Quinta às 15h, por favor.',
            },
            {
              de: 'especialista',
              autor: 'Assistente',
              texto:
                'Marcado! Limpeza de pele quinta às 15h. Se puder, venha sem maquiagem.',
            },
          ],
        },
      ],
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
          detalhe:
            'Tudo acontece aqui no chat do site, em poucos minutos e sem formulário comprido. Você conta do seu jeito; o Dave organiza.',
        },
        {
          titulo: 'O Dave entrevista você',
          descricao:
            'Uma conversa informal: serviços, preços, horários, equipe, regras e dúvidas frequentes. Tem muitos produtos? Mande a planilha.',
          detalhe:
            'Ele pergunta uma coisa de cada vez e só o que importa para o seu ramo: uma barbearia fala de horários e profissionais; uma pizzaria, de cardápio, tamanhos e entrega.',
        },
        {
          titulo: 'Teste antes de todo mundo',
          descricao:
            'O assistente passa no nosso teste de qualidade e depois em você: converse com ele como se fosse um cliente.',
          detalhe:
            'Antes de chegar a você, ele passa pelo nosso teste de qualidade. Depois é a sua vez: pergunte preço, peça um horário, tente confundir. Algo fora do lugar? Diga ao Dave antes de ativar.',
        },
        {
          titulo: 'Aprovou, ativou',
          descricao:
            '7 dias grátis, sem cartão. Gostou? Continua por PIX. Não gostou? É só não pagar.',
          detalhe:
            'O assistente começa a atender no WhatsApp que você indicou. Depois dos 7 dias grátis, o pagamento é por PIX aqui no site. Para cancelar, é só não pagar o próximo PIX, sem multa.',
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
        empresa: {
          rotulo: 'Nome da empresa',
          dica: 'Barbearia do Zé',
          ok: 'Ótimo nome!',
          confira:
            'Escreva o nome do seu negócio, do jeito que o cliente conhece.',
        },
        whatsapp: {
          rotulo: 'WhatsApp do atendimento',
          dica: '(11) 98888-7777',
          ok: 'WhatsApp certo',
          confira: 'Confira o DDD e o número, por exemplo (11) 98888-7777.',
        },
        dificuldades: {
          rotulo: 'O que mais atrapalha seu atendimento hoje?',
          dica: 'Ex.: demoro para responder e perco cliente; todo mundo pergunta preço e horário...',
          ok: 'Isso ajuda o Dave a acertar de primeira.',
        },
      },
      confianca: {
        frases: [
          'Grátis para testar, sem cartão',
          'Em minutos o assistente está pronto',
          'Você aprova tudo antes de ir ao ar',
          'Seus dados ficam com você (LGPD)',
        ],
        passosTitulo: 'Depois de clicar',
        passos: [
          'Você conversa com o Dave',
          'Testa o assistente aqui mesmo',
          'Aprova, e ele começa a atender',
        ],
      },
      previa: {
        rotulo: 'Assistente',
        semNome: 'sua empresa',
        saudacao: 'Olá! Sou o assistente da {empresa}. Como posso ajudar?',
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
        acao: { rotulo: 'Falar com a T.I.Sunami', href: ABRE_CONTATO },
      },
      recomecar: 'Recomeçar',
    },
    recursos: {
      id: 'o-que-faz',
      selo: 'O que o assistente faz',
      titulo: 'Atendimento que não inventa',
      rotuloExemplo: 'Na prática',
      formato: 'grade',
      itens: [
        {
          titulo: 'Atende e agenda',
          descricao:
            'Responde na hora, pergunta uma coisa de cada vez e marca o horário sem conflito com a agenda.',
          detalhe:
            'Ele conversa como alguém da recepção: pergunta o serviço, o dia e o profissional, um de cada vez, e só oferece horários que estão livres de verdade.',
          exemplo:
            '“Tem horário sábado de manhã?” Ele mostra os horários livres e confirma o escolhido.',
        },
        {
          titulo: 'Só fala a verdade',
          descricao:
            'Preço, serviço, horário e desconto saem do seu cadastro. Cada resposta é conferida antes de ir para o cliente.',
          detalhe:
            'Tudo o que ele diz sai do que você cadastrou, e cada resposta é conferida antes de ir para o cliente. Se a informação não existe, ele diz que não tem, em vez de inventar.',
          exemplo:
            'Perguntaram por um serviço que você não oferece? Ele avisa que não está na lista e mostra o que existe.',
        },
        {
          titulo: 'Vende o seu catálogo',
          descricao:
            'Produtos, cardápio com tamanhos, procedimentos: tudo vindo da sua planilha, com o preço certo.',
          detalhe:
            'Mande a planilha de produtos, cardápio ou procedimentos. Tamanhos, sabores e preços entram como estão, e o cliente recebe sempre o valor certo.',
          exemplo:
            '“Quanto é a pizza grande de calabresa?” O preço sai da sua planilha, no tamanho certo.',
        },
        {
          titulo: 'Chama você quando precisa',
          descricao:
            'Cliente pediu para falar com uma pessoa? Você recebe um resumo pronto no WhatsApp e assume a conversa.',
          detalhe:
            'Se o cliente pede uma pessoa ou o assunto foge do cadastro, você recebe no WhatsApp um resumo da conversa e os dados do cliente. O assistente fica em silêncio enquanto você responde.',
        },
        {
          titulo: 'Foco no seu negócio',
          descricao:
            'Não serve de IA de graça: pedidos fora do assunto são recusados com educação.',
          detalhe:
            'Ele está ali para o seu negócio. Pedidos de redação, trabalhos escolares ou conversa fora do assunto são recusados com educação, e a conversa volta para o que o cliente precisa.',
        },
        {
          titulo: 'Com a voz da sua marca',
          descricao:
            'Formal, descontraído, com ou sem emoji: o assistente fala do jeito que você escolher.',
          detalhe:
            'Na entrevista, o Dave pergunta como você fala com os clientes. Formal ou descontraído, com ou sem emoji: o assistente segue esse tom em todas as respostas.',
        },
      ],
    },
    suite: {
      id: 'suite',
      selo: 'Suíte completa no pacote',
      titulo: 'Seu negócio inteiro num lugar só',
      descricao:
        'Quem cria o assistente com o Dave leva junto a Suíte da T.I.Sunami: os aplicativos do dia a dia do negócio, com login para você e para cada pessoa da equipe. O assistente lê tudo dali antes de responder, então nunca oferece horário ocupado nem item que acabou.',
      rotuloExemplo: 'Na prática',
      formato: 'grade',
      itens: [
        {
          titulo: 'Agenda',
          descricao:
            'Calendário de verdade, com um cartão para cada cliente marcado e a agenda de cada profissional.',
          detalhe:
            'O que o assistente marca no WhatsApp cai aqui na hora, no profissional certo. Você também marca, troca e cancela pela tela, e o assistente passa a oferecer só o que continua livre.',
          exemplo:
            'A cliente marcou escova às 15h pelo WhatsApp: o cartão dela aparece na agenda da Rê, com nome e telefone.',
        },
        {
          titulo: 'Tarefas do dia',
          descricao:
            'Os atendimentos de hoje já viram tarefas, junto com as que você anotar à mão.',
          detalhe:
            'Ao abrir o dia, a lista já traz cada atendimento marcado como uma tarefa. Você soma as suas (ligar para o fornecedor, conferir a entrega) e vai marcando o que ficou pronto.',
          exemplo:
            '“10h corte do Marcos”, “14h entrega no Centro” e “pagar o gás” na mesma lista, em ordem.',
        },
        {
          titulo: 'Clientes',
          descricao:
            'Cadastro de clientes que se monta sozinho: quem chega pelo WhatsApp entra na lista e você é avisado.',
          detalhe:
            'Traga a lista de clientes que você já tem. Quando chega alguém com telefone ou e-mail que ainda não está lá, o assistente cria o cadastro e te avisa, sem duplicar ninguém.',
          exemplo:
            'Cliente novo pediu uma pizza: o nome, o telefone e o endereço de entrega já ficam guardados para o próximo pedido.',
        },
        {
          titulo: 'Catálogo e estoque',
          descricao:
            'Serviços e produtos com preço, descrição e quantidade. O assistente vende sempre alinhado a ele.',
          detalhe:
            'Inclua, altere ou tire um item e o assistente passa a falar disso na mesma hora. O que acabou no estoque ele não oferece; mostra o que existe.',
          exemplo:
            'O vestido floral no M acabou? O assistente avisa e oferece os tamanhos que ainda tem.',
        },
        {
          titulo: 'Caixa do dia',
          descricao:
            'Quanto entrou em atendimentos e vendas, dia a dia, com aviso quando um item precisa de reposição.',
          detalhe:
            'O caixa soma o que foi atendido e vendido no dia. Quando um item chega perto do fim, você recebe o aviso de reposição antes de perder uma venda.',
          exemplo:
            'No fim do dia: 18 atendimentos, 7 produtos vendidos e um aviso para repor o shampoo.',
        },
        {
          titulo: 'Equipe',
          descricao:
            'Cada pessoa com o seu login, a sua agenda e só o que precisa ver.',
          detalhe:
            'Cadastre quem trabalha com você. Cada um entra com o próprio login, vê a sua agenda e as suas tarefas, e recebe o aviso quando um cliente marca com ele.',
          exemplo:
            'A cliente marcou com o Carlos: o aviso chega para ele, e não para a equipe inteira.',
        },
      ],
    },
    planos: planosDoBotai,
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
            'Sim. No “Monte seu pacote” você liga as peças que precisa, com VIP e suporte técnico. Hotel com mais de 30 quartos tem o pacote Hotel, sob consulta, com integração ao sistema do hotel. Ninguém é cortado por usar muito: passou da franquia, o assistente continua atendendo. Integração com outros sistemas é orçada à parte.',
        },
        {
          pergunta: 'Qual é a diferença entre os pacotes BotAí e Boraí?',
          resposta:
            'O BotAí atende qualquer negócio e não cobra comissão. O Boraí é para quem recebe viajantes (hospedagem, bares e restaurantes, passeios e lojas): a mensalidade sai mais barata e você paga comissão só quando o cliente chega pelo QR Code. O desconto vale enquanto você estiver ativo no Boraí. Anfitrião do Airbnb começa de graça, com 5 hóspedes por mês.',
        },
        {
          pergunta: 'Como cancelo?',
          resposta: 'É só não pagar o próximo PIX. Sem multa e sem fidelidade.',
        },
      ],
    },
    chamada: {
      id: 'comecar',
      selo: 'Comece hoje',
      titulo: {
        antes: 'Comece hoje: em poucos minutos ele já',
        palavras: ['atende', 'agenda', 'responde', 'confirma'],
        depois: 'no seu WhatsApp',
      },
      apoio:
        'Converse com o Dave por alguns minutos, teste o assistente e aprove. Ele começa a atender no seu WhatsApp, 24 horas.',
      acao: {
        rotulo: 'Criar meu assistente grátis',
        href: '#criar',
      },
      chips: [
        'Consultório',
        'Pizzaria',
        'Barbearia',
        'Restaurante',
        'Salão de unhas',
        'Estúdio de tatuagem',
        'Clínica',
        'Academia',
        'Pet shop',
        'Loja',
      ],
      fotos: [
        { src: '/vitrine/barbearia.jpg', alt: 'Barbearia' },
        { src: '/vitrine/pizzaria.jpg', alt: 'Pizzaria' },
        { src: '/vitrine/consultorio.jpg', alt: 'Consultório' },
        { src: '/vitrine/unhas.jpg', alt: 'Salão de unhas' },
        { src: '/vitrine/tatuador.jpg', alt: 'Estúdio de tatuagem' },
        { src: '/vitrine/mesa.jpg', alt: 'Restaurante' },
      ],
      provas: [
        '7 dias grátis, sem cartão',
        'Você aprova antes de ir ao ar',
        'Sem multa e sem fidelidade',
      ],
    },
  },
  especialista: especialistaConteudo,
  contato: janelaDeContatoConteudo,
})
