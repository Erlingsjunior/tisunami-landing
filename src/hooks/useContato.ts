import { type FormEvent, useState } from 'react'
import {
  type ContatoCampo,
  contatoMensagemSchema,
} from '@/services/contato.schema'
import { enviarContato } from '@/services/enviarContato'
import { errosPorCampo } from '@/utils/formulario'

type Estado = 'parado' | 'enviando' | 'enviado' | 'falhou'

/**
 * Lógica do formulário de contato: valida no navegador com o mesmo schema do
 * servidor, envia e guarda em que pé está (parado, enviando, enviado, falhou).
 */
export function useContato() {
  const [estado, setEstado] = useState<Estado>('parado')
  const [erros, setErros] = useState<Partial<Record<ContatoCampo, string>>>({})

  const aoEnviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (estado === 'enviando') return
    const formulario = evento.currentTarget
    const validacao = contatoMensagemSchema.safeParse(
      Object.fromEntries(new FormData(formulario)),
    )

    if (!validacao.success) {
      const encontrados = errosPorCampo<ContatoCampo>(validacao.error)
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
      const resposta = await enviarContato({ data: validacao.data })
      if (resposta.ok) formulario.reset()
      setEstado(resposta.ok ? 'enviado' : 'falhou')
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
