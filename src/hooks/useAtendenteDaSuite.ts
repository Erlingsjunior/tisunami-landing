import { type FormEvent, useEffect, useRef, useState } from 'react'
import type { NegocioDeExemplo } from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao.types'
import { HORARIOS } from '@/hooks/useSuiteDeDemonstracao'
import {
  type AvisoNovo,
  avisosDaMudanca,
  type EtapaDoCliente,
  oQueFalta,
  proximoAtendimento,
  respostaAoCliente,
  resumoDoDia,
  saudacaoAoCliente,
} from '@/utils/atendenteDaSuite'

export type AvisoDoAtendente = AvisoNovo & { id: string; hora: string }
export type FalaNoCelular = {
  id: string
  quem: 'cliente' | 'atendente'
  texto: string
}
export type AbaDoAtendente = 'avisos' | 'cliente'
export type PerguntaDoDono = 'resumo' | 'proximo' | 'falta'

type Marcar = (dados: {
  cliente: string
  servicoId: string
  profissionalId: string
  inicio: string
  origem?: 'bot' | 'balcao'
}) => void

const CHAVE = 'tisunami-suite-avisos-v1'
const MAXIMO = 60
const DEMORA_DA_RESPOSTA = 700

const id = () => Math.random().toString(36).slice(2, 10)
const agora = () =>
  new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

/**
 * O atendente do negócio dentro da suíte: a cada mudança salva ele compara o
 * antes e o depois e avisa o dono; do outro lado, atende o cliente que escreve
 * (aqui, simulado no "celular do cliente") e marca na agenda de verdade.
 */
export function useAtendenteDaSuite(
  negocio: NegocioDeExemplo,
  pronto: boolean,
  marcar: Marcar,
  /** o painel está aberto na aba de avisos (o que chega já foi visto) */
  vendoAvisos: (aba: AbaDoAtendente) => boolean,
) {
  const [avisos, setAvisos] = useState<AvisoDoAtendente[]>([])
  const [aba, setAba] = useState<AbaDoAtendente>('avisos')
  const [naoLidos, setNaoLidos] = useState(0)
  const [conversa, setConversa] = useState<FalaNoCelular[]>([])
  const [opcoes, setOpcoes] = useState<string[]>([])
  const [etapa, setEtapa] = useState<EtapaDoCliente>({ etapa: 'livre' })
  const [digitando, setDigitando] = useState(false)
  const anterior = useRef<NegocioDeExemplo | null>(null)
  const pular = useRef(false)
  const visto = vendoAvisos(aba)

  const avisar = (novos: AvisoNovo[]) => {
    if (!novos.length) return
    const hora = agora()
    setAvisos((antes) => {
      const lista = [
        ...antes,
        ...novos.map((a) => ({ ...a, id: id(), hora })),
      ].slice(-MAXIMO)
      try {
        localStorage.setItem(CHAVE, JSON.stringify(lista))
      } catch {
        // vale só nesta visita
      }
      return lista
    })
    if (!visto) setNaoLidos((n) => n + novos.length)
  }

  // abre com os avisos guardados, ou com o resumo do dia
  // biome-ignore lint/correctness/useExhaustiveDependencies: roda quando a suíte termina de ler o exemplo
  useEffect(() => {
    if (!pronto || anterior.current) return
    anterior.current = negocio
    let guardados: AvisoDoAtendente[] = []
    try {
      guardados = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    } catch {
      // começa do zero
    }
    if (guardados.length) setAvisos(guardados)
    else avisar([{ tom: 'info', texto: resumoDoDia(negocio) }])
    const ola = saudacaoAoCliente(negocio)
    setConversa([{ id: id(), quem: 'atendente', texto: ola.fala }])
    setOpcoes(ola.opcoes)
  }, [pronto])

  // a cada mudança salva: o que mudou vira aviso
  // biome-ignore lint/correctness/useExhaustiveDependencies: compara só quando o negócio muda
  useEffect(() => {
    const antes = anterior.current
    if (!antes || antes === negocio) return
    anterior.current = negocio
    if (pular.current) {
      pular.current = false
      return
    }
    avisar(avisosDaMudanca(antes, negocio))
  }, [negocio])

  useEffect(() => {
    if (visto) setNaoLidos(0)
  }, [visto])

  const enviarComoCliente = (texto: string) => {
    const limpo = texto.trim()
    if (!limpo || digitando) return
    setConversa((c) => [...c, { id: id(), quem: 'cliente', texto: limpo }])
    setOpcoes([])
    setDigitando(true)
    const resposta = respostaAoCliente(negocio, HORARIOS, etapa, limpo)
    window.setTimeout(() => {
      setConversa((c) => [
        ...c,
        { id: id(), quem: 'atendente', texto: resposta.fala },
      ])
      setOpcoes(resposta.opcoes)
      setEtapa(resposta.etapa)
      setDigitando(false)
      // no meio de uma marcação fica quieto: avisa o assunto novo e o resultado
      if (resposta.chamarPessoa)
        avisar([
          {
            tom: 'alerta',
            texto: `Cliente pediu uma pessoa da equipe: “${limpo}”. Eu não soube responder sozinho.`,
          },
        ])
      else if (etapa.etapa === 'livre')
        avisar([
          {
            tom: 'cliente',
            texto: `Cliente no WhatsApp: “${limpo}”. Já respondi.`,
          },
        ])
      if (resposta.marcar)
        marcar({
          cliente: resposta.marcar.cliente,
          servicoId: resposta.marcar.servicoId,
          profissionalId: resposta.marcar.vaga.profissionalId,
          inicio: resposta.marcar.vaga.inicio,
          origem: 'bot',
        })
    }, DEMORA_DA_RESPOSTA)
  }

  const respostasDoDono: Record<PerguntaDoDono, () => string> = {
    resumo: () => resumoDoDia(negocio),
    proximo: () => proximoAtendimento(negocio),
    falta: () => oQueFalta(negocio),
  }

  return {
    avisos,
    aba,
    escolherAba: setAba,
    naoLidos,
    conversa,
    opcoes,
    digitando,
    perguntar: (qual: PerguntaDoDono) =>
      avisar([{ tom: 'info', texto: respostasDoDono[qual]() }]),
    enviarComoCliente,
    aoEnviar: (evento: FormEvent<HTMLFormElement>) => {
      evento.preventDefault()
      const campo = evento.currentTarget.elements.namedItem('mensagem')
      if (!(campo instanceof HTMLInputElement)) return
      enviarComoCliente(campo.value)
      campo.value = ''
    },
    /** "Recomeçar o exemplo": a volta ao começo não vira uma enxurrada de avisos */
    recomecar: () => {
      pular.current = true
      try {
        localStorage.removeItem(CHAVE)
      } catch {
        // nada a apagar
      }
      setAvisos([])
      setNaoLidos(0)
      setEtapa({ etapa: 'livre' })
      anterior.current = null
    },
  }
}
