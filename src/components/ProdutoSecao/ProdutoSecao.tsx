import { produtoSecaoStyles as s } from './ProdutoSecao.styles'
import type { ProdutoSecaoProps } from './ProdutoSecao.types'

// Só JSX: seção de texto de um produto (passos numerados ou grade de recursos).
export function ProdutoSecao({
  id,
  selo,
  titulo,
  descricao,
  formato,
  itens,
}: ProdutoSecaoProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          {descricao ? <p className={s.descricao}>{descricao}</p> : null}
        </header>
        <ol className={s.lista({ formato })}>
          {itens.map((item, indice) => (
            <li key={item.titulo} className={s.item}>
              {formato === 'passos' ? (
                <span className={s.ordem}>
                  {String(indice + 1).padStart(2, '0')}
                </span>
              ) : null}
              <h3 className={s.itemTitulo}>{item.titulo}</h3>
              <p className={s.itemDescricao}>{item.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
