import { ArrowUpRight } from 'lucide-react'
import { PilulaDeAgua } from '@/components/PilulaDeAgua/PilulaDeAgua'
import { botaoDeAguaStyles as s } from './BotaoDeAgua.styles'
import type { BotaoDeAguaProps } from './BotaoDeAgua.types'

// Só JSX: uma pílula igual à aba aberta da ampola, cheia do mesmo mar
// (PilulaDeAgua). Com href é link; sem href é botão de formulário.
export function BotaoDeAgua({
  rotulo,
  href,
  variante = 'cheio',
  externo = false,
  tipo = 'button',
  desativado = false,
  aoClicar,
  tamanho = 'normal',
  icone: Icone,
  titulo,
}: BotaoDeAguaProps) {
  const miolo = (
    <>
      <PilulaDeAgua />
      <span className={s.varre} aria-hidden="true" />
      {Icone ? <Icone className={s.icone} aria-hidden="true" /> : null}
      <span className={s.rotulo}>{rotulo}</span>
      {externo ? <ArrowUpRight className={s.seta} aria-hidden="true" /> : null}
    </>
  )

  if (!href) {
    return (
      <button
        className={s.raiz({ variante, tamanho })}
        type={tipo === 'submit' ? 'submit' : 'button'}
        disabled={desativado}
        title={titulo}
        onClick={aoClicar}
      >
        {miolo}
      </button>
    )
  }
  return (
    <a
      className={s.raiz({ variante, tamanho })}
      href={href}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {miolo}
    </a>
  )
}
