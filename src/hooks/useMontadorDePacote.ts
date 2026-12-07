import { useMemo, useState } from 'react'
import { descontoEmReais } from '@/utils/dinheiro'

type Entrada = {
  tipos: readonly { id: string; borai: boolean }[]
  base: number
  pecas: readonly { id: string; preco: number }[]
  desconto: number
}

/**
 * Pensa o "Monte seu pacote": o tipo de negócio, as peças ligadas, a chave
 * "Estou no Boraí" e o total. A chave só vale para quem recebe viajantes;
 * trocar para outro tipo esconde a chave e tira o desconto.
 */
export function useMontadorDePacote({ tipos, base, pecas, desconto }: Entrada) {
  const [tipo, setTipo] = useState(tipos[0]?.id ?? '')
  const [ligadas, setLigadas] = useState<ReadonlySet<string>>(() => new Set())
  const [noBorai, setNoBorai] = useState(false)

  const aceitaBorai = tipos.find((t) => t.id === tipo)?.borai ?? false
  const comDesconto = aceitaBorai && noBorai

  const conta = useMemo(() => {
    const soma =
      base +
      pecas.reduce(
        (total, peca) => total + (ligadas.has(peca.id) ? peca.preco : 0),
        0,
      )
    const menos = comDesconto ? descontoEmReais(soma, desconto) : 0
    return { soma, menos, total: soma - menos }
  }, [base, pecas, ligadas, comDesconto, desconto])

  const alternarPeca = (id: string) =>
    setLigadas((antes) => {
      const depois = new Set(antes)
      if (depois.has(id)) depois.delete(id)
      else depois.add(id)
      return depois
    })

  return {
    tipo,
    escolherTipo: setTipo,
    ligadas,
    alternarPeca,
    aceitaBorai,
    noBorai: comDesconto,
    alternarBorai: () => setNoBorai((antes) => !antes),
    ...conta,
  }
}
