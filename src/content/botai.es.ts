import { ABRE_CONTATO } from '@/content/atalhos'
import { chamadaDoBoraiConteudoEs } from '@/content/borai'
import { janelaDeContatoConteudoEs } from '@/content/contatoDoBotai'
import { especialistaConteudoEs } from '@/content/especialista'
import { seletorDeIdioma } from '@/content/idiomas'
import { planosDoBotaiEs } from '@/content/planosDoBotai'
import { vitrineDeNegociosConteudoEs } from '@/content/vitrineDeNegocios'
import { botaiTemplateDataSchema } from '@/templates/BotaiTemplate/BotaiTemplate.schema'

/** Título y descripción de la página (cabecera del HTML). */
export const botaiSeoEs = {
  titulo: 'BotAí — Asistente de WhatsApp en minutos · T.I.Sunami',
  descricao:
    'Conversa con Dave y crea, en pocos minutos, un asistente de WhatsApp que atiende, resuelve dudas, informa precios y agenda citas. 7 días gratis. Un producto de T.I.Sunami.',
}

const negocios = [
  'Consultorio',
  'Pizzería',
  'Barbería',
  'Restaurante',
  'Salón de uñas',
  'Estudio de tatuajes',
  'Clínica',
  'Gimnasio',
  'Tienda de mascotas',
  'Tienda',
]

/** Página del BotAí en español. El mismo contrato de la versión en portugués; solo cambian las palabras. */
export const botaiConteudoEs = botaiTemplateDataSchema.parse({
  cabecalho: {
    marca: { sigla: 'T.I.', nome: 'Sunami', href: '/es' },
    inicio: 'inicio',
    acao: { rotulo: 'Crear mi asistente', href: '#criar' },
    entrar: { rotulo: 'Entrar', href: '/login' },
    idiomas: {
      rotulo: 'Idioma del sitio',
      opcoes: seletorDeIdioma('es', 'botai'),
    },
  },
  abas: {
    rotulo: 'Qué quieres probar',
    abas: [
      { id: 'dave', titulo: 'Crea tu asistente', apoio: 'Con Dave' },
      {
        id: 'especialista',
        titulo: 'Especialista Microsoft 365',
        apoio: 'Prueba gratis',
      },
    ],
  },
  dave: {
    pessoa: { rotulo: 'Hablar con una persona', href: ABRE_CONTATO },
    vitrine: vitrineDeNegociosConteudoEs,
    borai: chamadaDoBoraiConteudoEs,
    faixa: {
      rotulo: 'Negocios que ya pueden tener un asistente',
      itens: negocios,
    },
    hero: {
      selo: 'BotAí · IA que crea IAs',
      titulo: {
        antes: 'Pon un asistente',
        palavras: [
          { texto: 'en tu pizzería' },
          { texto: 'en tu posada' },
          { texto: 'en tu salón' },
          { texto: 'en tu hotel' },
          { texto: 'en tu barbería' },
          { texto: 'en tu escuela de surf' },
          { texto: 'en tu restaurante' },
          { texto: 'en tu clase de yoga' },
          { texto: 'en tu estudio' },
          { texto: 'en tu spa' },
          { texto: 'en tu clínica' },
          { texto: 'en tu estudio de pilates' },
          { texto: 'en tu consultorio' },
          { texto: 'en tu tienda de mascotas' },
          { texto: 'en tu panadería' },
          { texto: 'en tu escuela de idiomas' },
          { texto: 'en tu gimnasio' },
          { texto: 'en tus paseos en barco' },
          { texto: 'en tu tienda' },
          { texto: 'en tu clínica estética' },
        ],
      },
      apoio:
        'Conversa con Dave unos minutos y tu negocio gana un asistente de WhatsApp a la medida: atiende las 24 horas, resuelve dudas, informa precios y agenda, con la voz de tu marca y sin inventar nada.',
      acoes: [
        { rotulo: 'Crear mi asistente gratis', href: '#criar' },
        { rotulo: 'Cómo funciona', href: '#como-funciona', variante: 'vidro' },
      ],
      garantias: [
        '7 días gratis, sin tarjeta',
        'Listo en minutos',
        'No inventa precios ni horarios',
      ],
      tela: {
        descricao:
          'Ejemplo de conversación: una clienta pide hora en el WhatsApp de la barbería y el asistente muestra los horarios libres y agenda.',
        canais: [
          { nome: 'WhatsApp', ativo: true },
          { nome: 'Agenda' },
          { nome: 'Clientes' },
          { nome: 'Artículos' },
        ],
        titulo: 'Barbería de Zé',
        status: 'asistente · responde al instante',
        campo: 'Mensaje',
        falas: [
          {
            de: 'pessoa',
            autor: 'Carla · clienta',
            texto: '¡Hola! ¿Tienen hora mañana por la mañana para un corte?',
          },
          {
            de: 'especialista',
            autor: 'Asistente',
            texto: '¡Sí! Mañana por la mañana están libres:',
            passos: ['9:00 con Léo', '10:30 con Bia', '11:00 con Léo'],
          },
          {
            de: 'pessoa',
            autor: 'Carla · clienta',
            texto: 'A las 10:30 con Bia, por favor.',
          },
          {
            de: 'especialista',
            autor: 'Asistente',
            texto:
              '¡Agendado! Corte con Bia, mañana a las 10:30. ¡Hasta entonces!',
          },
        ],
      },
      // Una conversación por negocio del título (mismo orden); null = la pantalla de arriba.
      telas: [
        {
          descricao:
            'Ejemplo de conversación: un cliente pide una pizza mitad y mitad en el WhatsApp de la pizzería y el asistente anota el pedido a domicilio.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Pedidos' },
            { nome: 'Menú' },
            { nome: 'Clientes' },
          ],
          titulo: 'Pizzería Bella Massa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Rafael · cliente',
              texto:
                '¡Buenas noches! ¿Tienen pizza mitad pepperoni, mitad margarita?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Claro! Mitad y mitad queda así:',
              passos: ['Mediana · R$ 48', 'Grande · R$ 62', 'Familiar · R$ 74'],
            },
            {
              de: 'pessoa',
              autor: 'Rafael · cliente',
              texto: 'Grande, para entregar en el centro.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Anotado! Tu pedido ya está en el horno. Llega en unos 40 minutos.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una pareja reserva una habitación con vista al mar en el WhatsApp de la posada y pregunta si puede llevar a su perrita.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Habitaciones' },
            { nome: 'Huéspedes' },
          ],
          titulo: 'Posada Maré Mansa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Ana · huésped',
              texto:
                '¡Hola! ¿Tienen habitación con vista al mar para el feriado? Somos una pareja.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! De viernes a lunes, con terraza:',
              passos: [
                'Terraza con hamaca',
                'Terraza en planta baja',
                'Suite con bañera',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Ana · huésped',
              texto: '¡Terraza con hamaca! ¿Puedo llevar a mi perrita?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Claro! Reservado: terraza con hamaca, de viernes a lunes, con mascota. Check-in desde las 14:00.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una clienta pide hora para un alisado en el WhatsApp del salón y el asistente la agenda con la profesional.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Clientes' },
            { nome: 'Servicios' },
          ],
          titulo: 'Salón de Rê',
          falas: [
            {
              de: 'pessoa',
              autor: 'Juliana · clienta',
              texto: '¡Hola! ¿Hacen alisado el sábado?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! El sábado están libres:',
              passos: ['9:00 con Rê', '13:00 con Paty', '15:30 con Rê'],
            },
            {
              de: 'pessoa',
              autor: 'Juliana · clienta',
              texto: 'A las 13:00 con Paty, por favor.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Agendado! Alisado con Paty, el sábado a las 13:00. Te lo recuerdo el viernes.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una huésped reserva una habitación doble en el WhatsApp del hotel, avisa que llega tarde y pregunta por el estacionamiento.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Habitaciones' },
            { nome: 'Huéspedes' },
          ],
          titulo: 'Hotel Jardim Secreto',
          falas: [
            {
              de: 'pessoa',
              autor: 'Renata · huésped',
              texto:
                '¡Buenas tardes! ¿Tienen habitación doble para el jueves? Llego como a las 23:00.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Jueves, 1 noche, con desayuno:',
              passos: [
                'Doble del jardín · R$ 420',
                'Doble con terraza · R$ 470',
                'Doble superior · R$ 510',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Renata · huésped',
              texto: 'Doble del jardín. ¿Tienen estacionamiento?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Sí, y es gratis! Reservado: jueves, llegada a las 23:00. Tu lugar en el garaje ya queda apartado.',
            },
          ],
        },
        null,
        {
          descricao:
            'Ejemplo de conversación: un alumno pide clase de surf para principiantes en el WhatsApp de la escuela y el asistente la agenda, con tabla y traje incluidos.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alumnos' },
            { nome: 'Tablas' },
          ],
          titulo: 'Escuela de Surf Onda Boa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Lucas · alumno',
              texto: '¿Hay clase para principiantes el sábado por la mañana?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Sí! Tabla y traje de neopreno incluidos, y la marea va a estar buena:',
              passos: [
                '7:00 · grupo principiante',
                '8:30 · grupo principiante',
                '10:00 · clase particular',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Lucas · alumno',
              texto: '¡A las 8:30! ¿Tengo que llevar algo?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Agendado! Sábado a las 8:30. Trae solo protector solar y toalla, lo demás corre por nuestra cuenta.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: un cliente reserva mesa para seis personas en el WhatsApp del restaurante.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Menú' },
            { nome: 'Clientes' },
          ],
          titulo: 'Restaurante Sabor da Casa',
          falas: [
            {
              de: 'pessoa',
              autor: 'Marcos · cliente',
              texto:
                '¿Puedo reservar mesa para 6 personas el viernes por la noche?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Claro! El viernes tenemos mesa para 6 a las:',
              passos: ['19:30', '20:00', '21:00'],
            },
            {
              de: 'pessoa',
              autor: 'Marcos · cliente',
              texto: 'A las 20:00, a nombre de Marcos.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Reservado! Mesa para 6, el viernes a las 20:00. ¿Quieres que te envíe el menú?',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una alumna pide una clase de prueba en el WhatsApp del espacio de yoga y el asistente la agenda en el grupo adecuado.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alumnos' },
            { nome: 'Planes' },
          ],
          titulo: 'Espacio Yoga Raiz',
          falas: [
            {
              de: 'pessoa',
              autor: 'Helena · alumna',
              texto: '¡Hola! ¿Puedo tomar una clase de prueba de yoga?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Claro, es gratis! Los grupos de esta semana:',
              passos: [
                'Martes 7:00 · hatha',
                'Miércoles 19:00 · principiantes',
                'Sábado 9:00 · vinyasa',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Helena · alumna',
              texto: 'El miércoles a las 19:00. ¿Tengo que llevar esterilla?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Agendado! Miércoles a las 19:00. Tenemos esterillas para prestar, pero si tienes la tuya, tráela.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una persona agenda una clase de prueba de pilates en el WhatsApp del estudio.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alumnos' },
            { nome: 'Planes' },
          ],
          titulo: 'Estudio Movimento',
          falas: [
            {
              de: 'pessoa',
              autor: 'Paula · clienta',
              texto: '¡Hola! Quería tomar una clase de prueba de pilates.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Qué bien! La primera clase es gratis. Esta semana:',
              passos: [
                'Martes a las 7:00',
                'Miércoles a las 18:00',
                'Viernes a las 12:00',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Paula · clienta',
              texto: 'El miércoles a las 18:00.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Listo! Miércoles a las 18:00. Ven con ropa cómoda.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: un cliente compra un día de spa para pareja como regalo en el WhatsApp del spa y recibe la tarjeta de regalo.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Paquetes' },
            { nome: 'Tarjetas regalo' },
          ],
          titulo: 'Spa Águas Claras',
          falas: [
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto:
                '¡Hola! ¿Hacen masajes para parejas? Es un regalo de cumpleaños.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Para parejas tenemos:',
              passos: [
                'Masaje relajante · 60 min',
                'Día de spa · 4 horas',
                'Tarjeta de regalo',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto: 'El día de spa, en tarjeta de regalo, para el sábado.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Hecho! Tarjeta de regalo del día de spa para pareja, el sábado. Te la envío aquí para que la entregues.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: un paciente pregunta por su seguro médico y agenda una consulta en el WhatsApp de la clínica.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Pacientes' },
            { nome: 'Seguros' },
          ],
          titulo: 'Clínica Bem Viver',
          falas: [
            {
              de: 'pessoa',
              autor: 'Roberto · cliente',
              texto: '¿Atienden con mi seguro médico en dermatología?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Próximos horarios con la Dra. Lúcia:',
              passos: [
                'Lunes a las 14:00',
                'Martes a las 9:00',
                'Jueves a las 16:00',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Roberto · cliente',
              texto: 'El martes a las 9:00.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Consulta agendada! Martes a las 9:00 con la Dra. Lúcia. Trae tu credencial del seguro.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una alumna con dolor de espalda pide pilates por la noche en el WhatsApp del estudio y agenda una clase de prueba.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alumnos' },
            { nome: 'Planes' },
          ],
          titulo: 'Estudio Pilates Equilíbrio',
          falas: [
            {
              de: 'pessoa',
              autor: 'Sônia · alumna',
              texto:
                '¡Buenas tardes! ¿Hay pilates por la noche? Tengo dolor de espalda.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Sí! Los grupos de la noche tienen como máximo 3 alumnos:',
              passos: [
                'Lun y mié · 18:00',
                'Mar y jue · 19:00',
                'Lun y mié · 20:00',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Sônia · alumna',
              texto:
                'Martes y jueves a las 19:00. ¿Puedo tomar una clase antes?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Claro! Clase de prueba el martes a las 19:00. La profesora ya sabe lo de tu espalda.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una paciente con dolor de muelas pide un hueco en el WhatsApp del consultorio.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Pacientes' },
            { nome: 'Tratamientos' },
          ],
          titulo: 'Consultorio Sorriso',
          falas: [
            {
              de: 'pessoa',
              autor: 'Fernanda · clienta',
              texto: 'Tengo dolor de muelas. ¿Hay un hueco hoy?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Lo siento mucho! Hoy todavía tenemos:',
              passos: [
                '16:00 con el Dr. André',
                '17:30 con el Dr. André',
                '18:00 con la Dra. Carla',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Fernanda · clienta',
              texto: 'A las 16:00, por favor.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                'Cita confirmada a las 16:00. Si empeora, llama a la recepción.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una clienta agenda baño y peluquería con recogida en casa en el WhatsApp de la tienda de mascotas.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Mascotas' },
            { nome: 'Productos' },
          ],
          titulo: 'Tienda de Mascotas Patinhas',
          falas: [
            {
              de: 'pessoa',
              autor: 'Fernanda · clienta',
              texto: '¡Hola! ¿Hay baño y corte el viernes? Es un shih-tzu.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! El viernes están libres:',
              passos: [
                '9:00 · baño y corte',
                '11:00 · baño y corte',
                '14:00 · solo baño',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Fernanda · clienta',
              texto: '¡A las 9:00! ¿Lo recogen en casa?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Sí! Viernes a las 9:00, baño y corte con recogida y entrega. Te mandamos una foto cuando esté listo.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una clienta encarga una torta de cumpleaños en el WhatsApp de la panadería.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Encargos' },
            { nome: 'Productos' },
            { nome: 'Clientes' },
          ],
          titulo: 'Panadería Pão Quente',
          falas: [
            {
              de: 'pessoa',
              autor: 'Sônia · clienta',
              texto:
                '¿Hacen tortas de cumpleaños para el sábado? Unas 30 porciones.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Para 30 porciones tenemos:',
              passos: [
                'Chocolate con fresa · R$ 140',
                'Chocolate con coco · R$ 130',
                'Crema de leche con fresa · R$ 150',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Sônia · clienta',
              texto: '¡Crema de leche con fresa!',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Encargo anotado! Estará lista el sábado a las 10:00. ¿Quieres una frase en la torta?',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: un alumno busca inglés para principiantes por la noche en el WhatsApp de la escuela y agenda la prueba de nivel.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Alumnos' },
            { nome: 'Grupos' },
          ],
          titulo: 'Escuela de Idiomas Mundo Fala',
          falas: [
            {
              de: 'pessoa',
              autor: 'Pedro · alumno',
              texto: '¡Hola! ¿Tienen inglés para principiantes por la noche?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Los grupos nuevos empiezan en marzo:',
              passos: [
                'Lun y mié · 19:00',
                'Mar y jue · 19:00',
                'Sábado · 9:00',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Pedro · alumno',
              texto: 'Martes y jueves. ¿Puedo hacer una prueba de nivel antes?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Claro! Prueba de nivel agendada para el martes a las 18:30, antes de la clase. Dura unos 20 minutos.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una persona pregunta por los planes y elige uno en el WhatsApp del gimnasio.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Inscripciones' },
            { nome: 'Planes' },
            { nome: 'Alumnos' },
          ],
          titulo: 'Gimnasio Força Total',
          falas: [
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto:
                '¿Cuánto cuesta la mensualidad? Quiero entrenar por la noche.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: 'Todos los planes valen para la noche:',
              passos: [
                'Mensual · R$ 119',
                'Trimestral · R$ 99 al mes',
                'Anual · R$ 89 al mes',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Diego · cliente',
              texto: 'Quiero el trimestral.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Genial! Te espero en la recepción para la inscripción. Ya puedes entrenar mañana.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una clienta reserva un paseo en barco para 4 personas por WhatsApp y pregunta por el chaleco para niños.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Reservas' },
            { nome: 'Paseos' },
            { nome: 'Clientes' },
          ],
          titulo: 'Paseos Mar Azul',
          falas: [
            {
              de: 'pessoa',
              autor: 'Júlia · clienta',
              texto: '¡Hola! ¿Hay paseo en barco mañana para 4 personas?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Mañana salen:',
              passos: [
                '9:00 · islas y buceo',
                '13:00 · playas desiertas',
                '17:00 · atardecer',
              ],
            },
            {
              de: 'pessoa',
              autor: 'Júlia · clienta',
              texto: '¡El del atardecer! ¿Tienen chaleco para niños?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Sí! Reservado: mañana a las 17:00, 4 personas, con chaleco infantil. Salida desde el muelle central.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una clienta pregunta por un vestido y pide que se lo aparten en el WhatsApp de la tienda.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Pedidos' },
            { nome: 'Productos' },
            { nome: 'Clientes' },
          ],
          titulo: 'Tienda Moda Viva',
          falas: [
            {
              de: 'pessoa',
              autor: 'Bianca · clienta',
              texto: '¿Tienen el vestido floral de Instagram en talla M?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: '¡Sí! Cuesta R$ 159 y, en M, tenemos:',
              passos: ['Azul', 'Rosa', 'Verde'],
            },
            {
              de: 'pessoa',
              autor: 'Bianca · clienta',
              texto: 'Quiero el rosa. ¿Puedo recogerlo mañana?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Apartado a tu nombre! Puedes recogerlo mañana, a partir de las 9:00.',
            },
          ],
        },
        {
          descricao:
            'Ejemplo de conversación: una clienta pregunta el precio de la limpieza facial en el WhatsApp de la clínica estética y agenda la hora.',
          canais: [
            { nome: 'WhatsApp', ativo: true },
            { nome: 'Agenda' },
            { nome: 'Clientes' },
            { nome: 'Tratamientos' },
          ],
          titulo: 'Clínica Pele Leve',
          falas: [
            {
              de: 'pessoa',
              autor: 'Camila · clienta',
              texto:
                '¡Hola! ¿Cuánto cuesta la limpieza facial? ¿Hay hora esta semana?',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto: 'Cuesta R$ 180. Esta semana están libres:',
              passos: ['Miércoles · 10:00', 'Jueves · 15:00', 'Sábado · 9:00'],
            },
            {
              de: 'pessoa',
              autor: 'Camila · clienta',
              texto: 'El jueves a las 15:00, por favor.',
            },
            {
              de: 'especialista',
              autor: 'Asistente',
              texto:
                '¡Agendado! Limpieza facial el jueves a las 15:00. Si puedes, ven sin maquillaje.',
            },
          ],
        },
      ],
    },
    passos: {
      id: 'como-funciona',
      selo: 'Cómo funciona',
      titulo: 'De la charla al asistente en línea',
      formato: 'passos',
      itens: [
        {
          titulo: 'Cuéntanos sobre el negocio',
          descricao:
            'El nombre de la empresa, lo que más te complica la atención y el WhatsApp en el que el asistente va a atender.',
          detalhe:
            'Todo pasa aquí, en el chat del sitio, en pocos minutos y sin formularios largos. Tú lo cuentas a tu manera; Dave lo ordena.',
        },
        {
          titulo: 'Dave te entrevista',
          descricao:
            'Una charla informal: servicios, precios, horarios, equipo, reglas y preguntas frecuentes. ¿Tienes muchos productos? Envía la planilla.',
          detalhe:
            'Pregunta una cosa a la vez y solo lo que importa para tu rubro: una barbería habla de horarios y profesionales; una pizzería, de menú, tamaños y entregas.',
        },
        {
          titulo: 'Pruébalo antes que nadie',
          descricao:
            'El asistente pasa nuestra prueba de calidad y después la tuya: conversa con él como si fueras un cliente.',
          detalhe:
            'Antes de llegar a ti, pasa por nuestra prueba de calidad. Después es tu turno: pregunta un precio, pide una hora, intenta confundirlo. ¿Algo fuera de lugar? Díselo a Dave antes de activarlo.',
        },
        {
          titulo: 'Lo apruebas, se activa',
          descricao:
            '7 días gratis, sin tarjeta. ¿Te gustó? Sigues pagando con PIX. ¿No te gustó? Simplemente no pagas.',
          detalhe:
            'El asistente empieza a atender en el WhatsApp que indicaste. Después de los 7 días gratis, el pago es con PIX aquí en el sitio. Para cancelar, basta con no pagar el próximo PIX, sin multa.',
        },
      ],
    },
    criador: {
      id: 'criar',
      selo: 'En vivo',
      titulo: 'Crea el tuyo ahora',
      descricao:
        'Esto no es una demostración grabada: el Dave de verdad va a conversar contigo.',
      campos: {
        empresa: {
          rotulo: 'Nombre de la empresa',
          dica: 'Barbería de Zé',
          ok: '¡Gran nombre!',
          confira:
            'Escribe el nombre de tu negocio tal como lo conocen tus clientes.',
        },
        whatsapp: {
          rotulo: 'WhatsApp de atención',
          dica: '(11) 98888-7777',
          ok: 'WhatsApp correcto',
          confira:
            'Revisa el código de área y el número, por ejemplo (11) 98888-7777.',
        },
        dificuldades: {
          rotulo: '¿Qué es lo que más te complica la atención hoy?',
          dica: 'Ej.: tardo en responder y pierdo clientes; todos preguntan precio y horario...',
          ok: 'Eso ayuda a Dave a acertar a la primera.',
        },
      },
      confianca: {
        frases: [
          'Gratis para probar, sin tarjeta',
          'En minutos el asistente está listo',
          'Apruebas todo antes de que salga al aire',
          'Tus datos son tuyos (LGPD de Brasil)',
        ],
        passosTitulo: 'Después de hacer clic',
        passos: [
          'Conversas con Dave',
          'Pruebas el asistente aquí mismo',
          'Lo apruebas, y empieza a atender',
        ],
      },
      previa: {
        rotulo: 'Asistente',
        semNome: 'tu empresa',
        saudacao:
          '¡Hola! Soy el asistente de {empresa}. ¿En qué te puedo ayudar?',
      },
      acaoIniciar: 'Empezar con Dave',
      conversa: {
        titulo: 'Dave · BotAí',
        dica: 'Responde a tu manera...',
        enviar: 'Enviar',
        pensando: 'Dave está pensando...',
        progresso: 'Registro',
      },
      planilha: {
        titulo: '¿Tienes muchos artículos?',
        descricao:
          'Descarga el modelo de tu rubro, complétalo en Excel o Google Sheets, guárdalo como CSV y envíalo. Dave lo revisa línea por línea y te avisa qué corregir.',
        baixar: 'Descargar modelo',
        enviar: 'Enviar planilla',
      },
      testDrive: {
        titulo: 'Prueba de manejo',
        descricao:
          'Este es tu asistente. Conversa como si fueras uno de tus clientes: pregunta precios, intenta agendar.',
        dica: 'Ej.: ¿cuánto cuesta? ¿hay hora el sábado?',
        aprovar: 'Aprobar',
      },
      ativo: {
        titulo: 'Asistente aprobado',
        pagar: 'Pagar con PIX',
        avisoTeste:
          'Modo de prueba: el pago es simulado y no se cobra ningún valor.',
      },
      foraDoAr: {
        titulo: 'La demostración en vivo está apagada ahora',
        descricao:
          'El motor del BotAí está en mantenimiento en este momento. Déjanos tu contacto y te llamamos para crear tu asistente.',
        acao: { rotulo: 'Hablar con T.I.Sunami', href: ABRE_CONTATO },
      },
      recomecar: 'Empezar de nuevo',
    },
    recursos: {
      id: 'o-que-faz',
      selo: 'Lo que hace el asistente',
      titulo: 'Una atención que no inventa',
      rotuloExemplo: 'En la práctica',
      formato: 'grade',
      itens: [
        {
          titulo: 'Atiende y agenda',
          descricao:
            'Responde al instante, pregunta una cosa a la vez y agenda la hora sin choques en la agenda.',
          detalhe:
            'Conversa como alguien de la recepción: pregunta el servicio, el día y el profesional, uno a la vez, y solo ofrece horarios que están libres de verdad.',
          exemplo:
            '“¿Hay hora el sábado por la mañana?” Muestra los horarios libres y confirma el elegido.',
        },
        {
          titulo: 'Solo dice la verdad',
          descricao:
            'Precios, servicios, horarios y descuentos salen de tu registro. Cada respuesta se revisa antes de llegar al cliente.',
          detalhe:
            'Todo lo que dice sale de lo que registraste, y cada respuesta se revisa antes de ir al cliente. Si la información no existe, dice que no la tiene, en lugar de inventar.',
          exemplo:
            '¿Preguntaron por un servicio que no ofreces? Avisa que no está en la lista y muestra lo que sí hay.',
        },
        {
          titulo: 'Vende tu catálogo',
          descricao:
            'Productos, menú con tamaños, procedimientos: todo sale de tu planilla, con el precio correcto.',
          detalhe:
            'Envía la planilla de productos, menú o procedimientos. Tamaños, sabores y precios entran tal cual, y el cliente siempre recibe el valor correcto.',
          exemplo:
            '“¿Cuánto cuesta la pizza grande de pepperoni?” El precio sale de tu planilla, en el tamaño correcto.',
        },
        {
          titulo: 'Te llama cuando hace falta',
          descricao:
            '¿El cliente pidió hablar con una persona? Recibes un resumen listo en WhatsApp y tomas la conversación.',
          detalhe:
            'Si el cliente pide una persona o el tema se sale de tu registro, recibes en WhatsApp un resumen de la conversación y los datos del cliente. El asistente se queda en silencio mientras respondes.',
        },
        {
          titulo: 'Enfocado en tu negocio',
          descricao:
            'No sirve de IA gratis: los pedidos fuera de tema se rechazan con educación.',
          detalhe:
            'Está ahí para tu negocio. Pedidos de redacciones, tareas escolares o charlas fuera de tema se rechazan con educación, y la conversación vuelve a lo que el cliente necesita.',
        },
        {
          titulo: 'Con la voz de tu marca',
          descricao:
            'Formal, relajado, con o sin emoji: el asistente habla como tú elijas.',
          detalhe:
            'En la entrevista, Dave pregunta cómo hablas con tus clientes. Formal o relajado, con o sin emoji: el asistente mantiene ese tono en todas las respuestas.',
        },
      ],
    },
    suite: {
      id: 'suite',
      selo: 'Suite completa incluida',
      titulo: 'Todo tu negocio en un solo lugar',
      descricao:
        'Quien crea su asistente con Dave se lleva también la Suite de T.I.Sunami: las aplicaciones del día a día del negocio, con acceso para ti y para cada persona del equipo. El asistente lee todo de ahí antes de responder, así que nunca ofrece una hora ocupada ni un artículo agotado.',
      rotuloExemplo: 'En la práctica',
      formato: 'grade',
      itens: [
        {
          titulo: 'Agenda',
          descricao:
            'Un calendario de verdad, con una tarjeta para cada cliente agendado y la agenda de cada profesional.',
          detalhe:
            'Lo que el asistente agenda en WhatsApp aparece aquí al instante, con el profesional correcto. Tú también agendas, cambias y cancelas en la pantalla, y el asistente pasa a ofrecer solo lo que sigue libre.',
          exemplo:
            'La clienta agendó un peinado a las 15:00 por WhatsApp: su tarjeta aparece en la agenda de Rê, con nombre y teléfono.',
        },
        {
          titulo: 'Tareas del día',
          descricao:
            'Las citas de hoy ya se convierten en tareas, junto con las que anotes a mano.',
          detalhe:
            'Al abrir el día, la lista ya trae cada cita agendada como una tarea. Tú sumas las tuyas (llamar al proveedor, revisar la entrega) y vas marcando lo que quedó listo.',
          exemplo:
            '“10:00 corte de Marcos”, “14:00 entrega en el centro” y “pagar el gas” en la misma lista, en orden.',
        },
        {
          titulo: 'Clientes',
          descricao:
            'Un registro de clientes que se arma solo: quien llega por WhatsApp entra en la lista y tú recibes el aviso.',
          detalhe:
            'Trae la lista de clientes que ya tienes. Cuando llega alguien con un teléfono o correo que todavía no está, el asistente crea el registro y te avisa, sin duplicar a nadie.',
          exemplo:
            'Un cliente nuevo pidió una pizza: el nombre, el teléfono y la dirección de entrega ya quedan guardados para el próximo pedido.',
        },
        {
          titulo: 'Catálogo e inventario',
          descricao:
            'Servicios y productos con precio, descripción y cantidad. El asistente siempre vende de acuerdo con él.',
          detalhe:
            'Agrega, cambia o quita un artículo y el asistente empieza a hablar de eso al momento. Lo que se agotó no lo ofrece; muestra lo que hay.',
          exemplo:
            '¿Se agotó el vestido floral en M? El asistente avisa y ofrece las tallas que todavía quedan.',
        },
        {
          titulo: 'Caja del día',
          descricao:
            'Cuánto entró en citas y ventas, día a día, con aviso cuando un artículo necesita reposición.',
          detalhe:
            'La caja suma lo que se atendió y vendió en el día. Cuando un artículo se está acabando, recibes el aviso de reposición antes de perder una venta.',
          exemplo:
            'Al final del día: 18 citas, 7 productos vendidos y un aviso para reponer el champú.',
        },
        {
          titulo: 'Equipo',
          descricao:
            'Cada persona con su acceso, su agenda y solo lo que necesita ver.',
          detalhe:
            'Registra a quienes trabajan contigo. Cada uno entra con su propio acceso, ve su agenda y sus tareas, y recibe el aviso cuando un cliente agenda con él.',
          exemplo:
            'La clienta agendó con Carlos: el aviso le llega a él, y no a todo el equipo.',
        },
      ],
    },
    planos: planosDoBotaiEs,
    perguntas: {
      id: 'perguntas',
      selo: 'Dudas',
      titulo: 'Preguntas frecuentes',
      itens: [
        {
          pergunta: '¿Necesito tarjeta de crédito para probar?',
          resposta:
            'No. Son 7 días gratis. Después, si quieres continuar, el pago es con PIX, aquí en el sitio.',
        },
        {
          pergunta: '¿El asistente puede inventar un precio o un servicio?',
          resposta:
            'No. Solo dice lo que está en tu registro, y cada respuesta se revisa antes de salir. Si no sabe, dice que no tiene esa información.',
        },
        {
          pergunta: '¿Y si el cliente quiere hablar con una persona?',
          resposta:
            'El asistente te avisa al instante, con un resumen de la conversación y los datos del cliente, y se queda en silencio para que tomes el control.',
        },
        {
          pergunta: '¿Funciona para mi rubro?',
          resposta:
            'Barberías, salones, clínicas, consultorios, pizzerías, tiendas y mucho más. Dave adapta las preguntas a tu tipo de negocio.',
        },
        {
          pergunta: 'Mi empresa es grande. ¿Me sirve?',
          resposta:
            'Sí. En “Arma tu paquete” activas las piezas que necesitas, con atención VIP y soporte técnico. Los hoteles con más de 30 habitaciones tienen el paquete Hotel, a consultar, con integración con el sistema del hotel. A nadie se le corta el servicio por usarlo mucho: si pasas la franquicia, el asistente sigue atendiendo. La integración con otros sistemas se cotiza aparte.',
        },
        {
          pergunta: '¿Cuál es la diferencia entre los paquetes BotAí y Boraí?',
          resposta:
            'BotAí atiende a cualquier negocio y no cobra comisión. Boraí es para quien recibe viajeros (alojamiento, bares y restaurantes, paseos y tiendas): la mensualidad sale más barata y pagas comisión solo cuando el cliente llega por el código QR. El descuento vale mientras estés activo en Boraí. Los anfitriones de Airbnb empiezan gratis, con 5 huéspedes al mes.',
        },
        {
          pergunta: '¿Cómo cancelo?',
          resposta:
            'Basta con no pagar el próximo PIX. Sin multa y sin permanencia.',
        },
      ],
    },
    chamada: {
      id: 'comecar',
      selo: 'Empieza hoy',
      titulo: {
        antes: 'Empieza hoy: en pocos minutos ya',
        palavras: ['atiende', 'agenda', 'responde', 'confirma'],
        depois: 'en tu WhatsApp',
      },
      apoio:
        'Conversa con Dave unos minutos, prueba el asistente y apruébalo. Empieza a atender en tu WhatsApp, las 24 horas.',
      acao: {
        rotulo: 'Crear mi asistente gratis',
        href: '#criar',
      },
      chips: negocios,
      fotos: [
        { src: '/vitrine/barbearia.jpg', alt: 'Barbería' },
        { src: '/vitrine/pizzaria.jpg', alt: 'Pizzería' },
        { src: '/vitrine/consultorio.jpg', alt: 'Consultorio' },
        { src: '/vitrine/unhas.jpg', alt: 'Salón de uñas' },
        { src: '/vitrine/tatuador.jpg', alt: 'Estudio de tatuajes' },
        { src: '/vitrine/mesa.jpg', alt: 'Restaurante' },
      ],
      provas: [
        '7 días gratis, sin tarjeta',
        'Lo apruebas antes de que salga al aire',
        'Sin multa y sin permanencia',
      ],
    },
  },
  especialista: especialistaConteudoEs,
  contato: janelaDeContatoConteudoEs,
})
