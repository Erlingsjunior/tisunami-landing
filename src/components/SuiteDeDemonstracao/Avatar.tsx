import type { CSSProperties } from 'react'
import { type Cliente, corDe, iniciais } from '@/utils/suite'
import { suiteStyles as s } from './SuiteDeDemonstracao.styles'

type Props = { cliente: Cliente | undefined; pequeno?: boolean }

// Só JSX: o rosto do cliente nas conversas. Com foto, a foto; sem foto, as
// iniciais na cor dele (sempre a mesma cor para a mesma pessoa).
export function Avatar({ cliente, pequeno = false }: Props) {
  if (!cliente)
    return <span className={s.avatar({ pequeno })} aria-hidden="true" />
  return cliente.foto ? (
    <img src={cliente.foto} alt="" className={s.avatar({ pequeno })} />
  ) : (
    <span
      className={s.avatar({ pequeno })}
      style={{ '--cor': corDe(cliente.id) } as CSSProperties}
      aria-hidden="true"
    >
      {iniciais(cliente.nome)}
    </span>
  )
}
