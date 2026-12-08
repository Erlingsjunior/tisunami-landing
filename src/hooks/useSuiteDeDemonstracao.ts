import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ModuloDaSuite } from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao.types'
import { botai, type SuiteDoTime } from '@/services/botai'
import { situacaoDoTime } from '@/services/time'
import { hojeISO, type Negocio } from '@/utils/suite'
import { negocioDaFicha, negocioEmBranco } from '@/utils/suiteDoDave'

const CHAVE_DO_MODELO = 'tisunami-suite-modelo-v3'
const chaveDoNegocio = (modelo: string) => `tisunami-suite-v3-${modelo}`

/** Um negócio para usar na suíte: a liberada (em branco) ou um que o Dave montou no perfil. */
export type ModeloDaSuite = {
  id: string
  nome: string
  descricao: string
  /** quando o Dave montou ("" na liberada) */
  criada: string
  novo: () => Negocio
}

export type TextosDosModelos = {
  livreNome: string
  livreDescricao: string
  /** nome de quem aparece na equipe da suíte em branco */
  dono: string
  /** "Montado com o Dave por {autor}" */
  doDave: string
}

/** Lê o negócio guardado deste modelo; sem nada guardado (ou quebrado), começa do zero. */
function lerGuardado(m: ModeloDaSuite): Negocio {
  try {
    const guardado = localStorage.getItem(chaveDoNegocio(m.id))
    if (guardado) {
      const lido = JSON.parse(guardado) as Negocio
      if (
        Array.isArray(lido.lugares) &&
        Array.isArray(lido.espera) &&
        lido.rotulos
      )
        return { ...lido, modelo: m.id }
    }
  } catch {
    // guardado quebrado: começa do zero
  }
  return m.novo()
}

/** As suítes que o Dave montou no perfil (só quem está logado na área do time vê). */
async function buscarSuitesDoDave(): Promise<SuiteDoTime[]> {
  try {
    const s = await situacaoDoTime()
    if (!s.logado || !s.passeDoMotor) return []
    return (await botai.suitesDoTime(s.passeDoMotor)).suites
  } catch {
    return []
  }
}

const modeloDoDave = (s: SuiteDoTime, doDave: string): ModeloDaSuite => ({
  id: `dave-${s.id}`,
  nome: s.nome,
  descricao: doDave.replace('{autor}', s.autor ?? '—'),
  criada: s.criada ?? '',
  novo: () => negocioDaFicha(s),
})

/**
 * A suíte: liberada (em branco) e, ao lado, cada negócio que o Dave montou
 * DENTRO do perfil, para escolher. O negócio aberto fica guardado só neste
 * navegador (um por modelo). Os módulos mudam o negócio com
 * `mudar(n => mudancas.x(n, ...))`: uma única porta de entrada, que o
 * atendente observa para avisar o dono.
 */
export function useSuiteDeDemonstracao(t: TextosDosModelos) {
  const livre = useMemo<ModeloDaSuite>(
    () => ({
      id: 'livre',
      nome: t.livreNome,
      descricao: t.livreDescricao,
      criada: '',
      novo: () => negocioEmBranco(t.livreNome, t.dono),
    }),
    [t.livreNome, t.livreDescricao, t.dono],
  )
  const [doDave, setDoDave] = useState<SuiteDoTime[]>([])
  const modelos = useMemo<ModeloDaSuite[]>(
    () => [livre, ...doDave.map((s) => modeloDoDave(s, t.doDave))],
    [livre, doDave, t.doDave],
  )

  const [modeloId, setModeloId] = useState('livre')
  const [negocios, setNegocios] = useState<Record<string, Negocio>>({})
  const [pronto, setPronto] = useState(false)
  const [modulo, setModulo] = useState<ModuloDaSuite>('inicio')
  const [dia, setDia] = useState(hojeISO)

  const modelo = modelos.find((m) => m.id === modeloId) ?? livre
  const negocio = useMemo(
    () => negocios[modelo.id] ?? modelo.novo(),
    [negocios, modelo],
  )

  const atualizarModelos = useCallback(async () => {
    const lista = await buscarSuitesDoDave()
    setDoDave(lista)
    return lista
  }, [])

  // abre no último escolhido (se ainda existir)
  // biome-ignore lint/correctness/useExhaustiveDependencies: roda só ao abrir
  useEffect(() => {
    let vivo = true
    atualizarModelos().then((lista) => {
      if (!vivo) return
      const escolhido = localStorage.getItem(CHAVE_DO_MODELO) ?? 'livre'
      const daLista = lista.find((s) => `dave-${s.id}` === escolhido)
      const m = daLista ? modeloDoDave(daLista, t.doDave) : livre
      setModeloId(m.id)
      setNegocios({ [m.id]: lerGuardado(m) })
      setPronto(true)
    })
    return () => {
      vivo = false
    }
  }, [])

  // guarda a cada mudança (só o aberto)
  useEffect(() => {
    if (!pronto) return
    const n = negocios[modelo.id]
    if (!n) return
    try {
      localStorage.setItem(chaveDoNegocio(modelo.id), JSON.stringify(n))
      localStorage.setItem(CHAVE_DO_MODELO, modelo.id)
    } catch {
      // cheio ou bloqueado: vale só nesta visita
    }
  }, [negocios, modelo.id, pronto])

  const mudar = useCallback(
    (fazer: (n: Negocio) => Negocio) =>
      setNegocios((antes) => {
        const atual = antes[modelo.id] ?? modelo.novo()
        const novo = fazer(atual)
        return novo === atual ? antes : { ...antes, [modelo.id]: novo }
      }),
    [modelo],
  )

  const escolherModelo = (id: string) => {
    const m = modelos.find((x) => x.id === id)
    if (!m) return
    setModeloId(m.id)
    setNegocios((antes) =>
      antes[m.id] ? antes : { ...antes, [m.id]: lerGuardado(m) },
    )
    setDia(hojeISO())
  }

  /** Apaga o que foi feito neste modelo e volta ao começo (em branco ou à ficha do Dave). */
  const recomecar = () => {
    try {
      localStorage.removeItem(chaveDoNegocio(modelo.id))
    } catch {
      // nada guardado
    }
    setNegocios((antes) => ({ ...antes, [modelo.id]: modelo.novo() }))
    setDia(hojeISO())
  }

  const lista = useMemo(
    () =>
      modelos.map(({ id, nome, descricao, criada }) => ({
        id,
        nome,
        descricao,
        criada,
      })),
    [modelos],
  )

  return {
    pronto,
    modelos: lista,
    modeloId: modelo.id,
    escolherModelo,
    atualizarModelos,
    negocio,
    mudar,
    recomecar,
    modulo,
    escolherModulo: setModulo,
    dia,
    escolherDia: setDia,
  }
}

export type Suite = ReturnType<typeof useSuiteDeDemonstracao>
