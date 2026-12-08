import { useEffect, useMemo, useState } from 'react'
import type {
  ModuloDaSuite,
  NegocioDeExemplo,
} from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao.types'

const CHAVE = 'tisunami-suite-exemplo-v1'
const CHAVE_DO_JEITO = 'tisunami-suite-tarefas-jeito'

export type TarefaDoDia = {
  id: string
  alvo: string
  origem: 'agenda' | 'estoque' | 'sua'
  feita: boolean
  texto: string
}
export type JeitoDasTarefas = 'lista' | 'cards'

/** Horários da agenda do exemplo: das 9h às 18h, de meia em meia hora. */
export const HORARIOS = Array.from({ length: 19 }, (_, i) => {
  const minutos = 9 * 60 + i * 30
  return `${String(Math.floor(minutos / 60)).padStart(2, '0')}:${String(minutos % 60).padStart(2, '0')}`
})

const id = () => Math.random().toString(36).slice(2, 10)
const agora = () =>
  new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

const porId = <T extends { id: string }>(lista: T[], qual: string) =>
  lista.find((item) => item.id === qual)

export const emReais = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/**
 * Toda a lógica da suíte de demonstração: o negócio de exemplo (guardado só
 * neste navegador), o módulo aberto e o que cada módulo
 * calcula (tarefas do dia, caixa, estoque baixo). Nada vai para servidor.
 */
export function useSuiteDeDemonstracao(exemplo: NegocioDeExemplo) {
  const [negocio, setNegocio] = useState<NegocioDeExemplo>(exemplo)
  const [modulo, setModulo] = useState<ModuloDaSuite>('inicio')
  // vira true depois de ler o exemplo guardado: o atendente só compara daí em diante
  const [pronto, setPronto] = useState(false)
  const [jeito, setJeito] = useState<JeitoDasTarefas>('lista')
  // vaga da agenda escolhida para marcar (hora e profissional)
  const [rascunho, setRascunho] = useState<{
    inicio: string
    profissionalId: string
  } | null>(null)

  // lê o exemplo guardado uma vez, quando a página abre
  // biome-ignore lint/correctness/useExhaustiveDependencies: o exemplo é fixo; roda só ao abrir
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CHAVE)
      if (guardado) {
        const lido = JSON.parse(guardado) as NegocioDeExemplo
        // guardado antes de existir descrição e observação: completa com o exemplo
        setNegocio({
          ...lido,
          servicos: lido.servicos.map((s) => {
            const doExemplo = porId(exemplo.servicos, s.id)
            return {
              ...s,
              descricao: s.descricao ?? doExemplo?.descricao ?? '',
              observacao: s.observacao ?? doExemplo?.observacao ?? '',
            }
          }),
        })
      }
    } catch {
      // sem armazenamento ou guardado quebrado: fica o exemplo
    }
    try {
      if (localStorage.getItem(CHAVE_DO_JEITO) === 'cards') setJeito('cards')
    } catch {
      // fica em lista
    }
    setPronto(true)
  }, [])

  const mudar = (fazer: (n: NegocioDeExemplo) => NegocioDeExemplo) =>
    setNegocio((antes) => {
      const depois = fazer(antes)
      try {
        localStorage.setItem(CHAVE, JSON.stringify(depois))
      } catch {
        // vale só nesta visita
      }
      return depois
    })

  const calculado = useMemo(() => {
    const ativos = negocio.atendimentos.filter(
      (a) => a.situacao !== 'cancelado',
    )
    const estoqueBaixo = negocio.produtos.filter((p) => p.estoque <= p.minimo)
    const lancamentos = [
      ...negocio.atendimentos
        .filter((a) => a.situacao === 'atendido')
        .map((a) => {
          const servico = porId(negocio.servicos, a.servicoId)
          const cliente = porId(negocio.clientes, a.clienteId)
          return {
            id: a.id,
            hora: a.inicio,
            descricao: `${servico?.nome ?? 'Serviço'} · ${cliente?.nome ?? ''}`,
            valor: servico?.preco ?? 0,
            tipo: 'atendimento' as const,
          }
        }),
      ...negocio.vendas.map((v) => {
        const produto = porId(negocio.produtos, v.produtoId)
        return {
          id: v.id,
          hora: v.hora,
          descricao: produto?.nome ?? 'Produto',
          valor: produto?.preco ?? 0,
          tipo: 'venda' as const,
        }
      }),
    ].sort((a, b) => a.hora.localeCompare(b.hora))
    const tarefasDaAgenda = negocio.atendimentos
      .filter((a) => a.situacao === 'marcado')
      .sort((a, b) => a.inicio.localeCompare(b.inicio))
      .map((a) => ({
        id: `agenda-${a.id}`,
        texto: `${a.inicio} · ${porId(negocio.servicos, a.servicoId)?.nome ?? ''} com ${porId(negocio.clientes, a.clienteId)?.nome ?? ''}`,
        origem: 'agenda' as const,
        atendimentoId: a.id,
      }))
    // todas as tarefas do dia num lugar só: a agenda, o estoque e as da pessoa
    const tarefasDoDia: TarefaDoDia[] = [
      ...negocio.atendimentos
        .filter((a) => a.situacao !== 'cancelado')
        .sort((a, b) => a.inicio.localeCompare(b.inicio))
        .map((a) => ({
          id: `agenda-${a.id}`,
          alvo: a.id,
          origem: 'agenda' as const,
          feita: a.situacao === 'atendido',
          texto: `${a.inicio} · ${porId(negocio.servicos, a.servicoId)?.nome ?? ''} com ${porId(negocio.clientes, a.clienteId)?.nome ?? ''}`,
        })),
      ...estoqueBaixo.map((p) => ({
        id: `estoque-${p.id}`,
        alvo: p.id,
        origem: 'estoque' as const,
        feita: false,
        texto: `Repor ${p.nome} (restam ${p.estoque})`,
      })),
      ...negocio.tarefas.map((t) => ({
        id: t.id,
        alvo: t.id,
        origem: 'sua' as const,
        feita: t.feita,
        texto: t.texto,
      })),
    ]
    const tarefasDoEstoque = estoqueBaixo.map((p) => ({
      id: `estoque-${p.id}`,
      texto: `Repor ${p.nome} (restam ${p.estoque})`,
      origem: 'estoque' as const,
      produtoId: p.id,
    }))
    return {
      ativos,
      estoqueBaixo,
      lancamentos,
      totalDoCaixa: lancamentos.reduce((soma, l) => soma + l.valor, 0),
      tarefasDaAgenda,
      tarefasDoEstoque,
      tarefasDoDia,
      pelosBot: negocio.atendimentos.filter((a) => a.origem === 'bot').length,
    }
  }, [negocio])

  const acoes = {
    marcar: (dados: {
      cliente: string
      servicoId: string
      profissionalId: string
      inicio: string
      /** quem marcou: o atendente (pelo WhatsApp) ou o balcão */
      origem?: 'bot' | 'balcao'
    }) =>
      mudar((n) => {
        const nome = dados.cliente.trim()
        if (!nome) return n
        let cliente = n.clientes.find(
          (c) => c.nome.toLowerCase() === nome.toLowerCase(),
        )
        const clientes = [...n.clientes]
        if (!cliente) {
          cliente = { id: id(), nome, telefone: '', gosto: '' }
          clientes.push(cliente)
        }
        return {
          ...n,
          clientes,
          atendimentos: [
            ...n.atendimentos,
            {
              id: id(),
              clienteId: cliente.id,
              servicoId: dados.servicoId,
              profissionalId: dados.profissionalId,
              inicio: dados.inicio,
              situacao: 'marcado',
              origem: dados.origem ?? 'balcao',
            },
          ],
        }
      }),
    situacao: (qual: string, situacao: 'marcado' | 'atendido' | 'cancelado') =>
      mudar((n) => ({
        ...n,
        atendimentos: n.atendimentos.map((a) =>
          a.id === qual ? { ...a, situacao } : a,
        ),
      })),
    novaTarefa: (texto: string) =>
      mudar((n) =>
        texto.trim()
          ? {
              ...n,
              tarefas: [
                ...n.tarefas,
                { id: id(), texto: texto.trim(), feita: false },
              ],
            }
          : n,
      ),
    alternarTarefa: (qual: string) =>
      mudar((n) => ({
        ...n,
        tarefas: n.tarefas.map((t) =>
          t.id === qual ? { ...t, feita: !t.feita } : t,
        ),
      })),
    /** o tique da tarefa: atender, repor 10 ou marcar a da pessoa */
    tique: (tarefa: TarefaDoDia) => {
      if (tarefa.origem === 'sua') acoes.alternarTarefa(tarefa.alvo)
      else if (tarefa.origem === 'estoque') acoes.estoque(tarefa.alvo, 10)
      else acoes.situacao(tarefa.alvo, tarefa.feita ? 'marcado' : 'atendido')
    },
    textoDoServico: (
      qual: string,
      campo: 'descricao' | 'observacao',
      texto: string,
    ) =>
      mudar((n) => ({
        ...n,
        servicos: n.servicos.map((s) =>
          s.id === qual ? { ...s, [campo]: texto.trim().slice(0, 200) } : s,
        ),
      })),
    precoDoServico: (qual: string, preco: number) =>
      mudar((n) => ({
        ...n,
        servicos: n.servicos.map((s) =>
          s.id === qual && preco >= 0 ? { ...s, preco } : s,
        ),
      })),
    precoDoProduto: (qual: string, preco: number) =>
      mudar((n) => ({
        ...n,
        produtos: n.produtos.map((p) =>
          p.id === qual && preco >= 0 ? { ...p, preco } : p,
        ),
      })),
    estoque: (qual: string, mais: number) =>
      mudar((n) => ({
        ...n,
        produtos: n.produtos.map((p) =>
          p.id === qual ? { ...p, estoque: Math.max(0, p.estoque + mais) } : p,
        ),
      })),
    vender: (qual: string) =>
      mudar((n) => {
        const produto = porId(n.produtos, qual)
        if (!produto || produto.estoque <= 0) return n
        return {
          ...n,
          produtos: n.produtos.map((p) =>
            p.id === qual ? { ...p, estoque: p.estoque - 1 } : p,
          ),
          vendas: [...n.vendas, { id: id(), produtoId: qual, hora: agora() }],
        }
      }),
    novoCliente: (nome: string, telefone: string) =>
      mudar((n) =>
        nome.trim()
          ? {
              ...n,
              clientes: [
                ...n.clientes,
                {
                  id: id(),
                  nome: nome.trim(),
                  telefone: telefone.trim(),
                  gosto: '',
                },
              ],
            }
          : n,
      ),
    novoProfissional: (nome: string, funcao: string) =>
      mudar((n) =>
        nome.trim()
          ? {
              ...n,
              profissionais: [
                ...n.profissionais,
                {
                  id: id(),
                  nome: nome.trim(),
                  funcao: funcao.trim() || 'Equipe',
                },
              ],
            }
          : n,
      ),
    recomecar: () => {
      try {
        localStorage.removeItem(CHAVE)
      } catch {
        // nada a apagar
      }
      setNegocio(exemplo)
    },
  }

  return {
    negocio,
    pronto,
    jeito,
    escolherJeito: (novo: JeitoDasTarefas) => {
      setJeito(novo)
      try {
        localStorage.setItem(CHAVE_DO_JEITO, novo)
      } catch {
        // vale só nesta visita
      }
    },
    modulo,
    escolherModulo: setModulo,
    rascunho,
    escolherVaga: setRascunho,
    calculado,
    acoes,
    nomeDe: {
      cliente: (qual: string) => porId(negocio.clientes, qual)?.nome ?? '',
      servico: (qual: string) => porId(negocio.servicos, qual),
      profissional: (qual: string) =>
        porId(negocio.profissionais, qual)?.nome ?? '',
    },
  }
}
