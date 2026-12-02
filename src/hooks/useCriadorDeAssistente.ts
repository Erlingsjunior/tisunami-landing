import type { ChangeEvent, FormEvent } from 'react'
import { useRef, useState } from 'react'
import { botai, MotorForaDoAr, type SessaoOnboarding } from '@/services/botai'

export type Mensagem = {
  id: number
  autor: 'dave' | 'voce' | 'bot' | 'sistema'
  texto: string
}

type Fase = 'formulario' | 'conversa' | 'fora-do-ar'

let proximoId = 1
const nova = (autor: Mensagem['autor'], texto: string): Mensagem => ({
  id: proximoId++,
  autor,
  texto,
})

/**
 * Toda a lógica do criador ao vivo: formulário → conversa com o Dave →
 * planilha → test-drive com o bot criado → aprovação → pagamento (simulado).
 */
export function useCriadorDeAssistente() {
  const [fase, setFase] = useState<Fase>('formulario')
  const [sessao, setSessao] = useState<SessaoOnboarding | null>(null)
  const [conversa, setConversa] = useState<Mensagem[]>([])
  const [testDrive, setTestDrive] = useState<Mensagem[]>([])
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
      const r = await botai.iniciar({ empresa, dificuldades, whatsapp })
      setSessao(r.session)
      setConversa([nova('dave', r.reply)])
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
    setConversa((c) => [...c, nova('voce', texto)])
    setOcupado(true)
    try {
      const r = await botai.enviar(sessao.id, texto)
      setSessao(r.session)
      setConversa((c) => [...c, nova('dave', r.reply)])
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

  const aoTestar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (!sessao || ocupado) return
    const campo = evento.currentTarget.elements.namedItem(
      'teste',
    ) as HTMLInputElement
    const texto = campo.value.trim()
    campo.value = ''
    if (!texto) return
    setTestDrive((t) => [...t, nova('voce', texto)])
    setOcupado(true)
    try {
      const r = await botai.testDrive(sessao.id, texto)
      setTestDrive((t) => [...t, nova('bot', r.reply)])
    } catch (e) {
      falhar(e)
    } finally {
      setOcupado(false)
    }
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
    setPagamento(null)
    setErro(null)
  }

  return {
    fase,
    sessao,
    conversa,
    testDrive,
    ocupado,
    erro,
    pagamento,
    modelo: (catalogo: string) =>
      sessao ? botai.modelo(sessao.profile, catalogo) : '#',
    iniciar,
    aoEnviarAoDave,
    aoEscolherCatalogo,
    aoEnviarPlanilha,
    aoTestar,
    aprovar,
    pagar,
    recomecar,
  }
}
