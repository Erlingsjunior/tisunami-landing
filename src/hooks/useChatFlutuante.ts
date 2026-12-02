import type { FormEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { botai, MotorForaDoAr } from '@/services/botai'

export type MensagemChat = {
  id: number
  autor: 'bot' | 'voce' | 'aviso'
  texto: string
}

/** De quanto em quanto tempo a frase de espera muda. */
const TROCA_MS = 2400
const CHAVE_SESSAO = 'tisunami-chat-sessao'
let proximoId = 1

/** Sessão anônima por navegador: cada visitante tem a sua conversa. */
function sessaoDoVisitante() {
  if (typeof window === 'undefined') return ''
  let id = window.localStorage.getItem(CHAVE_SESSAO)
  if (!id) {
    id = window.crypto.randomUUID()
    window.localStorage.setItem(CHAVE_SESSAO, id)
  }
  return id
}

/**
 * Chat de atendimento do site, feito com o próprio BotAí.
 * A saudação é local (não gasta IA); a partir da primeira pergunta, o motor responde.
 */
export function useChatFlutuante(textos: {
  clientId: string
  digitando: string[]
  saudacao: string
  humano: string
  foraDoAr: string
}) {
  const [aberto, setAberto] = useState(false)
  const [mensagens, setMensagens] = useState<MensagemChat[]>([
    { id: proximoId++, autor: 'bot', texto: textos.saudacao },
  ])
  const [digitando, setDigitando] = useState(false)
  const [jaAbriu, setJaAbriu] = useState(false)
  const [vez, setVez] = useState(0)

  // Enquanto a resposta não chega, as frases de espera se revezam.
  useEffect(() => {
    if (!digitando) return
    const relogio = window.setInterval(() => setVez((v) => v + 1), TROCA_MS)
    return () => window.clearInterval(relogio)
  }, [digitando])
  const fimRef = useRef<HTMLDivElement>(null)

  // biome-ignore lint/correctness/useExhaustiveDependencies: rolar para o fim a cada mensagem nova
  useEffect(() => {
    fimRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [mensagens.length, digitando, aberto])

  const adicionar = (autor: MensagemChat['autor'], texto: string) =>
    setMensagens((m) => [...m, { id: proximoId++, autor, texto }])

  const aoEnviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.namedItem(
      'mensagem',
    ) as HTMLInputElement
    const texto = campo.value.trim()
    campo.value = ''
    if (!texto || digitando) return
    adicionar('voce', texto)
    setVez(Math.floor(Math.random() * textos.digitando.length))
    setDigitando(true)
    try {
      const r = await botai.conversarNoSite(
        textos.clientId,
        sessaoDoVisitante(),
        texto,
      )
      if (r.humanTakeover) adicionar('aviso', textos.humano)
      for (const resposta of r.replies) adicionar('bot', resposta)
    } catch (e) {
      adicionar(
        'aviso',
        e instanceof MotorForaDoAr ? textos.foraDoAr : textos.foraDoAr,
      )
    } finally {
      setDigitando(false)
    }
  }

  return {
    aberto,
    // O botão só vibra chamando para a conversa até a primeira abertura.
    chamando: !jaAbriu,
    alternar: () => {
      setJaAbriu(true)
      setAberto((a) => !a)
    },
    fechar: () => setAberto(false),
    mensagens,
    digitando,
    pensamento: textos.digitando[vez % textos.digitando.length],
    aoEnviar,
    fimRef,
  }
}
