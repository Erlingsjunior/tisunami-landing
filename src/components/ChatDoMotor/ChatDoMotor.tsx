import { useEffect } from 'react'
import { BOTAI_API } from '@/services/botai'

/**
 * Chat de atendimento do site vindo do MOTOR do BotAí (a mesma Marina que
 * atende no WhatsApp e em qualquer cliente). O site só carrega o widget de
 * uma linha; janela, tema vidro, respostas clicáveis e reações vêm do motor.
 *
 * Substitui o ChatFlutuante (janela própria do site), que ficou comentado
 * em src/routes/__root.tsx.
 */
export function ChatDoMotor() {
  useEffect(() => {
    if (document.getElementById('botai-widget')) return
    const script = document.createElement('script')
    script.id = 'botai-widget'
    script.src = `${BOTAI_API}/widget.js`
    script.async = true
    script.dataset.bot = 'tisunami'
    script.dataset.cor = '#2ff0de'
    script.dataset.tema = 'vidro'
    document.body.appendChild(script)
  }, [])

  return null
}
