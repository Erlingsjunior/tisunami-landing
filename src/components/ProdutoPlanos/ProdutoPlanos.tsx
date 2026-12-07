import { ArrowRight } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { FalarComPessoa } from '@/components/FalarComPessoa/FalarComPessoa'
import { useCarrosselDePlanos } from '@/hooks/useCarrosselDePlanos'
import { produtoPlanosStyles as s } from './ProdutoPlanos.styles'
import type { ProdutoPlanosProps } from './ProdutoPlanos.types'

// Só JSX: os planos de um produto. Na tela larga, grade: o botão de cada
// cartão sobe enchendo de água no hover/foco (no lugar, uma dica discreta).
// No celular, fila que desliza (useCarrosselDePlanos): só o cartão do centro
// mostra o botão; começa no plano recomendado.
export function ProdutoPlanos({
  id,
  selo,
  titulo,
  descricao,
  planos,
  nota,
  faixa,
  pessoa,
}: ProdutoPlanosProps) {
  const recomendado = Math.max(
    0,
    planos.findIndex((plano) => plano.destaque),
  )
  const fila = useCarrosselDePlanos(recomendado)

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>
        </header>
        {faixa ? (
          <p className={s.faixa}>
            <strong className={s.faixaTitulo}>{faixa.titulo}</strong>{' '}
            {faixa.texto}
          </p>
        ) : null}
        <div ref={fila.trilhoRef} className={s.grade}>
          {planos.map((plano, i) => {
            const destaque = plano.destaque ?? false
            return (
              <article
                key={plano.nome}
                className={s.plano({ destaque })}
                data-centro={i === fila.atual}
              >
                <h3 className={s.nome}>{plano.nome}</h3>
                <p>
                  <span className={s.preco}>{plano.preco}</span>{' '}
                  <span className={s.periodo}>{plano.periodo}</span>
                </p>
                {plano.realce ? (
                  <p className={s.realce}>{plano.realce}</p>
                ) : null}
                <ul className={s.itens}>
                  {plano.itens.map((item) => (
                    <li key={item} className={s.item}>
                      {item}
                    </li>
                  ))}
                </ul>
                {plano.rodape ? (
                  <p className={s.rodape}>{plano.rodape}</p>
                ) : null}
                <div className={s.acao}>
                  <span className={s.dica} aria-hidden="true">
                    {plano.acao.rotulo}
                    <ArrowRight className={s.dicaSeta} />
                  </span>
                  <div className={s.botao}>
                    <BotaoDeAgua
                      rotulo={plano.acao.rotulo}
                      href={plano.acao.href}
                      variante={destaque ? 'cheio' : 'vidro'}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div className={s.pontos}>
          {planos.map((plano, i) => (
            <button
              key={plano.nome}
              type="button"
              className={s.ponto({ ativo: i === fila.atual })}
              aria-label={plano.nome}
              aria-current={i === fila.atual}
              onClick={() => fila.irPara(i)}
            />
          ))}
        </div>
        <p className={s.nota}>{nota}</p>
        {pessoa ? <FalarComPessoa {...pessoa} /> : null}
      </div>
    </section>
  )
}
