import { produtoPlanosStyles as s } from './ProdutoPlanos.styles'
import type { ProdutoPlanosProps } from './ProdutoPlanos.types'

// Só JSX: tabela de planos de um produto.
export function ProdutoPlanos({
  id,
  selo,
  titulo,
  descricao,
  planos,
  nota,
}: ProdutoPlanosProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>
        </header>
        <div className={s.grade}>
          {planos.map((plano) => {
            const destaque = plano.destaque ?? false
            return (
              <article key={plano.nome} className={s.plano({ destaque })}>
                <h3 className={s.nome}>{plano.nome}</h3>
                <p>
                  <span className={s.preco}>{plano.preco}</span>{' '}
                  <span className={s.periodo}>{plano.periodo}</span>
                </p>
                <ul className={s.itens}>
                  {plano.itens.map((item) => (
                    <li key={item} className={s.item}>
                      {item}
                    </li>
                  ))}
                </ul>
                <a className={s.acao({ destaque })} href={plano.acao.href}>
                  {plano.acao.rotulo}
                </a>
              </article>
            )
          })}
        </div>
        <p className={s.nota}>{nota}</p>
      </div>
    </section>
  )
}
