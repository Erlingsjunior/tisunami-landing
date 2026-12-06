import type { ReactNode } from 'react'
import type { FormaDaSeta, Lado } from '@/utils/curvaDeMao'

/** Devolve o elemento na hora (a seta mede a cada quadro). */
export type Alvo = () => Element | null | undefined

export type SetaVivaProps = {
  /** De onde a seta sai. */
  de: Alvo
  /** Onde a seta chega. */
  para: Alvo
  /** Caixa que prende a saída (ex.: o chat que rola); opcional. */
  dentroDe?: Alvo
  /** Acende: a linha se desenha, a gota corre e o brilho fica correndo. */
  acesa: boolean
  /** Para que lado a curva estufa; no celular alterne 1 e -1 para a seta balançar. */
  lado?: Lado
  /** `contorno` dá a volta por fora (um embaixo do outro); padrão `auto`. */
  forma?: FormaDaSeta
  /** Quanto a gota leva para correr a seta. Padrão 900 ms. */
  duracaoMs?: number
}

export type CamadaDeSetasProps = {
  children: ReactNode
}
