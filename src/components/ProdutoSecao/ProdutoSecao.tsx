import { useCartoesQueAbrem } from '@/hooks/useCartoesQueAbrem'
import { produtoSecaoStyles as s } from './ProdutoSecao.styles'
import type { ProdutoSecaoProps } from './ProdutoSecao.types'

// Só JSX: seção de texto de um produto (passos numerados ou grade de recursos).
// Cartões com detalhe abrem no clique (um de cada vez) e mostram mais.
export function ProdutoSecao({
  id,
  selo,
  titulo,
  descricao,
  formato,
  rotuloExemplo,
  nota,
  itens,
  children,
}: ProdutoSecaoProps) {
  const cartoes = useCartoesQueAbrem()

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          {descricao ? <p className={s.descricao}>{descricao}</p> : null}
        </header>
        {children ? <div className={s.palco}>{children}</div> : null}
        <ol className={s.lista({ formato })}>
          {itens.map((item, indice) => {
            const chave = `${id}-${indice}`
            const aberto = cartoes.aberto === chave
            return (
              <li
                key={item.titulo}
                className={s.item({ abre: Boolean(item.detalhe), aberto })}
              >
                {formato === 'passos' ? (
                  <span className={s.ordem}>
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                ) : null}
                <h3 className={s.itemTitulo}>
                  {item.detalhe ? (
                    <button
                      type="button"
                      className={s.gatilho}
                      aria-expanded={aberto}
                      aria-controls={`${chave}-mais`}
                      onClick={() => cartoes.alternar(chave)}
                    >
                      {item.titulo}
                      <span
                        className={s.sinal({ aberto })}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    item.titulo
                  )}
                </h3>
                <p className={s.itemDescricao}>{item.descricao}</p>
                {item.detalhe ? (
                  <div
                    id={`${chave}-mais`}
                    className={s.gaveta({ aberto })}
                    inert={!aberto}
                  >
                    <div className={s.gavetaMiolo}>
                      <p className={s.detalhe}>{item.detalhe}</p>
                      {item.exemplo ? (
                        <p className={s.exemplo}>
                          {rotuloExemplo ? (
                            <span className={s.exemploRotulo}>
                              {rotuloExemplo}
                            </span>
                          ) : null}
                          {item.exemplo}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ol>
        {nota ? <p className={s.nota}>{nota}</p> : null}
      </div>
    </section>
  )
}
