import { type FormEvent, useEffect, useRef, useState } from 'react'
import {
  type ContatoCampo,
  contatoMensagemSchema,
} from '@/services/contato.schema'
import { aquecerContato, enviarContato } from '@/services/enviarContato'
import { errosPorCampo, lerFormulario } from '@/utils/formulario'

type Estado = 'parado' | 'enviando' | 'enviado' | 'falhou'

// Depois deste tempo enviando, o aviso muda para "está demorando".
const TEMPO_ATE_AVISAR_DEMORA = 5000

/**
 * Lógica do formulário de contato: valida no navegador com o mesmo schema do
 * servidor, envia e guarda em que pé está (parado, enviando, enviado, falhou).
 */
/** aoEnviado: chamado quando a mensagem sai (a janela usa para recomeçar limpa). */
export function useContato(
  mensagens: Record<string, string>,
  aoEnviado?: () => void,
) {
  const [estado, setEstado] = useState<Estado>('parado')
  const [erros, setErros] = useState<Partial<Record<ContatoCampo, string>>>({})
  const [demorando, setDemorando] = useState(false)
  const aquecido = useRef(false)
  /** Título do sucesso: recebe o foco quando a mensagem sai (o formulário some). */
  const sucessoRef = useRef<HTMLHeadingElement>(null)
  const enviando = estado === 'enviando'

  // Enquanto a mensagem sai: se passar de alguns segundos, avisa que está
  // demorando; e se a pessoa tentar fechar ou atualizar a página, o navegador
  // pergunta antes, para a mensagem não se perder no meio do caminho.
  useEffect(() => {
    if (!enviando) return
    const espera = window.setTimeout(
      () => setDemorando(true),
      TEMPO_ATE_AVISAR_DEMORA,
    )
    const aoSair = (evento: BeforeUnloadEvent) => evento.preventDefault()
    window.addEventListener('beforeunload', aoSair)
    return () => {
      window.clearTimeout(espera)
      window.removeEventListener('beforeunload', aoSair)
      setDemorando(false)
    }
  }, [enviando])

  // Enviou: o foco vai para o recado de sucesso, que entra no lugar do formulário.
  useEffect(() => {
    if (estado === 'enviado') sucessoRef.current?.focus()
  }, [estado])

  // Começou a preencher: o servidor já vai acordando.
  const aoFocar = () => {
    if (aquecido.current) return
    aquecido.current = true
    aquecerContato()
  }

  const aoEnviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (estado === 'enviando') return
    const formulario = evento.currentTarget
    const validacao = contatoMensagemSchema.safeParse(
      lerFormulario(formulario, ['interesse']),
    )

    if (!validacao.success) {
      const encontrados = errosPorCampo<ContatoCampo>(
        validacao.error,
        mensagens,
      )
      setErros(encontrados)
      setEstado('parado')
      // Leva o foco ao primeiro campo com problema.
      const primeiro = Object.keys(encontrados)[0]
      formulario.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus()
      return
    }

    setErros({})
    setEstado('enviando')
    try {
      const enviado = await enviarContato(validacao.data)
      if (enviado) {
        formulario.reset()
        aoEnviado?.()
      }
      setEstado(enviado ? 'enviado' : 'falhou')
    } catch {
      setEstado('falhou')
    }
  }

  // Corrigiu o campo? O aviso dele some na hora, sem esperar novo envio.
  const aoMudar = (evento: FormEvent<HTMLFormElement>) => {
    const campo = (evento.target as HTMLInputElement).name as ContatoCampo
    if (erros[campo]) setErros((atuais) => ({ ...atuais, [campo]: undefined }))
  }

  const escreverOutra = () => setEstado('parado')

  return {
    erros,
    aoEnviar,
    aoMudar,
    aoFocar,
    escreverOutra,
    sucessoRef,
    enviando,
    demorando,
    enviado: estado === 'enviado',
    falhou: estado === 'falhou',
  }
}
