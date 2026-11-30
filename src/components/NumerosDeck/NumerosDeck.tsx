import { CartaoNumero } from '@/components/CartaoNumero/CartaoNumero'
import { useNumerosDeck } from '@/hooks/useNumerosDeck'
import { numerosDeckStyles as s } from './NumerosDeck.styles'
import type { NumerosDeckProps } from './NumerosDeck.types'

// Só JSX. Giro automático, arraste, inclinação e contagem moram em useNumerosDeck.
export function NumerosDeck({
  id,
  selo,
  titulo,
  descricao,
  itens,
  intervaloMs = 4200,
  rotulos,
}: NumerosDeckProps) {
  const deck = useNumerosDeck({ total: itens.length, intervaloMs })
  const idTitulo = `${id}-titulo`
  const itemAtivo = itens[deck.ativo]

  return (
    <section
      ref={deck.raizRef}
      id={id}
      className={s.raiz}
      aria-labelledby={idTitulo}
    >
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo} data-deck-entra>
            {selo}
          </p>
          <h2 id={idTitulo} className={s.titulo} data-deck-entra>
            {titulo}
          </h2>
          <p className={s.descricao} data-deck-entra>
            {descricao}
          </p>
        </header>

        {/* biome-ignore lint/a11y/useSemanticElements: carrossel é um grupo rotulado, não um fieldset */}
        <div
          className={s.palco}
          role="group"
          aria-roledescription="carrossel"
          aria-label={rotulos.deck}
          data-deck-palco
        >
          <ul className={s.pilha}>
            {itens.map((item, indice) => (
              <li
                key={item.id}
                className={s.cartao}
                data-cartao={indice}
                aria-hidden={indice !== deck.ativo}
              >
                <div className={s.inclina} data-inclina>
                  <CartaoNumero
                    {...item}
                    posicao={`${indice + 1} / ${itens.length}`}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.controles} data-deck-entra>
          <div className={s.indicadores}>
            {itens.map((item, indice) => (
              <button
                key={item.id}
                type="button"
                className={s.indicador}
                aria-label={`${rotulos.irPara} ${indice + 1}`}
                aria-current={indice === deck.ativo ? 'true' : undefined}
                onClick={() => deck.irPara(indice)}
              >
                <span className={s.trilho}>
                  <span
                    className={s.preenchimento}
                    data-preenchimento={indice}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className={s.botoes}>
            <button
              type="button"
              className={s.botao({ ativo: deck.pausado })}
              aria-label={deck.pausado ? rotulos.retomar : rotulos.pausar}
              aria-pressed={deck.pausado}
              onClick={deck.alternarPausa}
            >
              <svg
                className={s.icone}
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                {deck.pausado ? (
                  <path d="M4 2.5v11l9-5.5-9-5.5Z" />
                ) : (
                  <path d="M3.5 2.5h3v11h-3v-11Zm6 0h3v11h-3v-11Z" />
                )}
              </svg>
            </button>
            <button
              type="button"
              className={s.botao()}
              aria-label={rotulos.anterior}
              onClick={deck.anterior}
            >
              <svg
                className={s.icone}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3 5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className={s.botao()}
              aria-label={rotulos.proximo}
              onClick={deck.proximo}
            >
              <svg
                className={s.icone}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m6 3 5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Leitores de tela só ouvem a troca quando o giro está pausado. */}
        <p className={s.anuncio} aria-live={deck.pausado ? 'polite' : 'off'}>
          {itemAtivo
            ? `${itemAtivo.valor}${itemAtivo.marcador ?? ''} ${itemAtivo.unidade} ${itemAtivo.rotulo}. ${itemAtivo.contexto}`
            : ''}
        </p>
      </div>
    </section>
  )
}
