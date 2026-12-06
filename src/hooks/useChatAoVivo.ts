import { BOTAI_API } from '@/services/botai'

/**
 * Endereço da janela de chat de um agente no motor do BotAí
 * (a mesma página que o widget abre: /chat/<agente>?tema=...).
 */
export function useChatAoVivo(bot: string, tema = 'vidro') {
  const endereco = `${BOTAI_API}/chat/${encodeURIComponent(bot)}?tema=${encodeURIComponent(tema)}`
  return { endereco }
}
