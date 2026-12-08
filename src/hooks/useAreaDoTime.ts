import { type FormEvent, useCallback, useEffect, useState } from 'react'
import type {
  ConversaNaLista,
  FaseDaArea,
  LadoDasConversas,
  OpcaoDaArea,
  VisualDaConversa,
} from '@/components/AreaDoTime/AreaDoTime.types'
import type { CartaoDeVisitaProps } from '@/components/CartaoDeVisita/CartaoDeVisita.types'
import { useChatAoVivo } from '@/hooks/useChatAoVivo'
import { BOTAI_API } from '@/services/botai'
import { abrirCartaoDaEquipe } from '@/services/cartaoDaEquipe'
import {
  entradaDoTimeSchema,
  entrarNoTime,
  sairDoTime,
  situacaoDoTime,
} from '@/services/time'
import type { LoginTemplateProps } from '@/templates/LoginTemplate/LoginTemplate.types'
import { montarCartaoDaEquipe } from '@/utils/cartaoDaEquipe'
import { errosPorCampo, lerFormulario } from '@/utils/formulario'

const CHAVE_DO_LADO = 'tisunami-time-lado-das-conversas'

const novaSessao = () => {
  const bytes = new Uint8Array(12)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/** "hoje, 14:32", "ontem, 09:10" ou "03/12, 18:00". */
function quandoFoi(iso: string) {
  const data = new Date(iso)
  if (Number.isNaN(data.getTime())) return ''
  const hora = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const dia = (d: Date) => d.toDateString()
  const ontem = new Date()
  ontem.setDate(ontem.getDate() - 1)
  if (dia(data) === dia(new Date())) return `hoje, ${hora}`
  if (dia(data) === dia(ontem)) return `ontem, ${hora}`
  return `${data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}, ${hora}`
}

/**
 * Toda a lógica da área do time: descobre se a pessoa já entrou, confere nome
 * e código, troca de opção, lista as conversas antigas e monta a janela de chat
 * do motor com o passe dela. O passe vai depois do "#": fica no navegador, não
 * passa pelos servidores.
 */
export function useAreaDoTime(
  dados: LoginTemplateProps,
  abrirContato: () => void,
) {
  const [fase, setFase] = useState<FaseDaArea>('carregando')
  const [nome, setNome] = useState('')
  const [codigo, setCodigo] = useState('')
  const [passe, setPasse] = useState('')
  const [escolhida, setEscolhida] = useState<OpcaoDaArea>('maia')
  const [campos, setCampos] = useState<Partial<Record<string, string>>>({})
  const [naoConfere, setNaoConfere] = useState(false)
  const [falhou, setFalhou] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const [sessao, setSessao] = useState(novaSessao)
  const [lista, setLista] = useState<ConversaNaLista[]>([])
  const [lado, setLado] = useState<LadoDasConversas>('esquerda')
  const [colunaAberta, setColunaAberta] = useState(false)
  // o chat da Maia avisa quando a pessoa troca claro/escuro (começa escuro, como ele)
  const [fluentEscuro, setFluentEscuro] = useState(true)
  const [cartaoDeVisita, setCartaoDeVisita] =
    useState<CartaoDeVisitaProps | null>(null)

  const janela = escolhida === 'marina' ? dados.chats.marina : dados.chats.maia
  const conferido = useChatAoVivo(janela.bot, janela.tema)
  const visual: VisualDaConversa =
    janela.tema !== 'fluent'
      ? 'vidro'
      : fluentEscuro
        ? 'fluentEscuro'
        : 'fluentClaro'
  const comChat = escolhida === 'maia' || escolhida === 'marina'

  const atualizar = async () => {
    try {
      const situacao = await situacaoDoTime()
      if (situacao.logado) {
        setNome(situacao.nome.split(/\s+/)[0] ?? situacao.nome)
        setCodigo(situacao.codigo)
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
    try {
      if (localStorage.getItem(CHAVE_DO_LADO) === 'direita') setLado('direita')
    } catch {
      // sem armazenamento: fica à esquerda
    }
  }, [])

  // O cartão de visitas da pessoa, desenhado na própria aba (sem abrir o site dentro).
  useEffect(() => {
    if (!codigo) return
    abrirCartaoDaEquipe({ data: { codigo } })
      .then((cartao) =>
        setCartaoDeVisita(cartao ? montarCartaoDaEquipe(cartao) : null),
      )
      .catch(() => setCartaoDeVisita(null))
  }, [codigo])

  // As conversas antigas com o agente aberto (o motor devolve só as da pessoa).
  const buscarConversas = useCallback(async () => {
    if (!passe || !comChat) return
    try {
      const r = await fetch(
        `${BOTAI_API}/api/time/conversas?bot=${encodeURIComponent(janela.bot)}`,
        { headers: { Authorization: `Bearer ${passe}` } },
      )
      if (!r.ok) return
      const d = (await r.json()) as {
        conversas?: { sessao: string; titulo: string; atualizada: string }[]
      }
      setLista(
        (d.conversas ?? []).map((c) => ({
          sessao: c.sessao,
          titulo: c.titulo,
          quando: quandoFoi(c.atualizada),
        })),
      )
    } catch {
      // motor dormindo: a lista volta quando ele acordar
    }
  }, [passe, comChat, janela.bot])

  useEffect(() => {
    setLista([])
    buscarConversas()
  }, [buscarConversas])

  // A janela do chat avisa quando a conversa andou: a lista se atualiza.
  useEffect(() => {
    const aoReceber = (evento: MessageEvent) => {
      if (evento.origin !== new URL(BOTAI_API).origin) return
      if (evento.data?.botai === 'conversa') buscarConversas()
      if (evento.data?.botai === 'tema')
        setFluentEscuro(evento.data.escuro !== false)
    }
    window.addEventListener('message', aoReceber)
    return () => window.removeEventListener('message', aoReceber)
  }, [buscarConversas])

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
        setLista([])
        setFase('login')
      })
  }

  const aoEscolher = (opcao: OpcaoDaArea) => {
    // trocar de agente começa uma conversa nova com ele
    if (opcao !== escolhida) setSessao(novaSessao())
    setEscolhida(opcao)
  }

  const trocarLado = () => {
    const outro = lado === 'esquerda' ? 'direita' : 'esquerda'
    setLado(outro)
    try {
      localStorage.setItem(CHAVE_DO_LADO, outro)
    } catch {
      // sem armazenamento: vale só nesta visita
    }
  }

  return {
    titulo: dados.titulo,
    marca: dados.marca,
    atalho: dados.atalho,
    cheia: fase === 'dentro',
    cartaoDeVisita,
    acao:
      fase === 'dentro' ? { rotulo: dados.sair, aoClicar: sair } : undefined,
    area: {
      ...dados.area,
      fase,
      nome,
      escolhida,
      aoEscolher,
      aoFalarComPessoa: abrirContato,
      cartao: codigo ? `/cartao/${codigo.toLowerCase()}` : '/cartao',
      chat:
        comChat && passe
          ? {
              endereco: `${conferido.endereco}&acesso=time&sessao=${sessao}#passe=${encodeURIComponent(passe)}`,
              titulo: janela.titulo,
              situacao: conferido.situacao,
              visual,
            }
          : null,
      conversas: {
        lista,
        atual: sessao,
        lado,
        aberta: colunaAberta,
        aoEscolher: (escolhidaAgora: string) => {
          setSessao(escolhidaAgora)
          setColunaAberta(false)
        },
        aoNova: () => {
          setSessao(novaSessao())
          setColunaAberta(false)
        },
        aoTrocarLado: trocarLado,
        aoAlternar: () => setColunaAberta((aberta) => !aberta),
      },
      campos,
      naoConfere,
      falhou,
      ocupado,
      aoEntrar,
    },
  }
}
