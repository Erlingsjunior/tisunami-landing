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
    // FOTO (pousada-praia.webp): rede de crochê branca na varanda de madeira de uma pousada, de frente para o mar, com o sol baixo e uma ponta de mata à direita. Sem pessoas; quem escreve é um casal.
    // Foto de Roberto Peña (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pousada-praia',
      foto: '/vitrine/pousada-praia.webp',
      legenda: 'Rede de crochê na varanda de madeira, de frente para o mar.',
      icone: '🏖️',
      nome: 'Pousada na praia',
      resumo:
        'O casal reserva o quarto com vista para o mar pelo WhatsApp e já sabe do check-in, do café e se pode levar a cachorrinha; a recepção vê tudo na agenda.',
      tela: 'celular',
      rotuloTela: 'Pousada Maré Mansa',
      conversa: [
        {
          de: 'cliente',
          texto: 'Oi! Tem quarto com vista pro mar no feriado? Somos um casal.',
        },
        {
          de: 'bot',
          texto:
            'Oi! 🌊 No feriado, de sexta a segunda, temos quartos com varanda de frente pro mar. Qual prefere? [[Varanda com rede]] [[Varanda térrea]]',
        },
        {
          de: 'cliente',
          texto:
            'Varanda com rede! Que horas é o check-in? Tem café da manhã? Podemos levar nossa cachorrinha?',
        },
        {
          de: 'bot',
          texto:
            'Reservado: varanda com rede, sexta a segunda, casal e 1 pet ✅ Check-in a partir das 14h, café da manhã das 7h às 10h e pets pequenos são bem-vindos. [[Como chegar]] [[Passeios de barco]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Feriado · sexta',
        resumo: 'Feriado: 7 de 8 quartos',
        itens: [
          {
            hora: '14:00',
            texto: 'Ana e Diego · 2',
            detalhe: 'Varanda com rede · pet',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Confirmada' }],
          },
          {
            hora: '15:00',
            texto: 'Família Matos · 4',
            detalhe: 'Térreo · 3 noites',
          },
          {
            hora: '16:30',
            texto: 'Paula Reis · 1',
            detalhe: 'Vista mar · 2 noites',
          },
          {
            hora: '18:00',
            texto: 'Léo e Caio · 2',
            detalhe: 'Varanda · 3 noites',
          },
        ],
      },
      aviso: {
        quem: 'Recepção',
        texto:
          'Feriado: Ana e Diego chegam sexta, 14h, no quarto com rede. Vêm com uma cachorrinha.',
        noPasso: 3,
      },
    },
    // FOTO (hotel-pequeno.webp): quarto de casal de um hotel pequeno, chão e paredes de madeira, toalhas dobradas na cama, roupões no armário e uma vidraça para um jardim tropical. Sem pessoas; quem escreve é a hóspede.
    // Foto de Marc Wieland (Unsplash, licença gratuita da Unsplash).
    {
      id: 'hotel-pequeno',
      foto: '/vitrine/hotel-pequeno.webp',
      legenda:
        'Quarto de casal com toalhas dobradas na cama e vidraça para o jardim.',
      icone: '🛏️',
      nome: 'Hotel pequeno',
      resumo:
        'A hóspede reserva o quarto de casal pelo WhatsApp, pergunta da garagem e avisa que chega tarde; a recepção vê a reserva na agenda, com a hora da chegada.',
      tela: 'celular',
      rotuloTela: 'Hotel Jardim Secreto',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Boa tarde! Queria um quarto de casal para quinta, 1 noite. Tem estacionamento?',
        },
        {
          de: 'bot',
          texto:
            'Boa tarde! 🌿 Quinta temos o quarto de casal com vista para o jardim, R$ 420 com café da manhã. O estacionamento é grátis, na garagem do hotel. [[Reservar]] [[Ver o quarto]]',
        },
        {
          de: 'cliente',
          texto: 'Pode reservar. Mas só chego lá pelas 23h, tem problema?',
        },
        {
          de: 'bot',
          texto:
            'Sem problema ✅ Reservado: quinta, quarto de casal do jardim, chegada às 23h. A recepção fica aberta 24 horas e a sua vaga na garagem já fica separada.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Reservas · quinta',
        resumo: 'Quinta: 11 de 12 quartos',
        itens: [
          {
            hora: '14:00',
            texto: 'Sr. Hélio · 1',
            detalhe: 'Solteiro · 2 noites',
          },
          {
            hora: '15:30',
            texto: 'Lima e Rosa · 2',
            detalhe: 'Casal · 3 noites',
          },
          {
            hora: '19:00',
            texto: 'Família Prado · 3',
            detalhe: 'Família · 1 noite',
          },
          {
            hora: '23:00',
            texto: 'Renata Alves · 2',
            detalhe: 'Jardim · garagem',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Chega tarde' }],
          },
        ],
      },
      aviso: {
        quem: 'Recepção',
        texto:
          'Quinta: Renata chega às 23h no quarto de casal do jardim. Separar a vaga na garagem.',
        noPasso: 3,
      },
    },
    // FOTO (surfe.webp): turma de surfe em silhueta na beira do mar ao entardecer, cada um com a prancha na mão. Sem rostos; quem escreve é o aluno.
    // Foto de Nick Fewings (Unsplash, licença gratuita da Unsplash).
    {
      id: 'surfe',
      foto: '/vitrine/surfe.webp',
      legenda:
        'Turma de surfe em silhueta na beira do mar, com as pranchas na mão.',
      icone: '🏄',
      nome: 'Aula de surfe',
      resumo:
        'O aluno marca a aula de iniciante pelo WhatsApp e já sabe da prancha, da roupa e da maré; o instrutor vê a turma de sábado na agenda.',
      tela: 'celular',
      rotuloTela: 'Escola de Surfe Onda Boa',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Oi! Tem aula pra iniciante sábado de manhã? Nunca subi numa prancha.',
        },
        {
          de: 'bot',
          texto:
            'Oi! 🏄 Tem sim, e a maré de sábado está ótima para começar. Prancha e roupa de borracha estão inclusas. Qual turma? [[7h · iniciante]] [[8h30 · iniciante]]',
        },
        {
          de: 'cliente',
          texto: '8h30! Preciso levar alguma coisa? Quanto custa?',
        },
        {
          de: 'bot',
          texto:
            'Marcado: sábado às 8h30, turma iniciante ✅ A aula sai R$ 120, com 1h30 na água. Traga só protetor solar e toalha. [[Como chegar]] [[Pacote de 4 aulas]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Aulas · sábado',
        resumo: 'Sábado: 14 alunos em 4 turmas',
        itens: [
          {
            hora: '07:00',
            texto: 'Turma iniciante · 5',
            detalhe: 'Prancha e roupa',
          },
          {
            hora: '08:30',
            texto: 'Lucas Prado · 1',
            detalhe: 'Iniciante · 1ª aula',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
          {
            hora: '10:00',
            texto: 'Bia Nunes · 1',
            detalhe: 'Particular',
          },
          {
            hora: '16:00',
            texto: 'Turma kids · 4',
            detalhe: 'Maré baixa',
          },
        ],
      },
      aviso: {
        quem: 'Instrutor',
        texto:
          'Sábado, 8h30: Lucas entra na turma iniciante. É a primeira aula dele; separar uma prancha grande.',
        noPasso: 3,
      },
    },
    // FOTO (yoga.webp): turma de yoga alongando num estúdio claro, com parede colorida e tapetes rosa. Quem escreve é a aluna.
    // Foto de Vitaly Gariev (Unsplash, licença gratuita da Unsplash).
    {
      id: 'yoga',
      foto: '/vitrine/yoga.webp',
      legenda: 'Turma de yoga alongando num estúdio claro, com tapetes rosa.',
      icone: '🧘',
      nome: 'Aula de yoga',
      resumo:
        'A aluna marca a aula experimental pelo WhatsApp, escolhe a turma e tira a dúvida do tapetinho; a professora vê a turma na agenda.',
      tela: 'celular',
      rotuloTela: 'Espaço Yoga Raiz',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Oi! Posso fazer uma aula experimental de yoga? Sou bem iniciante.',
        },
        {
          de: 'bot',
          texto:
            'Pode sim, a primeira aula é grátis 🧘 Para quem está começando, indico: [[Terça 7h · hatha]] [[Quarta 19h · iniciantes]]',
        },
        {
          de: 'cliente',
          texto: 'Quarta às 19h! Preciso levar tapetinho?',
        },
        {
          de: 'bot',
          texto:
            'Marcado: quarta às 19h, turma de iniciantes ✅ Temos tapetinho para emprestar; venha com roupa confortável e chegue 10 minutos antes. [[Ver os planos]] [[Como chegar]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Turmas · quarta',
        resumo: 'Quarta: 5 turmas, 52 alunos',
        itens: [
          {
            hora: '07:00',
            texto: 'Hatha · 12',
            detalhe: 'Prof. Ana',
          },
          {
            hora: '12:15',
            texto: 'Yoga no almoço · 8',
            detalhe: '45 minutos',
          },
          {
            hora: '19:00',
            texto: 'Helena Costa · 1',
            detalhe: 'Experimental',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
          {
            hora: '20:15',
            texto: 'Vinyasa · 14',
            detalhe: 'Prof. Rui',
          },
        ],
      },
      aviso: {
        quem: 'Professora',
        texto:
          'Quarta, 19h: Helena vem para a aula experimental na turma de iniciantes. Separar um tapetinho.',
        noPasso: 3,
      },
    },
    // FOTO (spa.webp): banheiras de hidromassagem ao ar livre, lado a lado, entre plantas. Sem pessoas; quem escreve é o cliente.
    // Foto de Simon Hurry (Unsplash, licença gratuita da Unsplash).
    {
      id: 'spa',
      foto: '/vitrine/spa.webp',
      legenda:
        'Banheiras de hidromassagem ao ar livre, lado a lado, entre plantas.',
      icone: '💆',
      nome: 'Spa',
      resumo:
        'O cliente compra o dia de spa para casal como presente pelo WhatsApp e recebe o vale-presente na hora; o caixa do dia já mostra a venda.',
      tela: 'celular',
      rotuloTela: 'Spa Águas Claras',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Oi! Vocês têm algo para casal? É presente de aniversário pra minha esposa.',
        },
        {
          de: 'bot',
          texto:
            'Que presente bom! 💆 Para casal temos: [[Massagem a dois · R$ 380]] [[Dia de spa · R$ 690]]',
        },
        {
          de: 'cliente',
          texto: 'O dia de spa! Dá para dar como vale-presente? Pago no Pix.',
        },
        {
          de: 'bot',
          texto:
            'Dá sim ✅ Pix recebido e vale-presente pronto: dia de spa para casal, com hidromassagem ao ar livre, massagem de 60 min e almoço leve. O cartão está aqui no chat e vale por 6 meses. [[Ver o cartão]] [[Marcar a data]]',
        },
      ],
      suite: {
        ferramenta: 'Caixa do dia',
        titulo: 'Vendas · hoje',
        resumo: 'Hoje: 9 vendas · R$ 3.240',
        itens: [
          {
            hora: '10:12',
            texto: 'Massagem relaxante',
            detalhe: 'Cartão · R$ 190',
          },
          {
            hora: '11:40',
            texto: 'Limpeza facial',
            detalhe: 'Pix · R$ 260',
          },
          {
            hora: '14:05',
            texto: 'Vale-presente · Diego',
            detalhe: 'Dia de spa · R$ 690',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Pago',
              },
            ],
          },
          {
            hora: '15:30',
            texto: 'Day use · 2',
            detalhe: 'Dinheiro · R$ 240',
          },
        ],
      },
      aviso: {
        quem: 'Recepção',
        texto:
          'Vale-presente vendido: dia de spa para casal, R$ 690 no Pix. A data fica para o casal escolher.',
        noPasso: 3,
      },
    },
    // FOTO (pilates.webp): aluna fazendo exercício no aparelho de pilates (reformer) num estúdio claro, sem o rosto. Quem escreve é a aluna.
    // Foto de Roxana Popovici (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pilates',
      foto: '/vitrine/pilates.webp',
      legenda:
        'Aluna fazendo exercício no aparelho de pilates, num estúdio claro.',
      icone: '🤸',
      nome: 'Pilates',
      resumo:
        'A aluna conta da dor nas costas, escolhe a turma da noite e marca a aula experimental pelo WhatsApp; a professora já chega sabendo.',
      tela: 'celular',
      rotuloTela: 'Estúdio Pilates Equilíbrio',
      conversa: [
        {
          de: 'cliente',
          texto: 'Boa tarde! Tem pilates à noite? Tenho dor nas costas.',
        },
        {
          de: 'bot',
          texto:
            'Boa tarde! Temos, e as turmas da noite têm no máximo 3 alunos, com a professora ajustando cada exercício. Qual fica melhor? [[Seg e qua · 18h]] [[Ter e qui · 19h]]',
        },
        {
          de: 'cliente',
          texto:
            'Terça e quinta às 19h. Posso fazer uma aula antes de fechar o plano?',
        },
        {
          de: 'bot',
          texto:
            'Pode ✅ Aula experimental marcada: terça às 19h. A professora já sabe das suas costas. Venha com roupa confortável e meia antiderrapante. [[Ver os planos]] [[Como chegar]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Aparelhos · terça',
        resumo: 'Terça: 18 de 21 vagas',
        itens: [
          {
            hora: '07:00',
            texto: 'Turma manhã · 3',
            detalhe: 'Reformer · cheia',
          },
          {
            hora: '12:00',
            texto: 'Rita Alves · 1',
            detalhe: 'Particular',
          },
          {
            hora: '18:00',
            texto: 'Turma A · 3',
            detalhe: 'Cadillac · cheia',
          },
          {
            hora: '19:00',
            texto: 'Sônia Melo · 1',
            detalhe: 'Experimental · coluna',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Professora',
        texto:
          'Terça, 19h: Sônia faz a aula experimental. Ela tem dor nas costas; começar com exercícios leves.',
        noPasso: 3,
      },
    },
    // FOTO (academia.webp): halteres laranja e pretos enfileirados na prateleira, só com os números do peso. Sem pessoas; quem escreve é o aluno.
    // Foto de Jakub Żerdzicki (Unsplash, licença gratuita da Unsplash).
    {
      id: 'academia',
      foto: '/vitrine/academia.webp',
      legenda:
        'Halteres laranja e pretos enfileirados na prateleira da academia.',
      icone: '🏋️',
      nome: 'Academia',
      resumo:
        'O aluno pergunta dos planos, escolhe o anual e já sai com a matrícula e a avaliação marcadas; a equipe recebe a tarefa no dia.',
      tela: 'celular',
      rotuloTela: 'Academia Força Total',
      conversa: [
        {
          de: 'cliente',
          texto: 'Oi! Quanto custa a academia? Treino depois do trabalho.',
        },
        {
          de: 'bot',
          texto:
            'Oi! 💪 Abrimos até as 23h. Os planos: [[Mensal · R$ 119]] [[Anual · R$ 89 por mês]]',
        },
        {
          de: 'cliente',
          texto: 'O anual. Tem avaliação física?',
        },
        {
          de: 'bot',
          texto:
            'Tem, e está inclusa ✅ Matrícula do plano anual feita e avaliação marcada para hoje às 19h, com o professor Caio. Traga roupa de treino e uma garrafinha. [[Ver os horários]] [[Montar meu treino]]',
        },
      ],
      suite: {
        ferramenta: 'Tarefas do dia',
        titulo: 'Tarefas · hoje',
        resumo: 'Hoje: 8 tarefas, 5 feitas',
        itens: [
          {
            hora: '07:00',
            texto: 'Conferir esteiras',
            detalhe: 'Manutenção',
          },
          {
            hora: '12:00',
            texto: 'Repor toalhas',
            detalhe: 'Vestiário',
          },
          {
            hora: '18:00',
            texto: 'Aula de spinning',
            detalhe: 'Sala 2 · 20 vagas',
          },
          {
            hora: '19:00',
            texto: 'Avaliação · Rodrigo',
            detalhe: 'Plano anual · Caio',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Marcada',
              },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Professor',
        texto:
          'Hoje, 19h: avaliação física do Rodrigo, aluno novo do plano anual. Ele treina à noite.',
        noPasso: 3,
      },
    },
    // FOTO (pet-shop.webp): poodle branco sendo tosado na tesoura em cima da mesa de tosa. Quem escreve é a tutora.
    // Foto de Buddy AN (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pet-shop',
      foto: '/vitrine/pet-shop.webp',
      legenda:
        'Poodle branco sendo tosado na tesoura, em cima da mesa de tosa.',
      icone: '🐩',
      nome: 'Pet shop',
      resumo:
        'A tutora marca banho e tosa com busca em casa pelo WhatsApp; a equipe vê o horário e o endereço na agenda e manda foto quando ele fica pronto.',
      tela: 'celular',
      rotuloTela: 'Pet Shop Patinhas',
      conversa: [
        {
          de: 'cliente',
          texto: 'Oi! Tem banho e tosa na sexta? É um poodle pequeno.',
        },
        {
          de: 'bot',
          texto:
            'Oi! 🐩 Tem sim! Para poodle pequeno, banho e tosa na tesoura sai R$ 95. Sexta estão livres: [[9h]] [[11h]]',
        },
        {
          de: 'cliente',
          texto: '9h! Vocês buscam em casa? Moro no Centro.',
        },
        {
          de: 'bot',
          texto:
            'Buscamos, sim ✅ Marcado: sexta às 9h, banho e tosa com busca e entrega no Centro, por R$ 15 a mais. Mandamos foto quando ele ficar pronto! [[Ver os pacotes]] [[Mudar o horário]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Banho e tosa · sexta',
        resumo: 'Sexta: 11 pets, 3 com busca',
        itens: [
          {
            hora: '09:00',
            texto: 'Floquinho · poodle',
            detalhe: 'Tosa · busca',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmado',
              },
            ],
          },
          {
            hora: '10:00',
            texto: 'Thor · golden',
            detalhe: 'Banho e hidratação',
          },
          {
            hora: '11:00',
            texto: 'Mel · shih-tzu',
            detalhe: 'Tosa higiênica',
          },
          {
            hora: '14:00',
            texto: 'Bob · vira-lata',
            detalhe: 'Banho · busca',
          },
        ],
      },
      aviso: {
        quem: 'Motorista',
        texto:
          'Sexta, 8h30: buscar o Floquinho no Centro para o banho e tosa das 9h.',
        noPasso: 3,
      },
    },
    // FOTO (passeio-de-barco.webp): convés de um veleiro navegando ao pôr do sol, com a vela aberta. Sem pessoas; quem escreve é a cliente.
    // Foto de Marc Wieland (Unsplash, licença gratuita da Unsplash).
    {
      id: 'passeio-de-barco',
      foto: '/vitrine/passeio-de-barco.webp',
      legenda: 'Convés de um veleiro navegando ao pôr do sol.',
      icone: '⛵',
      nome: 'Passeio de barco',
      resumo:
        'A família reserva o passeio de veleiro do pôr do sol pelo WhatsApp e pergunta do colete para criança; o capitão vê quem embarca.',
      tela: 'celular',
      rotuloTela: 'Veleiros Mar Azul',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Oi! Tem passeio de barco amanhã para 4 pessoas? Somos 2 adultos e 2 crianças.',
        },
        {
          de: 'bot',
          texto:
            'Oi! ⛵ Tem sim! Amanhã o veleiro sai em dois horários: [[9h · ilhas e mergulho]] [[17h · pôr do sol]]',
        },
        {
          de: 'cliente',
          texto: 'O do pôr do sol! Tem colete para criança?',
        },
        {
          de: 'bot',
          texto:
            'Tem, de todos os tamanhos ✅ Reservado: amanhã às 17h, 2 adultos e 2 crianças, com coletes infantis. Embarque no píer central, 20 minutos antes. [[Como chegar]] [[O que levar]]',
        },
      ],
      suite: {
        ferramenta: 'Reservas',
        titulo: 'Embarques · amanhã',
        resumo: 'Amanhã: 26 de 30 lugares',
        itens: [
          {
            hora: '09:00',
            texto: 'Ilhas e mergulho · 12',
            detalhe: 'Píer central',
          },
          {
            hora: '13:00',
            texto: 'Praias desertas · 8',
            detalhe: 'Com almoço',
          },
          {
            hora: '17:00',
            texto: 'Júlia e família · 4',
            detalhe: '2 crianças · coletes',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
          {
            hora: '17:00',
            texto: 'Grupo Souza · 6',
            detalhe: 'Pôr do sol',
          },
        ],
      },
      aviso: {
        quem: 'Capitão',
        texto:
          'Amanhã, 17h: Júlia embarca com a família no pôr do sol. São 2 crianças; separar coletes infantis.',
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
    // FOTO (pousada-praia.webp): rede de crochê branca na varanda de madeira de uma pousada, de frente para o mar, com o sol baixo e uma ponta de mata à direita. Sem pessoas; quem escreve é um casal.
    // Foto de Roberto Peña (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pousada-praia',
      foto: '/vitrine/pousada-praia.webp',
      legenda: 'Crochet hammock on a wooden veranda facing the sea.',
      icone: '🏖️',
      nome: 'Beach inn',
      resumo:
        'The couple books a sea-view room on WhatsApp and already knows about check-in, breakfast and bringing their little dog; the front desk sees it all on the calendar.',
      tela: 'celular',
      rotuloTela: 'Calm Tide Inn',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Hi! Do you have a sea-view room over the holiday? We’re a couple.',
        },
        {
          de: 'bot',
          texto:
            'Hi! 🌊 Over the holiday, Friday to Monday, we have rooms with a veranda facing the sea. Which one? [[Veranda with hammock]] [[Ground-floor veranda]]',
        },
        {
          de: 'cliente',
          texto:
            'Veranda with hammock! What time is check-in? Is breakfast included? Can we bring our little dog?',
        },
        {
          de: 'bot',
          texto:
            'Booked: veranda with hammock, Friday to Monday, couple and 1 pet ✅ Check-in from 2 pm, breakfast 7 to 10 am, and small pets are welcome. [[Directions]] [[Boat trips]]',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Holiday · Friday',
        resumo: 'Holiday: 7 of 8 rooms',
        itens: [
          {
            hora: '14:00',
            texto: 'Ana and Diego · 2',
            detalhe: 'Hammock veranda · pet',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Confirmed' }],
          },
          {
            hora: '15:00',
            texto: 'Matos family · 4',
            detalhe: 'Ground floor · 3 nights',
          },
          {
            hora: '16:30',
            texto: 'Paula Reis · 1',
            detalhe: 'Sea view · 2 nights',
          },
          {
            hora: '18:00',
            texto: 'Léo and Caio · 2',
            detalhe: 'Veranda · 3 nights',
          },
        ],
      },
      aviso: {
        quem: 'Front desk',
        texto:
          'Holiday: Ana and Diego arrive Friday, 2 pm, in the hammock room. Bringing a little dog.',
        noPasso: 3,
      },
    },
    // FOTO (hotel-pequeno.webp): quarto de casal de um hotel pequeno, chão e paredes de madeira, toalhas dobradas na cama, roupões no armário e uma vidraça para um jardim tropical. Sem pessoas; quem escreve é a hóspede.
    // Foto de Marc Wieland (Unsplash, licença gratuita da Unsplash).
    {
      id: 'hotel-pequeno',
      foto: '/vitrine/hotel-pequeno.webp',
      legenda:
        'Double room with folded towels on the bed and a glass wall onto the garden.',
      icone: '🛏️',
      nome: 'Small hotel',
      resumo:
        'The guest books a double room on WhatsApp, asks about parking and says she’ll arrive late; the front desk sees the booking on the calendar, with her arrival time.',
      tela: 'celular',
      rotuloTela: 'Secret Garden Hotel',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Good afternoon! I’d like a double room for Thursday, 1 night. Do you have parking?',
        },
        {
          de: 'bot',
          texto:
            'Good afternoon! 🌿 On Thursday we have the garden-view double room, R$ 420 with breakfast. Parking is free in the hotel garage. [[Book it]] [[See the room]]',
        },
        {
          de: 'cliente',
          texto:
            'Please book it. But I’ll only get there around 11 pm, is that OK?',
        },
        {
          de: 'bot',
          texto:
            'No problem ✅ Booked: Thursday, garden double room, arriving at 11 pm. The front desk is open 24 hours and your garage spot will be kept for you.',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Bookings · Thursday',
        resumo: 'Thursday: 11 of 12 rooms',
        itens: [
          {
            hora: '14:00',
            texto: 'Mr. Hélio · 1',
            detalhe: 'Single · 2 nights',
          },
          {
            hora: '15:30',
            texto: 'Lima and Rosa · 2',
            detalhe: 'Double · 3 nights',
          },
          {
            hora: '19:00',
            texto: 'Prado family · 3',
            detalhe: 'Family · 1 night',
          },
          {
            hora: '23:00',
            texto: 'Renata Alves · 2',
            detalhe: 'Garden · garage',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Late arrival' }],
          },
        ],
      },
      aviso: {
        quem: 'Front desk',
        texto:
          'Thursday: Renata arrives at 11 pm, garden double room. Keep her garage spot.',
        noPasso: 3,
      },
    },
    // FOTO (surfe.webp): turma de surfe em silhueta na beira do mar ao entardecer, cada um com a prancha na mão. Sem rostos; quem escreve é o aluno.
    // Foto de Nick Fewings (Unsplash, licença gratuita da Unsplash).
    {
      id: 'surfe',
      foto: '/vitrine/surfe.webp',
      legenda: 'Surf class in silhouette at the water’s edge, boards in hand.',
      icone: '🏄',
      nome: 'Surf school',
      resumo:
        'The student books a beginner lesson on WhatsApp and already knows about the board, the wetsuit and the tide; the instructor sees Saturday’s class on the calendar.',
      tela: 'celular',
      rotuloTela: 'Good Wave Surf School',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Hi! Do you have a beginner lesson Saturday morning? I’ve never been on a board.',
        },
        {
          de: 'bot',
          texto:
            'Hi! 🏄 Yes, and Saturday’s tide is great for starting out. Board and wetsuit are included. Which class? [[7 am · beginners]] [[8:30 am · beginners]]',
        },
        {
          de: 'cliente',
          texto: '8:30! Do I need to bring anything? How much is it?',
        },
        {
          de: 'bot',
          texto:
            'Booked: Saturday at 8:30 am, beginners class ✅ The lesson is $30, with 1.5 hours in the water. Just bring sunscreen and a towel. [[Directions]] [[4-lesson pack]]',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Lessons · Saturday',
        resumo: 'Saturday: 14 students, 4 classes',
        itens: [
          {
            hora: '07:00',
            texto: 'Beginners · 5',
            detalhe: 'Board and wetsuit',
          },
          {
            hora: '08:30',
            texto: 'Lucas Prado · 1',
            detalhe: 'Beginner · 1st lesson',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmed',
              },
            ],
          },
          {
            hora: '10:00',
            texto: 'Bia Nunes · 1',
            detalhe: 'Private',
          },
          {
            hora: '16:00',
            texto: 'Kids class · 4',
            detalhe: 'Low tide',
          },
        ],
      },
      aviso: {
        quem: 'Instructor',
        texto:
          'Saturday, 8:30 am: Lucas joins the beginners class. It’s his first lesson; set aside a big board.',
        noPasso: 3,
      },
    },
    // FOTO (yoga.webp): turma de yoga alongando num estúdio claro, com parede colorida e tapetes rosa. Quem escreve é a aluna.
    // Foto de Vitaly Gariev (Unsplash, licença gratuita da Unsplash).
    {
      id: 'yoga',
      foto: '/vitrine/yoga.webp',
      legenda: 'Yoga class stretching in a bright studio with pink mats.',
      icone: '🧘',
      nome: 'Yoga class',
      resumo:
        'The student books a trial class on WhatsApp, picks the group and asks about the mat; the teacher sees the class on the calendar.',
      tela: 'celular',
      rotuloTela: 'Roots Yoga Space',
      conversa: [
        {
          de: 'cliente',
          texto: 'Hi! Can I take a trial yoga class? I’m a total beginner.',
        },
        {
          de: 'bot',
          texto:
            'Of course, the first class is free 🧘 For beginners I’d suggest: [[Tue 7 am · hatha]] [[Wed 7 pm · beginners]]',
        },
        {
          de: 'cliente',
          texto: 'Wednesday at 7 pm! Do I need to bring a mat?',
        },
        {
          de: 'bot',
          texto:
            'Booked: Wednesday at 7 pm, beginners class ✅ We have mats to lend; wear comfortable clothes and arrive 10 minutes early. [[See the plans]] [[Directions]]',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Classes · Wednesday',
        resumo: 'Wednesday: 5 classes, 52 students',
        itens: [
          {
            hora: '07:00',
            texto: 'Hatha · 12',
            detalhe: 'With Ana',
          },
          {
            hora: '12:15',
            texto: 'Lunch yoga · 8',
            detalhe: '45 minutes',
          },
          {
            hora: '19:00',
            texto: 'Helena Costa · 1',
            detalhe: 'Trial class',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmed',
              },
            ],
          },
          {
            hora: '20:15',
            texto: 'Vinyasa · 14',
            detalhe: 'With Rui',
          },
        ],
      },
      aviso: {
        quem: 'Teacher',
        texto:
          'Wednesday, 7 pm: Helena comes for a trial in the beginners class. Set aside a mat.',
        noPasso: 3,
      },
    },
    // FOTO (spa.webp): banheiras de hidromassagem ao ar livre, lado a lado, entre plantas. Sem pessoas; quem escreve é o cliente.
    // Foto de Simon Hurry (Unsplash, licença gratuita da Unsplash).
    {
      id: 'spa',
      foto: '/vitrine/spa.webp',
      legenda: 'Outdoor hot tubs side by side among the plants.',
      icone: '💆',
      nome: 'Spa',
      resumo:
        'The client buys a couples spa day as a gift on WhatsApp and gets the gift card right away; today’s sales already show it.',
      tela: 'celular',
      rotuloTela: 'Clear Waters Spa',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Hi! Do you have anything for couples? It’s a birthday gift for my wife.',
        },
        {
          de: 'bot',
          texto:
            'What a lovely gift! 💆 For couples we have: [[Couples massage · $95]] [[Spa day · $170]]',
        },
        {
          de: 'cliente',
          texto: 'The spa day! Can I give it as a gift card? I’ll pay now.',
        },
        {
          de: 'bot',
          texto:
            'Sure ✅ Payment received and gift card ready: couples spa day, with outdoor hot tub, 60-min massage and a light lunch. The card is right here in the chat and it’s valid for 6 months. [[See the card]] [[Pick a date]]',
        },
      ],
      suite: {
        ferramenta: 'Daily sales',
        titulo: 'Sales · today',
        resumo: 'Today: 9 sales · $810',
        itens: [
          {
            hora: '10:12',
            texto: 'Relaxing massage',
            detalhe: 'Card · $48',
          },
          {
            hora: '11:40',
            texto: 'Facial',
            detalhe: 'Card · $65',
          },
          {
            hora: '14:05',
            texto: 'Gift card · Diego',
            detalhe: 'Spa day · $170',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Paid',
              },
            ],
          },
          {
            hora: '15:30',
            texto: 'Day pass · 2',
            detalhe: 'Cash · $60',
          },
        ],
      },
      aviso: {
        quem: 'Front desk',
        texto:
          'Gift card sold: couples spa day, $170 paid. The couple will pick the date.',
        noPasso: 3,
      },
    },
    // FOTO (pilates.webp): aluna fazendo exercício no aparelho de pilates (reformer) num estúdio claro, sem o rosto. Quem escreve é a aluna.
    // Foto de Roxana Popovici (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pilates',
      foto: '/vitrine/pilates.webp',
      legenda: 'Student exercising on a Pilates machine in a bright studio.',
      icone: '🤸',
      nome: 'Pilates',
      resumo:
        'The student mentions her back pain, picks an evening class and books a trial on WhatsApp; the teacher already knows when she arrives.',
      tela: 'celular',
      rotuloTela: 'Balance Pilates Studio',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Good afternoon! Do you have evening Pilates? I have back pain.',
        },
        {
          de: 'bot',
          texto:
            'Good afternoon! We do, and evening classes have at most 3 students, with the teacher adjusting every exercise. Which works best? [[Mon & Wed · 6 pm]] [[Tue & Thu · 7 pm]]',
        },
        {
          de: 'cliente',
          texto:
            'Tuesday and Thursday at 7 pm. Can I try a class before signing up?',
        },
        {
          de: 'bot',
          texto:
            'Sure ✅ Trial class booked: Tuesday at 7 pm. The teacher already knows about your back. Wear comfortable clothes and grip socks. [[See the plans]] [[Directions]]',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Machines · Tuesday',
        resumo: 'Tuesday: 18 of 21 spots',
        itens: [
          {
            hora: '07:00',
            texto: 'Morning class · 3',
            detalhe: 'Reformer · full',
          },
          {
            hora: '12:00',
            texto: 'Rita Alves · 1',
            detalhe: 'Private',
          },
          {
            hora: '18:00',
            texto: 'Class A · 3',
            detalhe: 'Cadillac · full',
          },
          {
            hora: '19:00',
            texto: 'Sônia Melo · 1',
            detalhe: 'Trial · back',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmed',
              },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Teacher',
        texto:
          'Tuesday, 7 pm: Sônia takes a trial class. She has back pain; start with gentle exercises.',
        noPasso: 3,
      },
    },
    // FOTO (academia.webp): halteres laranja e pretos enfileirados na prateleira, só com os números do peso. Sem pessoas; quem escreve é o aluno.
    // Foto de Jakub Żerdzicki (Unsplash, licença gratuita da Unsplash).
    {
      id: 'academia',
      foto: '/vitrine/academia.webp',
      legenda: 'Orange and black dumbbells lined up on the gym rack.',
      icone: '🏋️',
      nome: 'Gym',
      resumo:
        'The member asks about plans, picks the yearly one and leaves with sign-up and fitness check booked; the team gets the task for the day.',
      tela: 'celular',
      rotuloTela: 'Full Strength Gym',
      conversa: [
        {
          de: 'cliente',
          texto: 'Hi! How much is the gym? I work out after work.',
        },
        {
          de: 'bot',
          texto:
            'Hi! 💪 We’re open until 11 pm. Our plans: [[Monthly · $35]] [[Yearly · $26 a month]]',
        },
        {
          de: 'cliente',
          texto: 'The yearly one. Is there a fitness check?',
        },
        {
          de: 'bot',
          texto:
            'Yes, and it’s included ✅ Yearly plan signed up and fitness check booked for today at 7 pm with coach Caio. Bring workout clothes and a water bottle. [[See opening hours]] [[Build my workout]]',
        },
      ],
      suite: {
        ferramenta: 'Today’s tasks',
        titulo: 'Tasks · today',
        resumo: 'Today: 8 tasks, 5 done',
        itens: [
          {
            hora: '07:00',
            texto: 'Check treadmills',
            detalhe: 'Maintenance',
          },
          {
            hora: '12:00',
            texto: 'Restock towels',
            detalhe: 'Locker room',
          },
          {
            hora: '18:00',
            texto: 'Spin class',
            detalhe: 'Room 2 · 20 spots',
          },
          {
            hora: '19:00',
            texto: 'Check-up · Rodrigo',
            detalhe: 'Yearly · Caio',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Booked',
              },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Coach',
        texto:
          'Today, 7 pm: fitness check for Rodrigo, new yearly member. He trains in the evening.',
        noPasso: 3,
      },
    },
    // FOTO (pet-shop.webp): poodle branco sendo tosado na tesoura em cima da mesa de tosa. Quem escreve é a tutora.
    // Foto de Buddy AN (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pet-shop',
      foto: '/vitrine/pet-shop.webp',
      legenda:
        'White poodle being trimmed with scissors on the grooming table.',
      icone: '🐩',
      nome: 'Pet grooming',
      resumo:
        'The owner books a bath and trim with home pickup on WhatsApp; the team sees the time and address on the calendar and sends a photo when he’s ready.',
      tela: 'celular',
      rotuloTela: 'Little Paws Pet Shop',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Hi! Do you have a bath and trim on Friday? It’s a small poodle.',
        },
        {
          de: 'bot',
          texto:
            'Hi! 🐩 Yes! For a small poodle, bath and scissor trim is $28. Friday we have: [[9 am]] [[11 am]]',
        },
        {
          de: 'cliente',
          texto: '9 am! Do you pick up from home? I live downtown.',
        },
        {
          de: 'bot',
          texto:
            'We do ✅ Booked: Friday at 9 am, bath and trim with pickup and drop-off downtown, for $4 extra. We’ll send a photo when he’s ready! [[See the packages]] [[Change the time]]',
        },
      ],
      suite: {
        ferramenta: 'Calendar',
        titulo: 'Grooming · Friday',
        resumo: 'Friday: 11 pets, 3 pickups',
        itens: [
          {
            hora: '09:00',
            texto: 'Snowy · poodle',
            detalhe: 'Trim · pickup',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmed',
              },
            ],
          },
          {
            hora: '10:00',
            texto: 'Thor · golden',
            detalhe: 'Bath and conditioning',
          },
          {
            hora: '11:00',
            texto: 'Honey · shih tzu',
            detalhe: 'Hygiene trim',
          },
          {
            hora: '14:00',
            texto: 'Bob · mixed breed',
            detalhe: 'Bath · pickup',
          },
        ],
      },
      aviso: {
        quem: 'Driver',
        texto:
          'Friday, 8:30 am: pick up Snowy downtown for the 9 am bath and trim.',
        noPasso: 3,
      },
    },
    // FOTO (passeio-de-barco.webp): convés de um veleiro navegando ao pôr do sol, com a vela aberta. Sem pessoas; quem escreve é a cliente.
    // Foto de Marc Wieland (Unsplash, licença gratuita da Unsplash).
    {
      id: 'passeio-de-barco',
      foto: '/vitrine/passeio-de-barco.webp',
      legenda: 'Deck of a sailboat cruising at sunset.',
      icone: '⛵',
      nome: 'Boat tours',
      resumo:
        'The family books the sunset sailboat tour on WhatsApp and asks about life jackets for kids; the captain sees who’s boarding.',
      tela: 'celular',
      rotuloTela: 'Blue Sea Sailing',
      conversa: [
        {
          de: 'cliente',
          texto:
            'Hi! Is there a boat tour tomorrow for 4? We’re 2 adults and 2 kids.',
        },
        {
          de: 'bot',
          texto:
            'Hi! ⛵ Yes! Tomorrow the sailboat leaves twice: [[9 am · islands and snorkeling]] [[5 pm · sunset]]',
        },
        {
          de: 'cliente',
          texto: 'The sunset one! Do you have life jackets for kids?',
        },
        {
          de: 'bot',
          texto:
            'We do, in every size ✅ Booked: tomorrow at 5 pm, 2 adults and 2 kids, with kids’ life jackets. Boarding at the main pier, 20 minutes early. [[Directions]] [[What to bring]]',
        },
      ],
      suite: {
        ferramenta: 'Bookings',
        titulo: 'Boarding · tomorrow',
        resumo: 'Tomorrow: 26 of 30 seats',
        itens: [
          {
            hora: '09:00',
            texto: 'Islands & snorkel · 12',
            detalhe: 'Main pier',
          },
          {
            hora: '13:00',
            texto: 'Hidden beaches · 8',
            detalhe: 'Lunch included',
          },
          {
            hora: '17:00',
            texto: 'Júlia and family · 4',
            detalhe: '2 kids · life jackets',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmed',
              },
            ],
          },
          {
            hora: '17:00',
            texto: 'Souza group · 6',
            detalhe: 'Sunset',
          },
        ],
      },
      aviso: {
        quem: 'Captain',
        texto:
          'Tomorrow, 5 pm: Júlia boards the sunset tour with her family. 2 kids; set aside kids’ life jackets.',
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
    // FOTO (pousada-praia.webp): rede de crochê branca na varanda de madeira de uma pousada, de frente para o mar, com o sol baixo e uma ponta de mata à direita. Sem pessoas; quem escreve é um casal.
    // Foto de Roberto Peña (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pousada-praia',
      foto: '/vitrine/pousada-praia.webp',
      legenda: 'Hamaca de crochet en la terraza de madera, frente al mar.',
      icone: '🏖️',
      nome: 'Posada en la playa',
      resumo:
        'La pareja reserva la habitación con vista al mar por WhatsApp y ya sabe del check-in, del desayuno y si puede llevar a su perrita; la recepción lo ve todo en la agenda.',
      tela: 'celular',
      rotuloTela: 'Posada Marea Mansa',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! ¿Tienen habitación con vista al mar en el feriado? Somos una pareja.',
        },
        {
          de: 'bot',
          texto:
            '¡Hola! 🌊 En el feriado, de viernes a lunes, tenemos habitaciones con terraza frente al mar. ¿Cuál prefieres? [[Terraza con hamaca]] [[Terraza en planta baja]]',
        },
        {
          de: 'cliente',
          texto:
            '¡Terraza con hamaca! ¿A qué hora es el check-in? ¿Hay desayuno? ¿Podemos llevar a nuestra perrita?',
        },
        {
          de: 'bot',
          texto:
            'Reservado: terraza con hamaca, de viernes a lunes, pareja y 1 mascota ✅ Check-in desde las 14 h, desayuno de 7 a 10 h y las mascotas pequeñas son bienvenidas. [[Cómo llegar]] [[Paseos en barco]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Feriado · viernes',
        resumo: 'Feriado: 7 de 8 cuartos',
        itens: [
          {
            hora: '14:00',
            texto: 'Ana y Diego · 2',
            detalhe: 'Terraza hamaca · mascota',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Confirmada' }],
          },
          {
            hora: '15:00',
            texto: 'Familia Matos · 4',
            detalhe: 'Planta baja · 3 noches',
          },
          {
            hora: '16:30',
            texto: 'Paula Reis · 1',
            detalhe: 'Vista al mar · 2 noches',
          },
          {
            hora: '18:00',
            texto: 'Léo y Caio · 2',
            detalhe: 'Terraza · 3 noches',
          },
        ],
      },
      aviso: {
        quem: 'Recepción',
        texto:
          'Feriado: Ana y Diego llegan el viernes a las 14 h, a la habitación con hamaca. Vienen con una perrita.',
        noPasso: 3,
      },
    },
    // FOTO (hotel-pequeno.webp): quarto de casal de um hotel pequeno, chão e paredes de madeira, toalhas dobradas na cama, roupões no armário e uma vidraça para um jardim tropical. Sem pessoas; quem escreve é a hóspede.
    // Foto de Marc Wieland (Unsplash, licença gratuita da Unsplash).
    {
      id: 'hotel-pequeno',
      foto: '/vitrine/hotel-pequeno.webp',
      legenda:
        'Habitación doble con toallas dobladas en la cama y un ventanal al jardín.',
      icone: '🛏️',
      nome: 'Hotel pequeño',
      resumo:
        'La huésped reserva la habitación doble por WhatsApp, pregunta por el estacionamiento y avisa que llega tarde; la recepción ve la reserva en la agenda, con la hora de llegada.',
      tela: 'celular',
      rotuloTela: 'Hotel Jardín Secreto',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Buenas tardes! Quería una habitación doble para el jueves, 1 noche. ¿Tienen estacionamiento?',
        },
        {
          de: 'bot',
          texto:
            '¡Buenas tardes! 🌿 El jueves tenemos la habitación doble con vista al jardín, R$ 420 con desayuno. El estacionamiento es gratis, en el garaje del hotel. [[Reservar]] [[Ver la habitación]]',
        },
        {
          de: 'cliente',
          texto: 'Resérvala. Pero llego como a las 23 h, ¿hay problema?',
        },
        {
          de: 'bot',
          texto:
            'Ningún problema ✅ Reservado: jueves, habitación doble del jardín, llegada a las 23 h. La recepción abre las 24 horas y tu lugar en el garaje queda separado.',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Reservas · jueves',
        resumo: 'Jueves: 11 de 12 cuartos',
        itens: [
          {
            hora: '14:00',
            texto: 'Sr. Hélio · 1',
            detalhe: 'Individual · 2 noches',
          },
          {
            hora: '15:30',
            texto: 'Lima y Rosa · 2',
            detalhe: 'Doble · 3 noches',
          },
          {
            hora: '19:00',
            texto: 'Familia Prado · 3',
            detalhe: 'Familiar · 1 noche',
          },
          {
            hora: '23:00',
            texto: 'Renata Alves · 2',
            detalhe: 'Jardín · garaje',
            noPasso: 3,
            estados: [{ noPasso: 3, rotulo: 'Llega tarde' }],
          },
        ],
      },
      aviso: {
        quem: 'Recepción',
        texto:
          'Jueves: Renata llega a las 23 h a la doble del jardín. Separar su lugar en el garaje.',
        noPasso: 3,
      },
    },
    // FOTO (surfe.webp): turma de surfe em silhueta na beira do mar ao entardecer, cada um com a prancha na mão. Sem rostos; quem escreve é o aluno.
    // Foto de Nick Fewings (Unsplash, licença gratuita da Unsplash).
    {
      id: 'surfe',
      foto: '/vitrine/surfe.webp',
      legenda:
        'Grupo de surf en silueta a la orilla del mar, con las tablas en la mano.',
      icone: '🏄',
      nome: 'Clase de surf',
      resumo:
        'El alumno reserva la clase de principiante por WhatsApp y ya sabe de la tabla, el traje y la marea; el instructor ve el grupo del sábado en la agenda.',
      tela: 'celular',
      rotuloTela: 'Escuela de Surf Buena Ola',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! ¿Hay clase para principiantes el sábado por la mañana? Nunca me subí a una tabla.',
        },
        {
          de: 'bot',
          texto:
            '¡Hola! 🏄 Sí, y la marea del sábado está ideal para empezar. Tabla y traje de neopreno incluidos. ¿Qué grupo? [[7 h · principiantes]] [[8:30 h · principiantes]]',
        },
        {
          de: 'cliente',
          texto: '¡8:30! ¿Tengo que llevar algo? ¿Cuánto cuesta?',
        },
        {
          de: 'bot',
          texto:
            'Reservado: sábado a las 8:30 h, grupo de principiantes ✅ La clase cuesta $30, con 1 h 30 en el agua. Trae solo protector solar y toalla. [[Cómo llegar]] [[Paquete de 4 clases]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Clases · sábado',
        resumo: 'Sábado: 14 alumnos, 4 grupos',
        itens: [
          {
            hora: '07:00',
            texto: 'Principiantes · 5',
            detalhe: 'Tabla y traje',
          },
          {
            hora: '08:30',
            texto: 'Lucas Prado · 1',
            detalhe: 'Principiante · 1.ª clase',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
          {
            hora: '10:00',
            texto: 'Bia Nunes · 1',
            detalhe: 'Particular',
          },
          {
            hora: '16:00',
            texto: 'Grupo niños · 4',
            detalhe: 'Marea baja',
          },
        ],
      },
      aviso: {
        quem: 'Instructor',
        texto:
          'Sábado, 8:30 h: Lucas entra al grupo de principiantes. Es su primera clase; separar una tabla grande.',
        noPasso: 3,
      },
    },
    // FOTO (yoga.webp): turma de yoga alongando num estúdio claro, com parede colorida e tapetes rosa. Quem escreve é a aluna.
    // Foto de Vitaly Gariev (Unsplash, licença gratuita da Unsplash).
    {
      id: 'yoga',
      foto: '/vitrine/yoga.webp',
      legenda:
        'Grupo de yoga estirando en un estudio luminoso, con esterillas rosas.',
      icone: '🧘',
      nome: 'Clase de yoga',
      resumo:
        'La alumna reserva la clase de prueba por WhatsApp, elige el grupo y pregunta por la esterilla; la profesora ve el grupo en la agenda.',
      tela: 'celular',
      rotuloTela: 'Espacio Yoga Raíz',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! ¿Puedo hacer una clase de prueba de yoga? Soy muy principiante.',
        },
        {
          de: 'bot',
          texto:
            'Claro, la primera clase es gratis 🧘 Para empezar te recomiendo: [[Martes 7 h · hatha]] [[Miércoles 19 h · principiantes]]',
        },
        {
          de: 'cliente',
          texto: '¡Miércoles a las 19 h! ¿Tengo que llevar esterilla?',
        },
        {
          de: 'bot',
          texto:
            'Reservado: miércoles a las 19 h, grupo de principiantes ✅ Te prestamos la esterilla; ven con ropa cómoda y llega 10 minutos antes. [[Ver los planes]] [[Cómo llegar]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Grupos · miércoles',
        resumo: 'Miércoles: 5 grupos, 52 alumnos',
        itens: [
          {
            hora: '07:00',
            texto: 'Hatha · 12',
            detalhe: 'Prof. Ana',
          },
          {
            hora: '12:15',
            texto: 'Yoga al mediodía · 8',
            detalhe: '45 minutos',
          },
          {
            hora: '19:00',
            texto: 'Helena Costa · 1',
            detalhe: 'Clase de prueba',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
          {
            hora: '20:15',
            texto: 'Vinyasa · 14',
            detalhe: 'Prof. Rui',
          },
        ],
      },
      aviso: {
        quem: 'Profesora',
        texto:
          'Miércoles, 19 h: Helena viene a la clase de prueba con principiantes. Separar una esterilla.',
        noPasso: 3,
      },
    },
    // FOTO (spa.webp): banheiras de hidromassagem ao ar livre, lado a lado, entre plantas. Sem pessoas; quem escreve é o cliente.
    // Foto de Simon Hurry (Unsplash, licença gratuita da Unsplash).
    {
      id: 'spa',
      foto: '/vitrine/spa.webp',
      legenda:
        'Bañeras de hidromasaje al aire libre, una al lado de la otra, entre plantas.',
      icone: '💆',
      nome: 'Spa',
      resumo:
        'El cliente compra un día de spa para pareja como regalo por WhatsApp y recibe la tarjeta regalo al instante; la caja del día ya muestra la venta.',
      tela: 'celular',
      rotuloTela: 'Spa Aguas Claras',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! ¿Tienen algo para parejas? Es un regalo de cumpleaños para mi esposa.',
        },
        {
          de: 'bot',
          texto:
            '¡Qué buen regalo! 💆 Para parejas tenemos: [[Masaje en pareja · $95]] [[Día de spa · $170]]',
        },
        {
          de: 'cliente',
          texto:
            '¡El día de spa! ¿Se puede regalar como tarjeta regalo? Pago ahora.',
        },
        {
          de: 'bot',
          texto:
            'Claro ✅ Pago recibido y tarjeta regalo lista: día de spa para pareja, con hidromasaje al aire libre, masaje de 60 min y almuerzo ligero. La tarjeta está aquí en el chat y vale 6 meses. [[Ver la tarjeta]] [[Elegir la fecha]]',
        },
      ],
      suite: {
        ferramenta: 'Caja del día',
        titulo: 'Ventas · hoy',
        resumo: 'Hoy: 9 ventas · $810',
        itens: [
          {
            hora: '10:12',
            texto: 'Masaje relajante',
            detalhe: 'Tarjeta · $48',
          },
          {
            hora: '11:40',
            texto: 'Limpieza facial',
            detalhe: 'Tarjeta · $65',
          },
          {
            hora: '14:05',
            texto: 'Tarjeta regalo · Diego',
            detalhe: 'Día de spa · $170',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Pagada',
              },
            ],
          },
          {
            hora: '15:30',
            texto: 'Day use · 2',
            detalhe: 'Efectivo · $60',
          },
        ],
      },
      aviso: {
        quem: 'Recepción',
        texto:
          'Tarjeta regalo vendida: día de spa para pareja, $170 pagados. La pareja elegirá la fecha.',
        noPasso: 3,
      },
    },
    // FOTO (pilates.webp): aluna fazendo exercício no aparelho de pilates (reformer) num estúdio claro, sem o rosto. Quem escreve é a aluna.
    // Foto de Roxana Popovici (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pilates',
      foto: '/vitrine/pilates.webp',
      legenda:
        'Alumna haciendo ejercicio en una máquina de pilates, en un estudio luminoso.',
      icone: '🤸',
      nome: 'Pilates',
      resumo:
        'La alumna cuenta su dolor de espalda, elige un grupo de la noche y reserva la clase de prueba por WhatsApp; la profesora ya lo sabe cuando llega.',
      tela: 'celular',
      rotuloTela: 'Estudio Pilates Equilibrio',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Buenas tardes! ¿Hay pilates por la noche? Tengo dolor de espalda.',
        },
        {
          de: 'bot',
          texto:
            '¡Buenas tardes! Sí, y los grupos de la noche tienen como máximo 3 alumnos, con la profesora ajustando cada ejercicio. ¿Cuál te va mejor? [[Lun y mié · 18 h]] [[Mar y jue · 19 h]]',
        },
        {
          de: 'cliente',
          texto:
            'Martes y jueves a las 19 h. ¿Puedo probar una clase antes de inscribirme?',
        },
        {
          de: 'bot',
          texto:
            'Claro ✅ Clase de prueba reservada: martes a las 19 h. La profesora ya sabe lo de tu espalda. Ven con ropa cómoda y calcetines antideslizantes. [[Ver los planes]] [[Cómo llegar]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Máquinas · martes',
        resumo: 'Martes: 18 de 21 plazas',
        itens: [
          {
            hora: '07:00',
            texto: 'Grupo mañana · 3',
            detalhe: 'Reformer · lleno',
          },
          {
            hora: '12:00',
            texto: 'Rita Alves · 1',
            detalhe: 'Particular',
          },
          {
            hora: '18:00',
            texto: 'Grupo A · 3',
            detalhe: 'Cadillac · lleno',
          },
          {
            hora: '19:00',
            texto: 'Sônia Melo · 1',
            detalhe: 'Prueba · espalda',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Profesora',
        texto:
          'Martes, 19 h: Sônia hace la clase de prueba. Tiene dolor de espalda; empezar con ejercicios suaves.',
        noPasso: 3,
      },
    },
    // FOTO (academia.webp): halteres laranja e pretos enfileirados na prateleira, só com os números do peso. Sem pessoas; quem escreve é o aluno.
    // Foto de Jakub Żerdzicki (Unsplash, licença gratuita da Unsplash).
    {
      id: 'academia',
      foto: '/vitrine/academia.webp',
      legenda:
        'Mancuernas naranjas y negras en fila en el estante del gimnasio.',
      icone: '🏋️',
      nome: 'Gimnasio',
      resumo:
        'El socio pregunta por los planes, elige el anual y sale con la inscripción y la evaluación reservadas; el equipo recibe la tarea del día.',
      tela: 'celular',
      rotuloTela: 'Gimnasio Fuerza Total',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! ¿Cuánto cuesta el gimnasio? Entreno después del trabajo.',
        },
        {
          de: 'bot',
          texto:
            '¡Hola! 💪 Abrimos hasta las 23 h. Los planes: [[Mensual · $35]] [[Anual · $26 al mes]]',
        },
        {
          de: 'cliente',
          texto: 'El anual. ¿Hay evaluación física?',
        },
        {
          de: 'bot',
          texto:
            'Sí, y está incluida ✅ Plan anual contratado y evaluación reservada para hoy a las 19 h con el profesor Caio. Trae ropa de deporte y una botella de agua. [[Ver los horarios]] [[Armar mi rutina]]',
        },
      ],
      suite: {
        ferramenta: 'Tareas del día',
        titulo: 'Tareas · hoy',
        resumo: 'Hoy: 8 tareas, 5 hechas',
        itens: [
          {
            hora: '07:00',
            texto: 'Revisar cintas',
            detalhe: 'Mantenimiento',
          },
          {
            hora: '12:00',
            texto: 'Reponer toallas',
            detalhe: 'Vestuario',
          },
          {
            hora: '18:00',
            texto: 'Clase de spinning',
            detalhe: 'Sala 2 · 20 plazas',
          },
          {
            hora: '19:00',
            texto: 'Evaluación · Rodrigo',
            detalhe: 'Anual · Caio',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Reservada',
              },
            ],
          },
        ],
      },
      aviso: {
        quem: 'Profesor',
        texto:
          'Hoy, 19 h: evaluación física de Rodrigo, socio nuevo del plan anual. Entrena por la noche.',
        noPasso: 3,
      },
    },
    // FOTO (pet-shop.webp): poodle branco sendo tosado na tesoura em cima da mesa de tosa. Quem escreve é a tutora.
    // Foto de Buddy AN (Unsplash, licença gratuita da Unsplash).
    {
      id: 'pet-shop',
      foto: '/vitrine/pet-shop.webp',
      legenda:
        'Caniche blanco recibiendo un corte con tijera sobre la mesa de peluquería.',
      icone: '🐩',
      nome: 'Peluquería canina',
      resumo:
        'La dueña reserva baño y corte con recogida a domicilio por WhatsApp; el equipo ve la hora y la dirección en la agenda y manda una foto cuando está listo.',
      tela: 'celular',
      rotuloTela: 'Pet Shop Patitas',
      conversa: [
        {
          de: 'cliente',
          texto: '¡Hola! ¿Hay baño y corte el viernes? Es un caniche pequeño.',
        },
        {
          de: 'bot',
          texto:
            '¡Hola! 🐩 ¡Sí! Para caniche pequeño, baño y corte con tijera cuesta $28. El viernes hay: [[9 h]] [[11 h]]',
        },
        {
          de: 'cliente',
          texto: '¡9 h! ¿Lo recogen en casa? Vivo en el centro.',
        },
        {
          de: 'bot',
          texto:
            'Sí, lo recogemos ✅ Reservado: viernes a las 9 h, baño y corte con recogida y entrega en el centro, por $4 más. ¡Te mandamos una foto cuando esté listo! [[Ver los paquetes]] [[Cambiar la hora]]',
        },
      ],
      suite: {
        ferramenta: 'Agenda',
        titulo: 'Baño y corte · viernes',
        resumo: 'Viernes: 11 mascotas, 3 recogidas',
        itens: [
          {
            hora: '09:00',
            texto: 'Copito · caniche',
            detalhe: 'Corte · recogida',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmado',
              },
            ],
          },
          {
            hora: '10:00',
            texto: 'Thor · golden',
            detalhe: 'Baño e hidratación',
          },
          {
            hora: '11:00',
            texto: 'Miel · shih tzu',
            detalhe: 'Corte higiénico',
          },
          {
            hora: '14:00',
            texto: 'Bob · mestizo',
            detalhe: 'Baño · recogida',
          },
        ],
      },
      aviso: {
        quem: 'Conductor',
        texto:
          'Viernes, 8:30 h: recoger a Copito en el centro para el baño y corte de las 9 h.',
        noPasso: 3,
      },
    },
    // FOTO (passeio-de-barco.webp): convés de um veleiro navegando ao pôr do sol, com a vela aberta. Sem pessoas; quem escreve é a cliente.
    // Foto de Marc Wieland (Unsplash, licença gratuita da Unsplash).
    {
      id: 'passeio-de-barco',
      foto: '/vitrine/passeio-de-barco.webp',
      legenda: 'Cubierta de un velero navegando al atardecer.',
      icone: '⛵',
      nome: 'Paseos en barco',
      resumo:
        'La familia reserva el paseo en velero al atardecer por WhatsApp y pregunta por chalecos para niños; el capitán ve quién embarca.',
      tela: 'celular',
      rotuloTela: 'Veleros Mar Azul',
      conversa: [
        {
          de: 'cliente',
          texto:
            '¡Hola! ¿Hay paseo en barco mañana para 4? Somos 2 adultos y 2 niños.',
        },
        {
          de: 'bot',
          texto:
            '¡Hola! ⛵ ¡Sí! Mañana el velero sale dos veces: [[9 h · islas y snorkel]] [[17 h · atardecer]]',
        },
        {
          de: 'cliente',
          texto: '¡El del atardecer! ¿Tienen chalecos para niños?',
        },
        {
          de: 'bot',
          texto:
            'Sí, de todas las tallas ✅ Reservado: mañana a las 17 h, 2 adultos y 2 niños, con chalecos infantiles. Embarque en el muelle central, 20 minutos antes. [[Cómo llegar]] [[Qué llevar]]',
        },
      ],
      suite: {
        ferramenta: 'Reservas',
        titulo: 'Embarques · mañana',
        resumo: 'Mañana: 26 de 30 plazas',
        itens: [
          {
            hora: '09:00',
            texto: 'Islas y snorkel · 12',
            detalhe: 'Muelle central',
          },
          {
            hora: '13:00',
            texto: 'Playas vírgenes · 8',
            detalhe: 'Con almuerzo',
          },
          {
            hora: '17:00',
            texto: 'Júlia y familia · 4',
            detalhe: '2 niños · chalecos',
            noPasso: 3,
            estados: [
              {
                noPasso: 3,
                rotulo: 'Confirmada',
              },
            ],
          },
          {
            hora: '17:00',
            texto: 'Grupo Souza · 6',
            detalhe: 'Atardecer',
          },
        ],
      },
      aviso: {
        quem: 'Capitán',
        texto:
          'Mañana, 17 h: Júlia embarca con su familia al atardecer. Son 2 niños; separar chalecos infantiles.',
        noPasso: 3,
      },
    },
  ],
})
