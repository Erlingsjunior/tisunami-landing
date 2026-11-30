import { type FormEvent, useEffect, useRef, useState } from 'react'
import type { FaseDoGerador } from '@/components/GeradorDeCartao/GeradorDeCartao.types'
import type { Oceano } from '@/lib/oceano/criarOceano'
import {
  entrarNoGerador,
  gerarCartaoDaEquipe,
  situacaoDoGerador,
} from '@/services/cartaoDaEquipe'
import {
  type CartaoDaEquipeCampo,
  type CartaoGerado,
  cartaoDaEquipeSchema,
} from '@/services/cartaoDaEquipe.schema'
import type { CartaoGeradorTemplateProps } from '@/templates/CartaoGeradorTemplate/CartaoGeradorTemplate.types'
import { montarCartaoDaEquipe } from '@/utils/cartaoDaEquipe'
import { lerCartaoSalvo, salvarCartao } from '@/utils/cartaoSalvo'
import { errosPorCampo, lerFormulario } from '@/utils/formulario'
import { formatarTelefone } from '@/utils/telefone'

type Fase = FaseDoGerador | 'cartao'

/**
 * Toda a lógica da tela do gerador: descobre se o navegador já tem um cartão,
 * confere o código da equipe, valida o formulário, pede ao servidor o código
 * assinado do cartão e guarda o resultado neste navegador.
 */
export function useCartaoGerador(dados: CartaoGeradorTemplateProps) {
  const [fase, setFase] = useState<Fase>('carregando')
  const [cartao, setCartao] = useState<CartaoGerado | null>(null)
  const [erros, setErros] = useState<
    Partial<Record<CartaoDaEquipeCampo, string>>
  >({})
  const [codigoErrado, setCodigoErrado] = useState(false)
  const [falhou, setFalhou] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const oceanoRef = useRef<Oceano | null>(null)

  // Pergunta ao servidor em que pé está o gerador: fechado, pedindo o código
  // ou já liberado para este navegador.
  const abrirGerador = async () => {
    setFase('carregando')
    try {
      const situacao = await situacaoDoGerador()
      if (!situacao.ativo) setFase('inativo')
      else setFase(situacao.liberado ? 'formulario' : 'portao')
    } catch {
      setFase('portao')
    }
  }

  // Na chegada: se este navegador já tem um cartão, é ele que aparece.
  // biome-ignore lint/correctness/useExhaustiveDependencies: roda uma vez, quando a página abre
  useEffect(() => {
    const salvo = lerCartaoSalvo()
    if (salvo) {
      setCartao(salvo)
      setFase('cartao')
    } else {
      abrirGerador()
    }
  }, [])

  const aoEntrar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (ocupado) return
    const codigo = String(
      new FormData(evento.currentTarget).get('codigo') ?? '',
    )
    setOcupado(true)
    try {
      const { liberado } = await entrarNoGerador({ data: { codigo } })
      setCodigoErrado(!liberado)
      if (liberado) setFase('formulario')
    } catch {
      setCodigoErrado(true)
    } finally {
      setOcupado(false)
    }
  }

  const aoGerar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (ocupado) return
    const formulario = evento.currentTarget
    const validacao = cartaoDaEquipeSchema.safeParse(lerFormulario(formulario))

    if (!validacao.success) {
      const encontrados = errosPorCampo<CartaoDaEquipeCampo>(
        validacao.error,
        dados.gerador.formulario.erros,
      )
      setErros(encontrados)
      // Leva o foco ao primeiro campo com problema.
      const primeiro = Object.keys(encontrados)[0]
      formulario.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus()
      return
    }

    setErros({})
    setFalhou(false)
    setOcupado(true)
    try {
      const resposta = await gerarCartaoDaEquipe({ data: validacao.data })
      if (resposta.codigo && resposta.dados) {
        const novo = { ...resposta.dados, codigo: resposta.codigo }
        salvarCartao(novo)
        setCartao(novo)
        setFase('cartao')
      } else {
        // O passe da equipe venceu: volta à porta.
        setFase('portao')
      }
    } catch {
      setFalhou(true)
    } finally {
      setOcupado(false)
    }
  }

  // Corrigiu o campo? O aviso dele some na hora.
  const aoMudar = (evento: FormEvent<HTMLFormElement>) => {
    const campo = (evento.target as HTMLInputElement)
      .name as CartaoDaEquipeCampo
    if (erros[campo]) setErros((atuais) => ({ ...atuais, [campo]: undefined }))
  }

  // "Gerar outro cartão": o formulário volta, já com os dados do cartão atual.
  const gerarOutro = () => {
    setErros({})
    setFalhou(false)
    abrirGerador()
  }

  const voltarAoCartao = () => setFase('cartao')

  const registrarOceano = (oceano: Oceano) => {
    oceanoRef.current = oceano
  }

  // A cada virada do cartão, um pulso elétrico cruza o mar.
  const pulsarOMar = () => oceanoRef.current?.dispararPulso()

  const mostrandoCartao = fase === 'cartao' && cartao !== null

  return {
    titulo: dados.titulo,
    marca: dados.marca,
    atalho: dados.atalho,
    acao: mostrandoCartao
      ? { rotulo: dados.gerarOutro, aoClicar: gerarOutro }
      : undefined,
    cartaoPronto: mostrandoCartao ? montarCartaoDaEquipe(cartao) : null,
    gerador: {
      ...dados.gerador,
      fase: fase === 'cartao' ? ('carregando' as const) : fase,
      inicial: cartao
        ? { ...cartao, telefone: formatarTelefone(cartao.telefone) }
        : {},
      erros,
      codigoErrado,
      falhou,
      ocupado,
      temCartao: cartao !== null,
      aoEntrar,
      aoGerar,
      aoMudar,
      aoVoltar: voltarAoCartao,
    },
    registrarOceano,
    pulsarOMar,
  }
}
