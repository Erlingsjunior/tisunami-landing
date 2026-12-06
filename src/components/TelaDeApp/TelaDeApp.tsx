import { Check, Sparkles } from 'lucide-react'
import type { CSSProperties } from 'react'
import { telaDeAppStyles as s } from './TelaDeApp.styles'
import type { TelaDeAppProps } from './TelaDeApp.types'

const em = (segundos: number) =>
  ({ '--atraso': `${segundos.toFixed(2)}s` }) as CSSProperties

// Só JSX: um app do Microsoft 365 em miniatura, com o Copilot fazendo o
// pedido na hora (as peças surgem em sequência pelo CSS, a partir do atraso).
export function TelaDeApp({
  app,
  pedido,
  titulo,
  itens,
  atraso,
}: TelaDeAppProps) {
  return (
    <div className={s.raiz}>
      <div className={s.barra}>
        <span className={s.pontos} aria-hidden="true">
          <span className={s.ponto} />
          <span className={s.ponto} />
          <span className={s.ponto} />
        </span>
        <span className={s.app}>{app}</span>
        <span className={s.copilot}>
          <Sparkles className={s.copilotIcone} aria-hidden="true" />
          Copilot
        </span>
      </div>
      <div className={s.corpo}>
        <p className={s.pedido} style={em(atraso)}>
          “{pedido}”
        </p>
        <p className={s.pensando} style={em(atraso + 0.35)} aria-hidden="true">
          <span className={s.pensandoPonto} />
          <span className={`${s.pensandoPonto} [animation-delay:0.15s]`} />
          <span className={`${s.pensandoPonto} [animation-delay:0.3s]`} />
        </p>
        <p className={s.titulo} style={em(atraso + 0.7)}>
          {titulo}
        </p>
        <ul className={s.itens}>
          {itens.map((item, i) => (
            <li
              key={item.nome}
              className={s.item}
              style={em(atraso + 0.9 + i * 0.3)}
            >
              {item.valor === undefined ? (
                <>
                  <span className={s.marca} aria-hidden="true">
                    <Check className={s.marcaIcone} strokeWidth={3.5} />
                  </span>
                  {item.nome}
                </>
              ) : (
                <>
                  <span className={s.nome}>{item.nome}</span>
                  <span className={s.trilho} aria-hidden="true">
                    <span
                      className={s.barraValor}
                      style={
                        {
                          '--valor': `${item.valor}%`,
                          '--atraso': `${(atraso + 1 + i * 0.3).toFixed(2)}s`,
                        } as CSSProperties
                      }
                    />
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
