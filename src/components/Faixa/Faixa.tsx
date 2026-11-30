import { faixaStyles as s } from './Faixa.styles'
import type { FaixaProps } from './Faixa.types'

// Só JSX. O movimento é uma animação CSS; não há hook.
export function Faixa({ rotulo, itens }: FaixaProps) {
  return (
    <section className={s.raiz} aria-label={rotulo}>
      <div className={s.trilho}>
        <ul className={s.grupo}>
          {itens.map((item) => (
            <li key={item} className={s.item}>
              {item}
              <span className={s.onda} aria-hidden="true">
                ≈
              </span>
            </li>
          ))}
        </ul>
        <ul className={s.copia} aria-hidden="true">
          {itens.map((item) => (
            <li key={item} className={s.item}>
              {item}
              <span className={s.onda}>≈</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
