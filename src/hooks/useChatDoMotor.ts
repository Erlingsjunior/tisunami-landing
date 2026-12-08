import { useRouterState } from '@tanstack/react-router'
import { useEffect } from 'react'
import { BOTAI_API } from '@/services/botai'

/** Páginas que já têm um chat próprio na tela: o da Marina some ali para não confundir. */
export const PAGINAS_SEM_CHAT_DO_SITE = [
  '/botai',
  '/en/botai',
  '/es/botai',
  // a área do time tem a Maia, a Marina e o atendente da suíte nas abas
  '/login',
] as const

const naPagina = (caminho: string, pagina: string) =>
  caminho === pagina || caminho.startsWith(`${pagina}/`)

/**
 * Pensa o chat de atendimento do site (widget do motor do BotAí): carrega o
 * widget de uma linha e o esconde nas páginas que já têm outro chat na tela
 * (ex.: /botai, com a janela do Especialista). Fora delas, ele volta.
 */
export function useChatDoMotor({
  bot,
  cor,
  tema,
}: {
  bot: string
  cor: string
  tema: string
}) {
  const caminho = useRouterState({
    select: (estado) => estado.location.pathname,
  })
  const esconder = PAGINAS_SEM_CHAT_DO_SITE.some((pagina) =>
    naPagina(caminho, pagina),
  )

  useEffect(() => {
    // a marca no <html> esconde a janela e o botão do widget (regra em styles.css)
    document.documentElement.toggleAttribute('data-sem-chat-do-site', esconder)
    // quem chega direto numa página sem chat não baixa o widget à toa
    if (esconder || document.getElementById('botai-widget')) return
    const script = document.createElement('script')
    script.id = 'botai-widget'
    script.src = `${BOTAI_API}/widget.js`
    script.async = true
    script.dataset.bot = bot
    script.dataset.cor = cor
    script.dataset.tema = tema
    document.body.appendChild(script)
  }, [esconder, bot, cor, tema])
}
