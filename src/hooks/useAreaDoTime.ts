import { type FormEvent, useEffect, useState } from 'react'
import type {
  FaseDaArea,
  OpcaoDaArea,
} from '@/components/AreaDoTime/AreaDoTime.types'
import { useChatAoVivo } from '@/hooks/useChatAoVivo'
import {
  entradaDoTimeSchema,
  entrarNoTime,
  sairDoTime,
  situacaoDoTime,
} from '@/services/time'
import type { LoginTemplateProps } from '@/templates/LoginTemplate/LoginTemplate.types'
import { errosPorCampo, lerFormulario } from '@/utils/formulario'

/**
 * Toda a lógica da área do time: descobre se a pessoa já entrou, confere nome
 * e código, troca de opção e monta a janela de chat do motor com o passe dela.
 * O passe vai depois do "#": fica no navegador, não passa pelos servidores.
 */
export function useAreaDoTime(
  dados: LoginTemplateProps,
  abrirContato: () => void,
) {
  const [fase, setFase] = useState<FaseDaArea>('carregando')
  const [nome, setNome] = useState('')
  const [passe, setPasse] = useState('')
  const [escolhida, setEscolhida] = useState<OpcaoDaArea>('maia')
  const [campos, setCampos] = useState<Partial<Record<string, string>>>({})
  const [naoConfere, setNaoConfere] = useState(false)
  const [falhou, setFalhou] = useState(false)
  const [ocupado, setOcupado] = useState(false)

  const janela = escolhida === 'marina' ? dados.chats.marina : dados.chats.maia
  const conferido = useChatAoVivo(janela.bot, janela.tema)

  const atualizar = async () => {
    try {
      const situacao = await situacaoDoTime()
      if (situacao.logado) {
        setNome(situacao.nome.split(/\s+/)[0] ?? situacao.nome)
        setPasse(situacao.passeDoMotor)
        setFase('dentro')
      } else setFase('login')
    } catch {
      setFalhou(true)
      setFase('login')
    }
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: roda uma vez, quando a página abre
  useEffect(() => {
    atualizar()
  }, [])

  const aoEntrar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const validacao = entradaDoTimeSchema.safeParse(
      lerFormulario(evento.currentTarget),
    )
    if (!validacao.success) {
      setCampos(errosPorCampo(validacao.error, dados.area.erros))
      return
    }
    setCampos({})
    if (ocupado) return
    setOcupado(true)
    setFalhou(false)
    entrarNoTime({ data: validacao.data })
      .then(async ({ ok }) => {
        setNaoConfere(!ok)
        if (ok) await atualizar()
      })
      .catch(() => setFalhou(true))
      .finally(() => setOcupado(false))
  }

  const sair = () => {
    sairDoTime()
      .catch(() => undefined)
      .finally(() => {
        setPasse('')
        setFase('login')
      })
  }

  const aoEscolher = (opcao: OpcaoDaArea) => {
    if (opcao === 'pessoa') abrirContato()
    else setEscolhida(opcao)
  }

  const comChat = escolhida === 'maia' || escolhida === 'marina'

  return {
    titulo: dados.titulo,
    marca: dados.marca,
    atalho: dados.atalho,
    acao:
      fase === 'dentro' ? { rotulo: dados.sair, aoClicar: sair } : undefined,
    area: {
      ...dados.area,
      fase,
      nome,
      escolhida,
      aoEscolher,
      chat:
        comChat && passe
          ? {
              endereco: `${conferido.endereco}&acesso=time#passe=${encodeURIComponent(passe)}`,
              titulo: janela.titulo,
              situacao: conferido.situacao,
            }
          : null,
      campos,
      naoConfere,
      falhou,
      ocupado,
      aoEntrar,
    },
  }
}
