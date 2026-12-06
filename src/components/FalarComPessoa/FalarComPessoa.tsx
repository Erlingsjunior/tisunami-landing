import { Headset } from 'lucide-react'
import { falarComPessoaStyles as s } from './FalarComPessoa.styles'
import type { FalarComPessoaProps } from './FalarComPessoa.types'

// Só JSX: "Precisa de uma pessoa? … Falar com uma pessoa".
export function FalarComPessoa({ texto, rotulo, href }: FalarComPessoaProps) {
  return (
    <p className={s.raiz}>
      <Headset className={s.icone} aria-hidden="true" />
      {texto}{' '}
      <a className={s.link} href={href}>
        {rotulo}
      </a>
    </p>
  )
}
