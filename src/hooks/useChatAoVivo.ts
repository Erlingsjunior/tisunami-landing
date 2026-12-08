import { useEffect, useState } from 'react'
import { BOTAI_API } from '@/services/botai'

/** Quanto esperar a resposta do motor antes de dar a janela como dormindo. */
const ESPERA = 10_000
/** Dormindo: tenta de novo sozinho a cada minuto (só com a aba à vista). */
const TENTA_DE_NOVO = 60_000

export type SituacaoDoChat = 'abrindo' | 'pronto' | 'dormindo'

/**
 * Janela de chat de um agente no motor do BotAí (/chat/<agente>?tema=...).
 * Antes de mostrar a janela, confere se o motor responde com a página do chat.
 * Se responder erro (ex.: "Chat web não habilitado"), cair ou demorar, a página
 * mostra uma frase gentil no lugar, nunca o texto cru do erro; e tenta de novo
 * sozinha até o motor acordar.
 */
export function useChatAoVivo(
  bot: string,
  tema = 'vidro',
  /** ex.: { acesso: 'time' } pede e-mail e senha antes (área do time) */
  extras: Record<string, string> = {},
) {
  const busca = new URLSearchParams({ tema, ...extras }).toString()
  const endereco = `${BOTAI_API}/chat/${encodeURIComponent(bot)}?${busca}`
  const [situacao, setSituacao] = useState<SituacaoDoChat>('abrindo')

  useEffect(() => {
    let vivo = true
    let relogio = 0

    const conferir = async () => {
      if (document.hidden) {
        relogio = window.setTimeout(conferir, TENTA_DE_NOVO)
        return
      }
      const corte = new AbortController()
      const limite = window.setTimeout(() => corte.abort(), ESPERA)
      let ok = false
      try {
        const r = await fetch(endereco, { signal: corte.signal })
        ok = r.ok && (r.headers.get('content-type') ?? '').includes('html')
      } catch {
        ok = false
      } finally {
        window.clearTimeout(limite)
      }
      if (!vivo) return
      setSituacao(ok ? 'pronto' : 'dormindo')
      if (!ok) relogio = window.setTimeout(conferir, TENTA_DE_NOVO)
    }

    conferir()
    return () => {
      vivo = false
      window.clearTimeout(relogio)
    }
  }, [endereco])

  return { endereco, situacao }
}
