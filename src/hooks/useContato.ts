import { type FormEvent, useState } from 'react'
import {
  type ContatoCampo,
  contatoMensagemSchema,
} from '@/services/contato.schema'
import { enviarContato } from '@/services/enviarContato'
import { errosPorCampo, lerFormulario } from '@/utils/formulario'

type Estado = 'parado' | 'enviando' | 'enviado' | 'falhou'

/**
 * Lógica do formulário de contato: valida no navegador com o mesmo schema do
 * servidor, envia e guarda em que pé está (parado, enviando, enviado, falhou).
 */
export function useContato(mensagens: Record<string, string>) {
  const [estado, setEstado] = useState<Estado>('parado')
  const [erros, setErros] = useState<Partial<Record<ContatoCampo, string>>>({})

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
      if (enviado) formulario.reset()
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
    escreverOutra,
    enviando: estado === 'enviando',
    enviado: estado === 'enviado',
    falhou: estado === 'falhou',
  }
}
