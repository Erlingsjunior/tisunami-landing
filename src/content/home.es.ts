import { homeTemplateDataSchema } from '@/templates/HomeTemplate/HomeTemplate.schema'
import { homeConteudo as pt } from './home'
import { seletorDeIdioma } from './idiomas'

// Imagens, vídeo e símbolo são os mesmos da versão em português.
const [botai, karmika, tagged, borai, qiao] = pt.projetos.itens

/** Home en español. El mismo contrato de la versión en portugués; solo cambian las palabras. */
export const homeConteudoEs = homeTemplateDataSchema.parse({
  idioma: 'es',
  seo: {
    titulo:
      'T.I.Sunami | Consultoría de TI IA first: software, IA y design system',
    descricao:
      'Un tsunami de TI para tu empresa: activos de IA, transformación digital, design system y soluciones web y móviles, con un equipo pequeño y extremadamente veloz.',
  },
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '#topo' },
    inicio: 'inicio',
    selo: 'IA first',
    produtos: [{ rotulo: 'BotAí', href: '/es/botai' }],
    acao: { rotulo: 'Contacto', href: '#contato' },
    entrar: { rotulo: 'Entrar', href: '/login' },
    idiomas: { rotulo: 'Idioma del sitio', opcoes: seletorDeIdioma('es') },
  },
  hero: {
    selo: 'Consultoría de TI · IA first',
    titulo: [
      { texto: 'Una ola' },
      { texto: 'aplastante', destaque: true },
      { texto: 'de soluciones' },
      { texto: 'tecnológicas' },
    ],
    apoio:
      'Un flujo de cambio, información y tecnología que no se puede detener. Un equipo pequeño, extremadamente veloz, que construye activos de IA, productos web y móviles y design systems que llegan a producción.',
    acao: { rotulo: 'Sentir la ola', href: '#numeros' },
    manifesto: [
      { texto: 'Un flujo que' },
      { texto: 'no se puede', destaque: true },
      { texto: 'detener' },
    ],
    dicaRolagem: 'Desplázate para sentir la ola',
  },
  numeros: {
    id: 'numeros',
    selo: 'Pruebas, no promesas',
    titulo: 'Números que salieron de producción',
    descricao:
      'Cada número viene de un proyecto entregado. Déjalo girar, arrastra o haz clic en la tarjeta.',
    intervaloMs: 4200,
    itens: [
      {
        id: 'anos',
        valor: 10,
        unidade: 'años',
        rotulo: 'de software en producción',
        contexto:
          'Del primer commit al producto en el aire, usado por gente de verdad.',
        origem: 'Trayectoria',
      },
      {
        id: 'componentes',
        valor: 84,
        unidade: 'componentes',
        rotulo: 'complejos en 16 días',
        contexto:
          'Todo el design system de la plataforma +Unimed llevado a código, con la marca convertida en tokens.',
        origem: 'Récord',
      },
      {
        id: 'componentes-total',
        valor: 800,
        marcador: '+',
        unidade: 'componentes',
        rotulo: 'de design system ya entregados',
        contexto:
          'La suma de todos los design systems exitosos que hemos construido.',
        origem: 'Design system',
      },
      {
        id: 'design-systems',
        valor: 4,
        unidade: 'design systems',
        rotulo: 'construidos desde cero',
        contexto:
          'Portobello, Delta Energia, Bosch y Unimed: de la arquitectura base a la biblioteca de componentes.',
        origem: 'Design system',
      },
      {
        id: 'crm-energia',
        valor: 3,
        marcador: '+',
        unidade: 'años',
        rotulo: 'en el CRM del mercado libre de energía',
        contexto:
          'Web y móvil en paralelo, convirtiendo reglas de negocio pesadas en pantallas que el usuario entiende.',
        origem: 'Energía',
      },
      {
        id: 'produtos',
        valor: 4,
        unidade: 'productos',
        rotulo: 'propios, de la idea al código',
        contexto:
          'Tagged, plataforma cívica con IA; Boraí, red social de viajes con conserje; KARMIKA, MMORPG en tiempo real en el navegador; y PRUMO, gestión de obras desde la propia obra.',
        origem: 'Producto propio',
      },
    ],
    rotulos: {
      deck: 'Números de T.I.Sunami',
      anterior: 'Tarjeta anterior',
      proximo: 'Tarjeta siguiente',
      pausar: 'Pausar el giro de las tarjetas',
      retomar: 'Reanudar el giro de las tarjetas',
      irPara: 'Ir a la tarjeta',
    },
  },
  servicos: {
    id: 'servicos',
    selo: 'Qué hacemos',
    titulo: 'Seis frentes. Una sola ola.',
    descricao:
      'Del CRM al juego en el navegador: elige por dónde empieza la transformación.',
    rotulos: {
      dica: 'Desplázate sobre el panel destacado o usa las flechas',
      anterior: 'Servicio anterior',
      proximo: 'Servicio siguiente',
    },
    itens: [
      {
        id: 'web',
        titulo: 'Software web',
        chamada: 'La solución web que deseas, en el tiempo que necesitas.',
        descricao:
          'CRM, software de atención y de gestión para empresas de salud, hotelería, tecnología y de tu sector.',
        etiquetas: ['CRM', 'Atención', 'Gestión', 'Salud', 'Hotelería'],
      },
      {
        id: 'mobile',
        titulo: 'Software móvil',
        chamada: 'Tu idea de negocio móvil se hace realidad en nuestras manos.',
        descricao:
          'Aplicaciones para supermercados, compras, redes sociales y para el negocio que todavía estás diseñando. Así nació PRUMO, nuestra app de gestión de obras.',
        etiquetas: ['Supermercados', 'Compras', 'Redes sociales', 'PRUMO'],
      },
      {
        id: 'games',
        titulo: 'Games',
        chamada: 'Todo lo que tu juego necesita para salir del papel.',
        descricao:
          'Juegos que corren directo en el navegador, hechos con Three.js, con un equipo de diseño que crea y desarrolla los personajes.',
        etiquetas: ['Three.js', 'Corre en el navegador', 'Personajes'],
      },
      {
        id: 'chatbots',
        titulo: 'Chatbots',
        chamada: 'Atención con personalidad y calidad de verdad.',
        descricao:
          'Chatbots de calidad para la atención de tu negocio: responden con la voz de tu marca, no con respuestas de robot.',
        etiquetas: ['Atención automatizada', 'RAG', 'Voz de la marca'],
      },
      {
        id: 'transformacao',
        titulo: 'Transformación digital',
        chamada: 'Todo lo que necesitas para transformar tu empresa.',
        descricao:
          'Para empresas que necesitan adaptarse a esta nueva realidad: equipos con frontend, backend y P.O. trabajando al mismo ritmo.',
        etiquetas: ['Frontend', 'Backend', 'P.O.', 'Equipo completo'],
      },
      {
        id: 'design-system',
        titulo: 'Design system',
        chamada: 'De cero a producción, en sistemas complejos.',
        descricao:
          'Una herramienta web potente y duradera pide un design system eficiente, con calidad y fácil de mantener. Somos especialistas: ya entregamos design systems para varias empresas aliadas.',
        etiquetas: [
          'De cero a producción',
          'Fácil de mantener',
          '+800 componentes',
        ],
      },
    ],
  },
  iaFirst: {
    id: 'ia-first',
    selo: 'IA first',
    titulo: [
      { texto: 'IA con' },
      { texto: 'inteligencia real', destaque: true },
    ],
    descricao:
      'Usamos IA donde ella destaca: para ganar velocidad. Lo que va a producción es otra conversación.',
    etapas: [
      {
        id: 'ia',
        papel: 'IA',
        titulo: 'La IA acelera',
        descricao: 'Entra donde más rinde y nos da velocidad en:',
        itens: [
          'Creación de componentes',
          'Pruebas de concepto rápidas',
          'Código que no va a producción',
          'Tests',
        ],
      },
      {
        id: 'especialista',
        papel: 'Humano',
        titulo: 'El especialista reevalúa',
        descricao:
          'El código que va a producción siempre pasa por un proceso riguroso de reevaluación de nuestro equipo técnico, de nivel especialista.',
      },
      {
        id: 'producao',
        papel: 'Producción',
        titulo: 'Producción recibe',
        descricao: 'Solo llega aquí lo que pasó por la reevaluación.',
        destaque: true,
      },
    ],
    fecho: [
      { texto: 'Lo mejor de la IA' },
      { texto: 'con lo mejor del humano', destaque: true },
    ],
  },
  projetos: {
    id: 'projetos',
    selo: 'Hecho en casa',
    titulo: 'También construimos para nosotros',
    descricao:
      'Antes de llevar la ola a tu empresa, la probamos en nuestros propios productos.',
    itens: [
      {
        ...botai,
        tipo: 'Producto propio · IA que crea IAs',
        frase: 'Tu asistente virtual. Él agenda, tú atiendes.',
        descricao:
          'Dile lo que tu empresa necesita y él crea el chatbot a medida; el chat de este sitio está hecho con él. Nuevo: prueba gratis el Especialista en Microsoft 365 y Copilot, hecho con Acronsoft (en portugués).',
        etiquetas: [
          'Chatbot',
          'WhatsApp',
          'Microsoft 365',
          '7 días gratis',
          'Desde R$ 97',
        ],
        link: { rotulo: 'Conocer BotAí', href: '/es/botai', externo: false },
        conversa: [
          { de: 'cliente', texto: '¡Hola! ¿Hay hora para mañana?' },
          { de: 'assistente', texto: 'Sí: 10:00 o 15:30. ¿Cuál prefieres?' },
          { de: 'cliente', texto: 'A las 15:30, por favor.' },
          {
            de: 'assistente',
            texto: 'Agendado. Te espero mañana a las 15:30.',
          },
        ],
      },
      {
        ...karmika,
        tipo: 'Juego propio · MMORPG en el navegador',
        frase: 'El MMORPG donde cada elección vuelve a ti.',
        descricao:
          'Un mundo en tiempo real que corre directo en el navegador, con beta cerrada e inscripciones abiertas.',
        etiquetas: ['MMORPG', 'Tiempo real', 'Navegador'],
        link: { rotulo: 'Conocer KARMIKA', href: 'https://karmikaonline.com' },
        imagem: {
          src: '/projetos/karmika.webp',
          alt: 'Arte de KARMIKA: una villa medieval de madera y piedra con una fuente en el centro.',
        },
      },
      {
        ...tagged,
        tipo: 'Producto propio · Plataforma cívica con IA',
        frase: 'Tu indignación nunca tuvo adónde ir. Ahora sí.',
        descricao: 'Tu voz, nuestra fuerza, lo cambia todo.',
        etiquetas: ['App móvil', 'IA', 'Ciudadanía'],
        link: { rotulo: 'Conocer Tagged', href: 'https://apptagged.com' },
      },
      {
        ...borai,
        tipo: 'Producto propio · Red social de viajes',
        frase: 'Tu conserje personal de viaje, en el bolsillo.',
        descricao:
          'La red social de viajes solo para celular, con un conserje que conversa contigo y reserva en los lugares que usan BotAí. Forma un trío con Tagged y Blimey.',
        etiquetas: ['App móvil', 'Conserje con IA', 'En lanzamiento'],
        link: { rotulo: 'Conocer Boraí', href: 'https://appborai.com' },
        fraseQueGira: {
          antes: '¿Ya decidiste qué vas a',
          palavras: [
            'vivir',
            'conocer',
            'probar',
            'descubrir',
            'visitar',
            'sentir',
            'disfrutar',
            'reservar',
          ],
          depois: 'hoy?',
        },
        palco: {
          tela: '/borai/foto-1-inicio.webp',
          foto: {
            src: '/borai/hero-praia.webp',
            alt: 'Surfistas en la playa al final de la tarde',
          },
          avisos: [
            {
              titulo: 'Reserva confirmada',
              sub: 'mesa en la terraza · 20:00',
              tipo: 'certo',
            },
            {
              titulo: 'Surf Clube Cambuci Dourado',
              sub: 'Cananéia · mañana 7 h · 3 personas',
              tipo: 'mare',
            },
          ],
          pedido: {
            quem: 'Viajero · Cananéia',
            texto: 'Clase de surf mañana temprano, somos tres',
          },
        },
      },
      {
        ...qiao,
        tipo: 'Producto propio · Plataforma de ventas online',
        frase: 'El puente entre tu venta y tu cliente.',
        descricao:
          'Vende tu producto digital por internet sin montar una tienda. Lo registras, recibes un enlace y lo compartes donde quieras. El cliente paga con Pix o tarjeta y el archivo llega solo a su correo.',
        pontos: [
          {
            nome: 'Cobra',
            texto:
              'Pix y tarjeta, con el dinero directo en tu cuenta de Mercado Pago.',
          },
          {
            nome: 'Entrega',
            texto: 'El archivo sale en cuanto se confirma el pago.',
          },
          {
            nome: 'Avisa',
            texto: 'Un correo por cada venta y un resumen al día.',
          },
          {
            nome: 'Muestra',
            texto: 'Quién compró, de dónde vino, qué día y a qué hora.',
          },
        ],
        etiquetas: [
          'Pix y tarjeta',
          'Entrega automática',
          'Gráficos de venta',
          'Por invitación',
        ],
        link: { rotulo: 'Conocer QIAO', href: 'https://qiao.tisunami.com' },
      },
    ],
  },
  janelaIaFirst: {
    id: 'janela-ia-first',
    selo: 'IA first',
    titulo: 'IA con inteligencia real',
    paragrafos: [
      'Usamos IA donde ella destaca: velocidad en la creación de componentes, pruebas de concepto rápidas, generación de código que no va a producción y tests.',
      'El código que va a producción siempre pasa por un proceso riguroso de reevaluación de nuestro equipo técnico, de nivel especialista.',
      'Es la unión de lo mejor de la IA con lo mejor del humano.',
    ],
    acao: { rotulo: 'Ver cómo funciona', href: '#ia-first' },
    fechar: 'Cerrar',
  },
  faixa: {
    rotulo: 'Qué hacemos, en resumen',
    itens: [
      'Software web',
      'Software móvil',
      'Games',
      'Chatbots',
      'Transformación digital',
      'Design system',
      'IA first',
    ],
  },
  faq: {
    id: 'perguntas',
    selo: 'Preguntas frecuentes',
    titulo: 'Preguntas directas, respuestas directas',
    descricao: 'Lo que más nos preguntan antes de empezar un proyecto.',
    itens: [
      {
        pergunta: '¿Qué es T.I.Sunami?',
        resposta:
          'Una consultoría de TI IA first: un equipo pequeño y extremadamente veloz que construye software web y móvil, chatbots, juegos en el navegador y design systems, y conduce la transformación digital de empresas.',
      },
      {
        pergunta: '¿Qué significa ser IA first?',
        resposta:
          'Usamos IA donde más rinde: creación de componentes, pruebas de concepto rápidas, código que no va a producción y tests. Lo que va a producción siempre pasa por la reevaluación rigurosa de nuestro equipo técnico, de nivel especialista.',
      },
      {
        pergunta: '¿La IA escribe el código que va a producción?',
        resposta:
          'Acelera el camino, pero no decide sola. Todo el código de producción es reevaluado por especialistas antes de salir al aire.',
      },
      {
        pergunta: '¿Qué tipo de proyectos hacen?',
        resposta:
          'Seis frentes: software web (CRM, atención y gestión), software móvil, juegos que corren en el navegador con Three.js, chatbots con la voz de la marca, transformación digital con equipo completo y design system de cero a producción.',
      },
      {
        pergunta: '¿Cuánto tiempo lleva construir un design system?',
        resposta:
          'En el mercado, los números rondan los 2 años. En T.I.Sunami el tiempo es mucho menor: primero entendemos la regla de negocio y después aceleramos el paso en la creación de los componentes. Nuestra estimación ronda los 8 meses. Una referencia: llevamos a código los 84 componentes complejos de la plataforma +Unimed en 16 días.',
      },
      {
        pergunta: '¿Cuánto tiempo lleva hacer un juego?',
        resposta:
          'De cero a la pre-alfa, 6 meses, en tiempo acelerado de desarrollo.',
      },
      {
        pergunta: '¿Y mi CRM o mi solución web?',
        resposta: 'Nuestra estimación es de 1 año.',
      },
      {
        pergunta: '¿Por qué entregan en menos tiempo?',
        resposta:
          'Porque la idea de T.I.Sunami no es ganar más con proyectos largos: es hacer tu transformación digital rápido, para que tengas resultados rápido. Ninguna gran empresa enfrenta un solo problema tecnológico, y un servicio bien hecho nos garantiza todos los demás. Actuamos rápido y con calidad.',
      },
      {
        pergunta: '¿Tienen productos propios?',
        resposta:
          'Sí, cinco: QIAO, plataforma de ventas online con Pix, tarjeta y entrega automática; Tagged, plataforma cívica con IA; Boraí, red social de viajes con conserje; KARMIKA, MMORPG en tiempo real en el navegador; y PRUMO, gestión de obras desde la propia obra.',
      },
      {
        pergunta: '¿Cómo empieza un proyecto?',
        resposta:
          'Nos cuentas lo que necesitas por el formulario de contacto, lo leemos y respondemos a tu correo, y agendamos una conversación para diseñar la solución.',
      },
    ],
  },
  contato: {
    id: 'contato',
    selo: 'Contacto',
    titulo: [{ texto: 'Llama' }, { texto: 'a la ola', destaque: true }],
    descricao:
      'Cuenta en pocas líneas lo que tu empresa necesita. El mensaje llega directo a quien va a llevar el proyecto.',
    passos: [
      'Escribes lo que necesitas',
      'Lo leemos y respondemos a tu correo',
      'Agendamos una conversación para diseñar la solución',
    ],
    campos: {
      nome: { rotulo: 'Tu nombre', dica: 'Cómo te llamamos' },
      email: { rotulo: 'Tu correo', dica: 'tu@empresa.com' },
      empresa: { rotulo: 'Empresa', dica: 'Dónde trabajas' },
      interesse: {
        rotulo: 'Qué buscas',
        dica: 'opcional, marca los que quieras',
        opcoes: [
          'Software web',
          'Software móvil',
          'Games',
          'Chatbots',
          'Transformación digital',
          'Design system',
        ],
      },
      mensagem: {
        rotulo: 'Tu mensaje',
        dica: '¿Qué quieres construir o transformar?',
      },
    },
    opcional: 'opcional',
    acao: {
      rotulo: 'Enviar mensaje',
      enviando: 'Enviando…',
      aguarde: 'Enviando tu mensaje. No cierres ni actualices la página.',
      demora:
        'Seguimos enviando. Está tardando más de lo normal, solo un momento más.',
    },
    sucesso: {
      titulo: 'Mensaje en la corriente',
      descricao:
        'Recibimos lo que escribiste. La respuesta llega al correo que dejaste.',
      acao: 'Escribir otro mensaje',
    },
    falha:
      'No pudimos enviarlo ahora. Inténtalo de nuevo en un momento: lo que escribiste sigue ahí.',
    erros: {
      nomeCurto: 'Dinos cómo llamarte.',
      nomeLongo: 'Nombre demasiado largo.',
      emailInvalido: 'Revisa el correo: por ahí vamos a responder.',
      emailLongo: 'Correo demasiado largo.',
      empresaLonga: 'Nombre de empresa demasiado largo.',
      mensagemCurta: 'Cuenta un poco más: una o dos frases ya ayudan.',
      mensagemLonga:
        'Mensaje demasiado largo: resúmelo en hasta 4.000 caracteres.',
    },
  },
  rodape: {
    chamada: 'Un flujo que no se puede detener.',
    rotuloNavegacao: 'Secciones del sitio',
    links: [
      { rotulo: 'Qué hacemos', href: '#servicos' },
      { rotulo: 'Hecho en casa', href: '#projetos' },
      { rotulo: 'IA first', href: '#ia-first' },
      { rotulo: 'Preguntas', href: '#perguntas' },
      { rotulo: 'Contacto', href: '#contato' },
    ],
    marca: pt.rodape.marca,
    direitos: '© 2026 T.I.Sunami',
    dominio: { rotulo: 'tisunami.com', href: 'https://www.tisunami.com/es' },
    voltar: { rotulo: 'Volver al inicio', href: '#topo' },
  },
})
