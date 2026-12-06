import { useChatDoMotor } from '@/hooks/useChatDoMotor'

/**
 * Chat de atendimento do site vindo do MOTOR do BotAí (a mesma Marina que
 * atende no WhatsApp e em qualquer cliente). O site só carrega o widget de
 * uma linha; janela, tema vidro, respostas clicáveis e reações vêm do motor.
 * Nas páginas que já têm um chat próprio (/botai), ele fica escondido.
 *
 * Substitui o ChatFlutuante (janela própria do site), que ficou comentado
 * em src/routes/__root.tsx.
 */
export function ChatDoMotor() {
  useChatDoMotor({ bot: 'tisunami', cor: '#2ff0de', tema: 'vidro' })
  return null
}
