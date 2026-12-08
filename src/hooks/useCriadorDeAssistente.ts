import type { ChangeEvent, FormEvent } from 'react'
import { useRef, useState } from 'react'
import { botai, MotorForaDoAr, type SessaoOnboarding } from '@/services/botai'
import { situacaoDoTime } from '@/services/time'

/** O passe do motor de quem está na área do time (vazio se não está). */
const passeDoTime = async () => {
  try {
    const s = await situacaoDoTime()
    return s.logado ? s.passeDoMotor : undefined
  } catch {
    return undefined
  }
}

export type Mensagem = {
  id: number
  autor: 'dave' | 'voce' | 'bot' | 'sistema'
  texto: string
  /** reação (like) que o Dave ou o bot deixou nesta mensagem */
  reacao?: string
}

type Fase = 'formulario' | 'conversa' | 'fora-do-ar'

let proximoId = 1
const nova = (autor: Mensagem['autor'], texto: string): Mensagem => ({
  id: proximoId++,
  autor,
  texto,
})

/** Põe a reação (like) na mensagem que a pessoa acabou de mandar */
const comReacao = (
  lista: Mensagem[],
  id: number,
  reacao?: string | null,
): Mensagem[] =>
  reacao ? lista.map((m) => (m.id === id ? { ...m, reacao } : m)) : lista

/**
 * Toda a lógica do criador ao vivo: formulário → conversa com o Dave →
 * planilha → test-drive com o bot criado → aprovação → pagamento (simulado).
 */
/** @param doTime aberto dentro do perfil (área do time): a sessão vai marcada como interna */
export function useCriadorDeAssistente(doTime = false) {
  const [fase, setFase] = useState<Fase>('formulario')
  const [sessao, setSessao] = useState<SessaoOnboarding | null>(null)
  const [conversa, setConversa] = useState<Mensagem[]>([])
  const [testDrive, setTestDrive] = useState<Mensagem[]>([])
  const [sugestoesDave, setSugestoesDave] = useState<string[]>([])
  const [sugestoesTeste, setSugestoesTeste] = useState<string[]>([])
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [pagamento, setPagamento] = useState<string | null>(null)
  const catalogoRef = useRef<string>('')

  const falhar = (e: unknown) => {
    if (e instanceof MotorForaDoAr) setFase('fora-do-ar')
    else
      setErro(
        e instanceof Error ? e.message : 'Algo deu errado. Tente de novo.',
      )
  }

  const iniciar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const dados = new FormData(evento.currentTarget)
    const empresa = String(dados.get('empresa') ?? '').trim()
    const dificuldades = String(dados.get('dificuldades') ?? '').trim()
    const whatsapp = String(dados.get('whatsapp') ?? '').trim()
    if (!empresa || whatsapp.replace(/\D/g, '').length < 10) {
      setErro('Preencha o nome da empresa e um WhatsApp com DDD.')
      return
    }
    setErro(null)
    setOcupado(true)
    try {
      const passe = doTime ? await passeDoTime() : undefined
      const r = await botai.iniciar({ empresa, dificuldades, whatsapp }, passe)
      setSessao(r.session)
      setConversa([nova('dave', r.reply)])
      setSugestoesDave(r.session.sugestoes ?? [])
      setFase('conversa')
    } catch (e) {
      falhar(e)
    } finally {
      setOcupado(false)
    }
  }

  const responderAoDave = async (texto: string) => {
    if (!sessao || !texto.trim() || ocupado) return
    setErro(null)
    const minha = nova('voce', texto)
    setConversa((c) => [...c, minha])
    setSugestoesDave([])
    setOcupado(true)
    try {
      const r = await botai.enviar(sessao.id, texto)
      setSessao(r.session)
      setConversa((c) => [
        ...comReacao(c, minha.id, r.session.reacao),
        nova('dave', r.reply),
      ])
      setSugestoesDave(r.session.sugestoes ?? [])
      // voltou a mexer no cadastro: o bot será recriado e o teste recomeça do zero
      if (r.session.stage === 'resumo' || r.session.stage === 'coletando') {
        setTestDrive([])
        setSugestoesTeste([])
      }
    } catch (e) {
      falhar(e)
    } finally {
      setOcupado(false)
    }
  }

  const aoEnviarAoDave = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.namedItem(
      'mensagem',
    ) as HTMLInputElement
    const texto = campo.value
    campo.value = ''
    void responderAoDave(texto)
  }

  const aoEscolherCatalogo = (evento: ChangeEvent<HTMLSelectElement>) => {
    catalogoRef.current = evento.target.value
  }

  const aoEnviarPlanilha = async (evento: ChangeEvent<HTMLInputElement>) => {
    const arquivo = evento.target.files?.[0]
    evento.target.value = ''
    if (!arquivo || !sessao) return
    const catalogo = catalogoRef.current || sessao.catalogs[0]?.key
    if (!catalogo) return
    setConversa((c) => [...c, nova('voce', `📎 ${arquivo.name}`)])
    setOcupado(true)
    try {
      const csv = await arquivo.text()
      const r = await botai.planilha(sessao.id, catalogo, csv)
      setSessao(r.session)
      setConversa((c) => [...c, nova('dave', r.reply)])
    } catch (e) {
      falhar(e)
    } finally {
      setOcupado(false)
    }
  }

  const testar = async (texto: string) => {
    if (!sessao || !texto.trim() || ocupado) return
    const minha = nova('voce', texto.trim())
    setTestDrive((t) => [...t, minha])
    setSugestoesTeste([])
    setOcupado(true)
    try {
      const r = await botai.testDrive(sessao.id, texto.trim())
      setTestDrive((t) => [
        ...comReacao(t, minha.id, r.reacao),
        nova('bot', r.reply),
      ])
      setSugestoesTeste(r.sugestoes ?? [])
    } catch (e) {
      falhar(e)
    } finally {
      setOcupado(false)
    }
  }

  const aoTestar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.namedItem(
      'teste',
    ) as HTMLInputElement
    const texto = campo.value
    campo.value = ''
    void testar(texto)
  }

  const aprovar = () => void responderAoDave('Aprovado! Ficou ótimo.')

  const pagar = async () => {
    if (!sessao) return
    setOcupado(true)
    try {
      const r = await botai.pagar(sessao.id)
      setPagamento(r.message)
    } catch (e) {
      falhar(e)
    } finally {
      setOcupado(false)
    }
  }

  const recomecar = () => {
    setFase('formulario')
    setSessao(null)
    setConversa([])
    setTestDrive([])
    setSugestoesDave([])
    setSugestoesTeste([])
    setPagamento(null)
    setErro(null)
  }

  return {
    fase,
    sessao,
    conversa,
    testDrive,
    sugestoesDave,
    sugestoesTeste,
    ocupado,
    erro,
    pagamento,
    modelo: (catalogo: string) =>
      sessao ? botai.modelo(sessao.profile, catalogo) : '#',
    iniciar,
    aoEnviarAoDave,
    responderAoDave: (texto: string) => void responderAoDave(texto),
    testar: (texto: string) => void testar(texto),
    aoEscolherCatalogo,
    aoEnviarPlanilha,
    aoTestar,
    aprovar,
    pagar,
    recomecar,
  }
}
