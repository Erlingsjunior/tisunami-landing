import {
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from 'react'
import type { Oceano } from '@/lib/oceano/criarOceano'
import {
  abrirCartaoDaEquipe,
  type CartaoDoTime,
} from '@/services/cartaoDaEquipe'
import type { CartaoGeradorTemplateProps } from '@/templates/CartaoGeradorTemplate/CartaoGeradorTemplate.types'
import { montarCartaoDaEquipe } from '@/utils/cartaoDaEquipe'
import { lerCartaoSalvo, salvarCartao } from '@/utils/cartaoSalvo'

type Fase = 'carregando' | 'codigo' | 'cartao'

// O código só tem letras e números; o resto que a pessoa digitar ou colar é ignorado.
const limpar = (texto: string) => texto.replace(/[^a-z0-9]/gi, '').toUpperCase()

/**
 * Toda a lógica da tela /cartao: descobre se o navegador já tem um cartão,
 * cuida das caixas do código (andar, apagar, colar), busca o cartão no
 * servidor quando o código fica completo e guarda o resultado neste navegador.
 */
export function useCartaoGerador(dados: CartaoGeradorTemplateProps) {
  const { tamanho } = dados.gerador
  const vazio = () => Array.from({ length: tamanho }, () => '')
  const [fase, setFase] = useState<Fase>('carregando')
  const [cartao, setCartao] = useState<CartaoDoTime | null>(null)
  const [letras, setLetras] = useState<string[]>(vazio)
  const [codigoErrado, setCodigoErrado] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const caixas = useRef<(HTMLInputElement | null)[]>([])
  const oceanoRef = useRef<Oceano | null>(null)

  // Na chegada: se este navegador já tem um cartão, é ele que aparece.
  useEffect(() => {
    const salvo = lerCartaoSalvo()
    if (salvo) setCartao(salvo)
    setFase(salvo ? 'cartao' : 'codigo')
  }, [])

  const focar = (posicao: number) =>
    caixas.current[Math.max(0, Math.min(posicao, tamanho - 1))]?.focus()

  // Código completo: busca o cartão. Não achou, limpa as caixas e avisa.
  const buscar = async (codigo: string) => {
    setOcupado(true)
    setCodigoErrado(false)
    let achado: CartaoDoTime | null = null
    try {
      achado = await abrirCartaoDaEquipe({ data: { codigo } })
    } catch {
      achado = null
    }
    setOcupado(false)
    if (achado) {
      salvarCartao(achado)
      setCartao(achado)
      setLetras(vazio())
      setFase('cartao')
      return
    }
    setCodigoErrado(true)
    setLetras(vazio())
    // As caixas voltam a aceitar digitação no próximo quadro.
    window.requestAnimationFrame(() => focar(0))
  }

  // Escreve a partir de uma caixa (uma letra digitada ou um código colado).
  const escrever = (posicao: number, texto: string) => {
    const novas = [...letras]
    const entrada = limpar(texto).slice(0, tamanho - posicao)
    for (let i = 0; i < entrada.length; i++) novas[posicao + i] = entrada[i]
    setLetras(novas)
    setCodigoErrado(false)
    if (novas.every(Boolean)) buscar(novas.join(''))
    else focar(posicao + entrada.length)
  }

  const aoDigitar =
    (posicao: number) => (evento: FormEvent<HTMLInputElement>) => {
      const texto = limpar(evento.currentTarget.value)
      if (!texto) {
        setLetras(letras.map((letra, i) => (i === posicao ? '' : letra)))
        return
      }
      // Se a caixa já tinha letra, vale a que acabou de entrar.
      escrever(posicao, texto.length > 1 ? texto.slice(-1) : texto)
    }

  const aoTeclar =
    (posicao: number) => (evento: KeyboardEvent<HTMLInputElement>) => {
      if (evento.key === 'Backspace' && !letras[posicao] && posicao > 0) {
        evento.preventDefault()
        setLetras(letras.map((letra, i) => (i === posicao - 1 ? '' : letra)))
        focar(posicao - 1)
      }
      if (evento.key === 'ArrowLeft') focar(posicao - 1)
      if (evento.key === 'ArrowRight') focar(posicao + 1)
    }

  const aoColar = (evento: ClipboardEvent<HTMLInputElement>) => {
    evento.preventDefault()
    escrever(0, evento.clipboardData.getData('text'))
  }

  const registrarCaixa =
    (posicao: number) => (caixa: HTMLInputElement | null) => {
      caixas.current[posicao] = caixa
    }

  // "Gerar outro cartão": as caixas voltam, vazias.
  const gerarOutro = () => {
    setLetras(vazio())
    setCodigoErrado(false)
    setFase('codigo')
    window.requestAnimationFrame(() => focar(0))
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
      fase: fase === 'codigo' ? ('codigo' as const) : ('carregando' as const),
      letras,
      codigoErrado,
      ocupado,
      temCartao: cartao !== null,
      registrarCaixa,
      aoDigitar,
      aoTeclar,
      aoColar,
      aoVoltar: voltarAoCartao,
    },
    registrarOceano,
    pulsarOMar,
  }
}
