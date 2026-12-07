import { janelaDeContatoDataSchema } from '@/components/JanelaDeContato/JanelaDeContato.schema'
import { ACRONSOFT } from '@/content/especialista'
import { homeConteudo } from '@/content/home'
import { homeConteudoEn } from '@/content/home.en'
import { homeConteudoEs } from '@/content/home.es'

// A janela "Falar com uma pessoa" do /botai: o mesmo formulário da seção
// Contato da home (campos, validação, frases de apoio e destino), com as
// opções de interesse do BotAí. A origem (aba) segue junto da mensagem.

/** Valor da origem em cada aba (vai no e-mail e escolhe a outra opção). */
export const ORIGEM_DO_CONTATO = {
  dave: 'BotAí',
  especialista: 'Especialista M365',
} as const

const formulario = (base: typeof homeConteudo.contato) => ({
  id: 'falar',
  opcional: base.opcional,
  acao: base.acao,
  falha: base.falha,
  erros: base.erros,
})

export const janelaDeContatoConteudo = janelaDeContatoDataSchema.parse({
  selo: 'Falar com uma pessoa',
  titulo: 'Conte pra gente o que você precisa',
  descricao:
    'Escreva em poucas linhas. Uma pessoa da T.I.Sunami lê e responde no seu e-mail, sem robô no meio.',
  fechar: 'Fechar',
  ou: 'ou',
  formulario: {
    ...formulario(homeConteudo.contato),
    campos: {
      ...homeConteudo.contato.campos,
      interesse: {
        ...homeConteudo.contato.campos.interesse,
        opcoes: [
          'Assistente de WhatsApp',
          'Suíte de aplicativos',
          'Especialista Microsoft 365',
          'Pacotes do Boraí',
          'Integração com sistemas',
        ],
      },
      mensagem: {
        rotulo: 'Sua mensagem',
        dica: 'Conte sobre o seu negócio e a sua dúvida',
      },
    },
    sucesso: {
      titulo: 'Mensagem enviada!',
      descricao:
        'Ela já está com a nossa equipe. A resposta chega no e-mail que você deixou.',
      acao: 'Escrever outra mensagem',
    },
  },
  outraOpcao: {
    [ORIGEM_DO_CONTATO.especialista]: {
      texto:
        'Prefere falar com quem atende o Especialista? Alguém da Acronsoft assume a conversa no chat, em horário comercial.',
      rotulo: 'Falar com a Acronsoft',
      href: ACRONSOFT,
    },
  },
})

export const janelaDeContatoConteudoEn = janelaDeContatoDataSchema.parse({
  selo: 'Talk to a person',
  titulo: 'Tell us what you need',
  descricao:
    'Write a few lines. A person from T.I.Sunami reads it and replies to your e-mail, no bot in between.',
  fechar: 'Close',
  ou: 'or',
  formulario: {
    ...formulario(homeConteudoEn.contato),
    campos: {
      ...homeConteudoEn.contato.campos,
      interesse: {
        ...homeConteudoEn.contato.campos.interesse,
        opcoes: [
          'WhatsApp assistant',
          'App Suite',
          'Microsoft 365 Specialist',
          'Boraí packages',
          'Systems integration',
        ],
      },
      mensagem: {
        rotulo: 'Your message',
        dica: 'Tell us about your business and your question',
      },
    },
    sucesso: {
      titulo: 'Message sent!',
      descricao:
        'It’s already with our team. The reply goes to the e-mail you left.',
      acao: 'Write another message',
    },
  },
  outraOpcao: {
    [ORIGEM_DO_CONTATO.especialista]: {
      texto:
        'Prefer to talk to the people behind the Specialist? Someone from Acronsoft takes over the chat during business hours (Brazil).',
      rotulo: 'Talk to Acronsoft',
      href: ACRONSOFT,
    },
  },
})

export const janelaDeContatoConteudoEs = janelaDeContatoDataSchema.parse({
  selo: 'Hablar con una persona',
  titulo: 'Cuéntanos qué necesitas',
  descricao:
    'Escribe unas líneas. Una persona de T.I.Sunami lo lee y responde a tu correo, sin robot en el medio.',
  fechar: 'Cerrar',
  ou: 'o',
  formulario: {
    ...formulario(homeConteudoEs.contato),
    campos: {
      ...homeConteudoEs.contato.campos,
      interesse: {
        ...homeConteudoEs.contato.campos.interesse,
        opcoes: [
          'Asistente de WhatsApp',
          'Suite de aplicaciones',
          'Especialista Microsoft 365',
          'Paquetes de Boraí',
          'Integración con sistemas',
        ],
      },
      mensagem: {
        rotulo: 'Tu mensaje',
        dica: 'Cuéntanos sobre tu negocio y tu duda',
      },
    },
    sucesso: {
      titulo: '¡Mensaje enviado!',
      descricao:
        'Ya está con nuestro equipo. La respuesta llega al correo que dejaste.',
      acao: 'Escribir otro mensaje',
    },
  },
  outraOpcao: {
    [ORIGEM_DO_CONTATO.especialista]: {
      texto:
        '¿Prefieres hablar con quien atiende al Especialista? Alguien de Acronsoft toma la conversación en el chat, en horario laboral (Brasil).',
      rotulo: 'Hablar con Acronsoft',
      href: ACRONSOFT,
    },
  },
})
