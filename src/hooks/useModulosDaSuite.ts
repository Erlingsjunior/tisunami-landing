import { type FormEvent, useEffect, useRef, useState } from 'react'
import type { Suite } from '@/hooks/useSuiteDeDemonstracao'
import {
  type FormaDePagamento,
  hojeISO,
  mudancas,
  type Negocio,
} from '@/utils/suite'

/**
 * O estado de tela de cada módulo da suíte (o que está aberto, o que se está
 * escrevendo). As regras ficam em utils/suite; aqui só o vai-e-vem da tela.
 */

/** Lê um formulário simples: texto, número e as caixinhas marcadas. */
export const lerFormulario = (evento: FormEvent<HTMLFormElement>) => {
  evento.preventDefault()
  const form = evento.currentTarget
  const dados = new FormData(form)
  return {
    form,
    texto: (nome: string) => String(dados.get(nome) ?? '').trim(),
    numero: (nome: string) => {
      const valor = Number(String(dados.get(nome) ?? '').replace(',', '.'))
      return Number.isFinite(valor) ? valor : 0
    },
    todos: (nome: string) => dados.getAll(nome).map(String),
  }
}

/** Número digitado num campo (aceita vírgula). */
export const numeroDe = (valor: string) => {
  const n = Number(valor.replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

// ── agenda ─────────────────────────────────────────────────────────────

export type Rascunho = { recursoId: string; inicio: string; dia: string }

export function useAgendaDaSuite(suite: Suite) {
  const [selecionado, setSelecionado] = useState<string | null>(null)
  const [rascunho, setRascunho] = useState<Rascunho | null>(null)
  const [remarcando, setRemarcando] = useState(false)
  const [bloqueando, setBloqueando] = useState(false)
  const [erro, setErro] = useState('')

  // trocou de ramo ou de dia: fecha o que estava aberto
  // biome-ignore lint/correctness/useExhaustiveDependencies: só ao mudar o ramo ou o dia
  useEffect(() => {
    setSelecionado(null)
    setRascunho(null)
    setRemarcando(false)
    setErro('')
  }, [suite.modeloId, suite.dia])

  return {
    selecionado,
    selecionar: (id: string | null) => {
      setSelecionado(id)
      setRascunho(null)
      setRemarcando(false)
    },
    rascunho,
    novo: (r: Rascunho | null) => {
      setRascunho(r)
      setSelecionado(null)
      setErro('')
    },
    remarcando,
    alternarRemarcar: () => setRemarcando((x) => !x),
    bloqueando,
    alternarBloquear: () => setBloqueando((x) => !x),
    erro,
    setErro,
  }
}

// ── tarefas ────────────────────────────────────────────────────────────

const CHAVE_DO_JEITO = 'tisunami-suite-tarefas-jeito'
/** quanto dura a comemoração antes de a tarefa descer para as finalizadas */
const COMEMORACAO_MS = 1100
export type JeitoDasTarefas = 'lista' | 'cards'

export function useTarefasDaSuite(suite: Suite) {
  const [jeito, setJeito] = useState<JeitoDasTarefas>('lista')
  const [comemorando, setComemorando] = useState<string | null>(null)
  const [etapasNovas, setEtapasNovas] = useState<string[]>([])
  const [abertas, setAbertas] = useState<string[]>([])
  const relogio = useRef<number | undefined>(undefined)

  useEffect(() => {
    const guardado = localStorage.getItem(CHAVE_DO_JEITO)
    if (guardado === 'cards' || guardado === 'lista') setJeito(guardado)
    return () => window.clearTimeout(relogio.current)
  }, [])

  const escolherJeito = (qual: JeitoDasTarefas) => {
    setJeito(qual)
    try {
      localStorage.setItem(CHAVE_DO_JEITO, qual)
    } catch {
      // vale só nesta visita
    }
  }

  /** Feito com festa: a tarefa brilha um instante e depois desce. */
  const comemorarE = (id: string, fazer: () => void) => {
    setComemorando(id)
    window.clearTimeout(relogio.current)
    relogio.current = window.setTimeout(() => {
      setComemorando(null)
      fazer()
    }, COMEMORACAO_MS)
  }

  const adicionarEtapa = (texto: string) => {
    const limpo = texto.trim().slice(0, 80)
    if (limpo)
      setEtapasNovas((e) =>
        e.includes(limpo) ? e : [...e, limpo].slice(0, 12),
      )
  }

  const criar = (evento: FormEvent<HTMLFormElement>) => {
    const { form, texto } = lerFormulario(evento)
    if (!texto('texto')) return
    suite.mudar((n) =>
      mudancas.novaTarefa(n, {
        texto: texto('texto'),
        etapas: etapasNovas,
        dia: texto('dia') || hojeISO(),
        hora: texto('hora'),
        prioridade: texto('prioridade') === 'alta' ? 'alta' : 'normal',
        responsavelId: texto('responsavel'),
        clienteId: texto('cliente'),
      }),
    )
    setEtapasNovas([])
    form.reset()
  }

  return {
    jeito,
    escolherJeito,
    comemorando,
    comemorarE,
    etapasNovas,
    adicionarEtapa,
    tirarEtapa: (i: number) =>
      setEtapasNovas((e) => e.filter((_, j) => j !== i)),
    criar,
    abertas,
    alternarAberta: (id: string) =>
      setAbertas((a) =>
        a.includes(id) ? a.filter((x) => x !== id) : [...a, id],
      ),
  }
}

// ── catálogo ───────────────────────────────────────────────────────────

export type AbaDoCatalogo = 'servicos' | 'produtos' | 'lugares'

export function useCatalogoDaSuite() {
  const [aba, setAba] = useState<AbaDoCatalogo>('servicos')
  const [criando, setCriando] = useState(false)
  return {
    aba,
    escolherAba: (qual: AbaDoCatalogo) => {
      setAba(qual)
      setCriando(false)
    },
    criando,
    alternarCriar: () => setCriando((x) => !x),
  }
}

// ── clientes ───────────────────────────────────────────────────────────

export type FiltroDeClientes =
  | 'todos'
  | 'aniversario'
  | 'sumidos'
  | 'faltas'
  | 'novos'

export function useClientesDaSuite(suite: Suite) {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState<FiltroDeClientes>('todos')
  const [selecionado, setSelecionado] = useState<string | null>(null)
  const [criando, setCriando] = useState(false)

  // biome-ignore lint/correctness/useExhaustiveDependencies: só ao mudar o ramo
  useEffect(() => {
    setSelecionado(null)
    setCriando(false)
  }, [suite.modeloId])

  const criar = (evento: FormEvent<HTMLFormElement>) => {
    const { form, texto } = lerFormulario(evento)
    if (!texto('nome')) return
    const nome = texto('nome')
    suite.mudar((n) =>
      mudancas.novoCliente(n, {
        nome,
        telefone: texto('telefone'),
        email: texto('email'),
        aniversario: paraMesDia(texto('aniversario')),
      }),
    )
    form.reset()
    setCriando(false)
  }

  return {
    busca,
    setBusca,
    filtro,
    setFiltro,
    selecionado,
    selecionar: setSelecionado,
    criando,
    alternarCriar: () => setCriando((x) => !x),
    criar,
  }
}

/** "25/12" ou "25/12/1990" → "12-25" (o que a ficha guarda). */
export const paraMesDia = (texto: string) => {
  const m = texto.match(/^(\d{1,2})\/(\d{1,2})/)
  if (!m) return ''
  const dia = Number(m[1])
  const mes = Number(m[2])
  if (dia < 1 || dia > 31 || mes < 1 || mes > 12) return ''
  return `${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
}
/** "12-25" → "25/12" */
export const deMesDia = (mesDia: string) =>
  mesDia ? mesDia.split('-').reverse().join('/') : ''

// ── equipe ─────────────────────────────────────────────────────────────

export function useEquipeDaSuite(suite: Suite) {
  const [selecionado, setSelecionado] = useState<string | null>(null)
  const [criando, setCriando] = useState(false)
  // biome-ignore lint/correctness/useExhaustiveDependencies: só ao mudar o ramo
  useEffect(() => {
    setSelecionado(null)
    setCriando(false)
  }, [suite.modeloId])
  return {
    selecionado,
    selecionar: (id: string | null) =>
      setSelecionado((x) => (x === id ? null : id)),
    criando,
    alternarCriar: () => setCriando((x) => !x),
  }
}

/** A forma de pagamento escrita para gente. */
export const nomeDaForma = (forma: FormaDePagamento) =>
  forma === 'cartao' ? 'cartão' : forma === 'pix' ? 'pix' : 'dinheiro'

export type Mudar = (fazer: (n: Negocio) => Negocio) => void
