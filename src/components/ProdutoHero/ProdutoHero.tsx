import { Link } from '@tanstack/react-router'
import { produtoHeroStyles as s } from './ProdutoHero.styles'
import type { ProdutoHeroProps } from './ProdutoHero.types'

// Só JSX: abertura da página de um produto da casa.
export function ProdutoHero({
  selo,
  titulo,
  apoio,
  acoes,
  assinatura,
}: ProdutoHeroProps) {
  return (
    <section className={s.raiz} aria-label={selo}>
      <div className={s.fundo} aria-hidden="true" />
      <div className={s.corrente} aria-hidden="true">
        <span className={s.fio({ camada: 'fundo' })} />
        <span className={s.fio({ camada: 'meio' })} />
        <span className={s.fio({ camada: 'frente' })} />
      </div>
      <div className={s.miolo}>
        <Link className={s.assinatura} to={assinatura.href}>
          {assinatura.texto}
        </Link>
        <p className={s.selo}>{selo}</p>
        <h1 className={s.titulo}>
          {titulo.map((linha) => (
            <span
              key={linha.texto}
              className={s.linha({ destaque: linha.destaque ?? false })}
            >
              {linha.texto}
            </span>
          ))}
        </h1>
        <p className={s.apoio}>{apoio}</p>
        <div className={s.acoes}>
          {acoes.map((acao) => (
            <a
              key={acao.href}
              className={s.acao({ primaria: acao.primaria ?? false })}
              href={acao.href}
            >
              {acao.rotulo}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
