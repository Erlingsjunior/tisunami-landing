import type { ReactNode } from 'react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { CamadaDeSetas, SetaViva } from '@/components/SetaViva/SetaViva'
import {
  useBotaoRedondo,
  useVitrineDeNegocios,
} from '@/hooks/useVitrineDeNegocios'
import { vitrineDeNegociosStyles as s } from './VitrineDeNegocios.styles'
import type { VitrineDeNegociosProps } from './VitrineDeNegocios.types'

/**
 * Vitrine da aba do Dave: o título que vende, os benefícios e um carrossel de
 * negócios em que o fluxo se monta na tela: o cliente pede no chat, uma gota
 * corre pela seta curva (SetaViva) da fala que confirma até o item novo da
 * Suíte, e outra dá a volta até a equipe (o aviso chega). Fecha com um painel simples; o clímax da aba é a ChamadaFinal.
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
        <div className={s.abertura}>
          <header className={s.cabecalho}>
            <span className={s.selo}>{dados.selo}</span>
            <h2 id={`${dados.id}-titulo`} className={s.titulo}>
              {dados.titulo}
            </h2>
            <p className={s.descricao}>{dados.descricao}</p>
          </header>
          <ul className={s.beneficios}>
            {dados.beneficios.map((b) => (
              <li key={b.titulo} className={s.beneficio}>
                <span className={s.beneficioIcone} aria-hidden="true">
                  <IconeDeBeneficio icone={b.icone} />
                </span>
                <span className={s.beneficioTitulo}>{b.titulo}</span>
                <span className={s.beneficioCorpo}>{b.texto}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={v.trilhoRef} className={s.abasTrilho}>
          <div
            ref={v.abasRef}
            role="tablist"
            aria-label={r.negocios}
            className={s.abas}
            data-agua={v.aguaDasAbas.viva ? 'viva' : undefined}
            onKeyDown={v.aoTeclarAbas}
          >
            <canvas ref={v.aguaDasAbas.canvasRef} className={s.aguaViva} />
            <span
              className={s.abaAgua}
              style={v.estiloDaPilula}
              data-pronta={v.pilulaPronta}
              aria-hidden="true"
            />
            <span className={s.abasBrilho} aria-hidden="true" />
            {dados.cenas.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                data-gota
                id={`${dados.id}-aba-${c.id}`}
                aria-selected={i === v.escolhido}
                aria-controls={`${dados.id}-cena`}
                tabIndex={i === v.escolhido ? 0 : -1}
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
        </div>

        <div
          ref={v.palcoRef}
          key={cena.id}
          id={`${dados.id}-cena`}
          role="tabpanel"
          aria-labelledby={`${dados.id}-aba-${cena.id}`}
          className={s.palco}
          data-saindo={v.saindo}
          data-foco={quadro.foco}
          onTouchStart={v.aoComecarToque}
          onTouchEnd={v.aoTerminarToque}
        >
          <CamadaDeSetas>
            {v.setas.map((seta, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: são sempre as mesmas três setas
              <SetaViva key={i} {...seta} />
            ))}
          </CamadaDeSetas>

          <div ref={v.cartazRef} className={s.cartaz}>
            <div className={s.quadro} data-paralaxe="0.15">
              <img
                src={cena.foto}
                alt={cena.legenda}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className={s.foto}
              />
              <span className={s.fotoSombra} aria-hidden="true" />
              {cena.destaque ? (
                <span className={s.seloDestaque}>{r.destaque}</span>
              ) : null}
            </div>
            <div className={s.cartazTexto}>
              <h3 className={s.cartazNome}>{cena.nome}</h3>
              <p className={s.cartazResumo}>{cena.resumo}</p>
            </div>
          </div>

          <div className={s.colunaConversa}>
            <Passo numero={1} texto={r.conversa} aceso={v.fase >= 0} />
            <div
              ref={v.aparelhoRef}
              className={s.aparelho({ tela: cena.tela })}
            >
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
              <ol ref={v.conversaRef} className={s.conversa}>
                {quadro.falas.map((f, i) =>
                  f.visivel || f.digitando ? (
                    <li
                      // biome-ignore lint/suspicious/noArrayIndexKey: a conversa é fixa, a ordem é a identidade
                      key={i}
                      data-fala={i}
                      className={s.bolha({ de: f.de })}
                    >
                      {f.digitando ? (
                        <output
                          className={s.digitando}
                          aria-label={r.digitando}
                        >
                          <span className={s.pontinho} />
                          <span className={s.pontinho2} />
                          <span className={s.pontinho3} />
                        </output>
                      ) : (
                        <>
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
                        </>
                      )}
                    </li>
                  ) : null,
                )}
              </ol>
            </div>
            {cena.tela === 'mesa' ? (
              <div className={s.pe} aria-hidden="true" />
            ) : null}
          </div>

          <div className={s.coluna}>
            <div className={s.blocoSuite}>
              <Passo numero={2} texto={r.suite} aceso={v.fase >= 2} />
              <div ref={v.janelaRef} className={s.janela}>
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
                  {quadro.itens.map((item) =>
                    item.visivel ? (
                      <li
                        key={`${item.hora ?? ''}${item.texto}`}
                        data-chegada={item.novo}
                        className={s.item({ novo: item.novo })}
                      >
                        {item.hora ? (
                          <span className={s.itemHora}>{item.hora}</span>
                        ) : null}
                        <span className={s.itemCorpo}>
                          <span className={s.itemTexto}>{item.texto}</span>
                          {item.detalhe ? (
                            <span className={s.itemDetalhe}>
                              {item.detalhe}
                            </span>
                          ) : null}
                        </span>
                        <span className={s.itemSelos}>
                          {item.novo ? (
                            <span className={s.seloNovo}>
                              <span className={s.seloNovoPulso} />
                              {r.novo}
                            </span>
                          ) : null}
                          {item.estado ? (
                            <span className={s.estado}>{item.estado}</span>
                          ) : null}
                        </span>
                      </li>
                    ) : null,
                  )}
                </ul>
                <div className={s.sincronia}>
                  <span className={s.sincroniaAgora}>
                    <span className={s.sincroniaPonto} aria-hidden="true" />
                    {r.sincronizado}
                  </span>
                  <span className={s.sincroniaResumo}>{cena.suite.resumo}</span>
                </div>
              </div>
            </div>

            <div>
              <Passo numero={3} texto={r.equipe} aceso={v.fase >= 3} />
              <div ref={v.avisoRef} className={s.aviso}>
                <div
                  className={s.avisoCamada}
                  data-visivel={!quadro.avisoVisivel}
                  aria-hidden={quadro.avisoVisivel}
                >
                  <span className={s.equipe} aria-hidden="true">
                    <span className={s.equipeRosto} />
                    <span className={s.equipeRosto2} />
                    <span className={s.equipeRosto3} />
                  </span>
                  <span className={s.avisoEspera}>{r.semAviso}</span>
                  <span className={s.digitando} aria-hidden="true">
                    <span className={s.pontinho} />
                    <span className={s.pontinho2} />
                    <span className={s.pontinho3} />
                  </span>
                </div>
                <div
                  className={s.avisoCamada}
                  data-visivel={quadro.avisoVisivel}
                  aria-hidden={!quadro.avisoVisivel}
                >
                  <span
                    ref={v.sinoRef}
                    className={s.avisoIcone}
                    aria-hidden="true"
                  >
                    <IconeDeBeneficio icone="sino" />
                  </span>
                  <span className={s.avisoTexto}>
                    <span className={s.avisoQuem}>{cena.aviso.quem}</span>
                    <span className={s.avisoCorpo}>{cena.aviso.texto}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={s.controles}>
          <div className={s.navegacao}>
            <BotaoRedondo rotulo={r.anterior} aoClicar={v.anterior}>
              <Seta direcao="esquerda" />
            </BotaoRedondo>
            <div ref={v.pontosRef} className={s.pontos}>
              <span
                className={s.luzDoPonto}
                style={v.estiloDaLuz}
                data-pronta={v.luzPronta}
                aria-hidden="true"
              >
                <span className={s.luzCheia} />
              </span>
              {dados.cenas.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  data-ponto
                  className={s.ponto}
                  data-atual={i === v.escolhido}
                  onClick={() => v.irPara(i)}
                  aria-label={`${r.irPara} ${c.nome}`}
                  aria-current={i === v.escolhido ? 'true' : undefined}
                >
                  <span className={s.pontoMarca} />
                </button>
              ))}
            </div>
            <BotaoRedondo rotulo={r.proximo} aoClicar={v.proximo}>
              <Seta direcao="direita" />
            </BotaoRedondo>
            {v.menosMovimento ? null : (
              <BotaoRedondo
                rotulo={v.pausado ? r.continuar : r.pausar}
                aoClicar={v.alternarPausa}
                pressionado={v.pausado}
              >
                <svg
                  viewBox="0 0 16 16"
                  className={s.controleIcone}
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {v.pausado ? (
                    <path d="M5 3.5v9l7-4.5z" />
                  ) : (
                    <path d="M4.5 3h2.5v10H4.5zM9 3h2.5v10H9z" />
                  )}
                </svg>
              </BotaoRedondo>
            )}
          </div>
          <span className={s.deslize}>{r.deslize}</span>
        </div>

        <div className={s.chamada}>
          <div className={s.chamadaTexto}>
            <h3 className={s.chamadaTitulo}>{dados.chamada.titulo}</h3>
            <p className={s.chamadaCorpo}>{dados.chamada.texto}</p>
            <p className={s.rodapeTexto}>{r.rodape}</p>
          </div>
          <BotaoDeAgua
            rotulo={dados.chamada.botao}
            href={dados.chamada.href}
            variante="cheio"
          />
        </div>
      </div>
    </section>
  )
}

/** Rótulo numerado de cada etapa do fluxo; acende quando a etapa acontece. */
function Passo({
  numero,
  texto,
  aceso,
}: {
  numero: number
  texto: string
  aceso: boolean
}) {
  return (
    <p className={s.passo} data-aceso={aceso}>
      <span className={s.passoNumero}>{numero}</span>
      {texto}
    </p>
  )
}

/** Botão redondo de vidro laminado de luz (os controles do carrossel não levam água). */
function BotaoRedondo({
  rotulo,
  aoClicar,
  pressionado,
  children,
}: {
  rotulo: string
  aoClicar: () => void
  pressionado?: boolean
  children: ReactNode
}) {
  const b = useBotaoRedondo(aoClicar)
  return (
    <button
      type="button"
      className={s.redondo}
      onClick={b.clicar}
      aria-label={rotulo}
      title={rotulo}
      aria-pressed={pressionado}
    >
      <span className={s.redondoBrilho} aria-hidden="true" />
      <span ref={b.ondaRef} className={s.redondoOnda} aria-hidden="true" />
      {children}
    </button>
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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Ícones de traço, no estilo dos outros ícones do site. */
function IconeDeBeneficio({
  icone,
}: {
  icone: 'relogio' | 'agenda' | 'pedido' | 'sino'
}) {
  const desenhos = {
    relogio: 'M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM10 6.5V10l2.5 2',
    agenda:
      'M4 5.5h12v10.5H4zM4 9h12M7.5 3.5v3.5M12.5 3.5v3.5M7 12.5l1.8 1.8L13 11',
    pedido:
      'M5.5 3.5h9v13l-2.2-1.4-2.3 1.4-2.3-1.4-2.2 1.4zM8 7.5h4.5M8 10.5h4.5',
    sino: 'M10 3.5a4.2 4.2 0 0 0-4.2 4.2v3L4.3 13.5h11.4l-1.5-2.8v-3A4.2 4.2 0 0 0 10 3.5ZM8.3 15.5a1.8 1.8 0 0 0 3.4 0',
  }
  return (
    <svg
      viewBox="0 0 20 20"
      className={s.beneficioSvg}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={desenhos[icone]}
        stroke="currentColor"
        strokeWidth="1.6"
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
