import { cartaoNumeroStyles as s } from './CartaoNumero.styles'
import type { CartaoNumeroProps } from './CartaoNumero.types'

// Só JSX. Quem anima o número (data-valor) e o brilho é o hook do deck.
export function CartaoNumero({
  valor,
  marcador = '',
  unidade,
  rotulo,
  contexto,
  origem,
  posicao,
}: CartaoNumeroProps) {
  return (
    <article className={s.raiz}>
      <div className={s.brilho} aria-hidden="true" />
      <header className={s.topo}>
        <span className={s.origem}>{origem}</span>
        <span className={s.posicao}>{posicao}</span>
      </header>
      <div className={s.centro}>
        <p className={s.numero}>
          <span>
            <span data-valor={valor}>{valor}</span>
            {marcador}
          </span>
          <span className={s.unidade}>{unidade}</span>
        </p>
        <h3 className={s.rotulo}>{rotulo}</h3>
      </div>
      <p className={s.contexto}>{contexto}</p>
    </article>
  )
}
