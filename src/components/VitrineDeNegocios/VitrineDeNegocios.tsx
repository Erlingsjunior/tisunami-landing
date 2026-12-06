import { useVitrineDeNegocios } from '@/hooks/useVitrineDeNegocios'
import { vitrineDeNegociosStyles as s } from './VitrineDeNegocios.styles'
import type { VitrineDeNegociosProps } from './VitrineDeNegocios.types'

/**
 * Vitrine da aba do Dave: vários tipos de negócio, cada um com a conversa do
 * chatbot acontecendo, a Suíte se atualizando e a equipe recebendo o aviso.
 */
export function VitrineDeNegocios(props: VitrineDeNegociosProps) {
  const v = useVitrineDeNegocios(props)
  const { dados, cena, quadro } = v
  const r = dados.rotulos

  return (
    <section
      ref={v.raizRef}
      id={dados.id}
      className={s.raiz}
      aria-labelledby={`${dados.id}-titulo`}
      onMouseEnter={v.segurar}
      onMouseLeave={v.soltar}
      onFocus={v.segurar}
      onBlur={v.aoSairDoFoco}
    >
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <span className={s.selo}>{dados.selo}</span>
          <h2 id={`${dados.id}-titulo`} className={s.titulo}>
            {dados.titulo}
          </h2>
          <p className={s.descricao}>{dados.descricao}</p>
        </header>

        <div className={s.barra}>
          <div
            role="tablist"
            aria-label={r.negocios}
            className={s.abas}
            onKeyDown={v.aoTeclarAbas}
          >
            {dados.cenas.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`${dados.id}-aba-${c.id}`}
                aria-selected={i === v.indice}
                aria-controls={`${dados.id}-cena`}
                tabIndex={i === v.indice ? 0 : -1}
                className={s.aba}
                onClick={() => v.irPara(i)}
              >
                <span className={s.abaIcone} aria-hidden="true">
                  {c.icone}
                </span>
                {c.nome}
              </button>
            ))}
          </div>
          <div className={s.controles}>
            <button
              type="button"
              className={s.controle}
              onClick={v.anterior}
              aria-label={r.anterior}
            >
              <Seta direcao="esquerda" />
            </button>
            <button
              type="button"
              className={s.controle}
              onClick={v.proximo}
              aria-label={r.proximo}
            >
              <Seta direcao="direita" />
            </button>
          </div>
        </div>

        <div
          id={`${dados.id}-cena`}
          role="tabpanel"
          aria-labelledby={`${dados.id}-aba-${cena.id}`}
          className={s.painel}
        >
          <p className={s.resumo}>
            <span className={s.resumoNome}>{cena.nome}.</span> {cena.resumo}
          </p>

          <div>
            <p className={s.rotuloColuna}>{r.conversa}</p>
            <div className={s.aparelho({ tela: cena.tela })}>
              <div className={s.topo}>
                <RostoDoBot />
                <div className={s.topoTexto}>
                  <span className={s.topoNome}>
                    {r.assistente} · {cena.rotuloTela}
                  </span>
                  <span className={s.topoStatus}>
                    <span className={s.pontoOnline} aria-hidden="true" />
                    {r.online}
                  </span>
                </div>
              </div>
              <ol className={s.conversa}>
                {quadro.falas.map((f, i) => (
                  <li
                    // biome-ignore lint/suspicious/noArrayIndexKey: a conversa é fixa, a ordem é a identidade
                    key={i}
                    className={s.bolha({ de: f.de })}
                    data-visivel={f.visivel || f.digitando}
                    aria-hidden={!f.visivel}
                  >
                    <span className={s.bolhaTexto} data-digitando={f.digitando}>
                      {f.frase}
                      {f.opcoes.length ? (
                        <span className={s.opcoes}>
                          {f.opcoes.map((o) => (
                            <span key={o} className={s.opcao}>
                              {o}
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </span>
                    {f.digitando ? (
                      <output className={s.digitando} aria-label={r.digitando}>
                        <span className={s.pontinho} />
                        <span className={s.pontinho2} />
                        <span className={s.pontinho3} />
                      </output>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
            {cena.tela === 'mesa' ? (
              <div className={s.pe} aria-hidden="true" />
            ) : null}
          </div>

          <div className={s.coluna}>
            <div>
              <p className={s.rotuloColuna}>{r.suite}</p>
              <div className={s.janela}>
                <div className={s.janelaTopo}>
                  <span className={s.bolinhas} aria-hidden="true">
                    <span className={s.bolinha} />
                    <span className={s.bolinha} />
                    <span className={s.bolinha} />
                  </span>
                  <span className={s.janelaTitulo}>
                    <span className={s.janelaFerramenta}>
                      {cena.suite.ferramenta}
                    </span>{' '}
                    · {cena.suite.titulo}
                  </span>
                </div>
                <ul className={s.itens}>
                  {quadro.itens.map((item) => (
                    <li
                      key={`${item.hora ?? ''}${item.texto}`}
                      className={s.item({ novo: item.novo })}
                      data-visivel={item.visivel}
                      aria-hidden={!item.visivel}
                    >
                      {item.hora ? (
                        <span className={s.itemHora}>{item.hora}</span>
                      ) : null}
                      <span className={s.itemCorpo}>
                        <span className={s.itemTexto}>{item.texto}</span>
                        {item.detalhe ? (
                          <span className={s.itemDetalhe}>{item.detalhe}</span>
                        ) : null}
                      </span>
                      <span className={s.itemSelos}>
                        {item.novo ? (
                          <span className={s.selo2}>🤖 {r.novo}</span>
                        ) : null}
                        {item.estado ? (
                          <span className={s.estado}>{item.estado}</span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className={s.rotuloColuna}>{r.equipe}</p>
              <div
                className={s.aviso}
                data-visivel={quadro.avisoVisivel}
                aria-hidden={!quadro.avisoVisivel}
              >
                <span className={s.avisoIcone} aria-hidden="true">
                  <svg
                    viewBox="0 0 16 16"
                    className={s.avisoSino}
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 2.5a3.5 3.5 0 0 0-3.5 3.5v2.6L3.2 11h9.6l-1.3-2.4V6A3.5 3.5 0 0 0 8 2.5ZM6.5 12.5a1.5 1.5 0 0 0 3 0"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className={s.avisoTexto}>
                  <span className={s.avisoQuem}>{cena.aviso.quem}</span>
                  <span className={s.avisoCorpo}>{cena.aviso.texto}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={s.rodape}>
          <p className={s.rodapeTexto}>{r.rodape}</p>
          {v.menosMovimento ? null : (
            <button
              type="button"
              className={s.pausa}
              onClick={v.alternarPausa}
              aria-pressed={v.pausado}
            >
              <svg
                viewBox="0 0 16 16"
                className={s.pausaIcone}
                fill="currentColor"
                aria-hidden="true"
              >
                {v.pausado ? (
                  <path d="M5 3.5v9l7-4.5z" />
                ) : (
                  <path d="M4.5 3h2.5v10H4.5zM9 3h2.5v10H9z" />
                )}
              </svg>
              {v.pausado ? r.continuar : r.pausar}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function Seta({ direcao }: { direcao: 'esquerda' | 'direita' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={s.controleIcone}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direcao === 'esquerda' ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Rostinho do assistente: balão com dois olhos e um sorriso, nas cores da marca. */
function RostoDoBot() {
  return (
    <svg viewBox="0 0 36 36" className={s.avatar} aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="var(--mar)" />
      <rect x="8" y="10" width="20" height="15" rx="6" fill="var(--onda)" />
      <circle cx="14" cy="17" r="1.8" fill="var(--abismo)" />
      <circle cx="22" cy="17" r="1.8" fill="var(--abismo)" />
      <path
        d="M14.5 21q3.5 2.4 7 0"
        stroke="var(--abismo)"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M12 25l-1.5 4 5-4z" fill="var(--onda)" />
    </svg>
  )
}
