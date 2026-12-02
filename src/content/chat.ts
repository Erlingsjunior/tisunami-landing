import { chatFlutuanteDataSchema } from '@/components/ChatFlutuante/ChatFlutuante.schema'

/** Atendimento do site da T.I.Sunami, feito com o BotAí (motor: clients/tisunami.json). */
export const chatConteudo = chatFlutuanteDataSchema.parse({
  clientId: 'tisunami',
  nome: 'Marina · T.I.Sunami',
  status: 'Responde em segundos',
  saudacao:
    'Oi! Sou a Marina, da T.I.Sunami 🌊 Me conta: o que você quer construir ou resolver?',
  abrir: 'Abrir o atendimento',
  fechar: 'Fechar o atendimento',
  dica: 'Escreva sua mensagem...',
  enviar: 'Enviar',
  digitando: [
    'Respondendo...',
    'Pensando...',
    'Matutando...',
    'Pegando a onda...',
    'Gastando uns tokens...',
    'Mergulhando no assunto...',
    'Consultando as marés...',
    'Remando até a resposta...',
  ],
  humano: 'Uma pessoa da nossa equipe vai continuar a conversa com você.',
  foraDoAr:
    'Nosso atendimento automático está fora do ar agora. Fale com a gente pelo formulário de contato no fim da página inicial.',
  assinatura: {
    texto: 'Atendimento feito com o BotAí · conheça',
    href: '/botai',
  },
})
