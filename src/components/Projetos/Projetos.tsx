import { Link } from '@tanstack/react-router'
import { useProjetos } from '@/hooks/useProjetos'
import {
  anelOndulado,
  angulosDaFatia,
  caminhoDaFatia,
  fioDaDivisa,
  ponto,
  quadroDaFatia,
  RAIO_MIOLO,
  RAIO_RODA,
} from '@/utils/roda'
import { BALOES, projetosStyles as s } from './Projetos.styles'
import type { ProjetosProps } from './Projetos.types'

const ANEL_FRENTE = anelOndulado(RAIO_RODA + 10, 4, 18)
const ANEL_FUNDO = anelOndulado(RAIO_RODA + 19, 3, 11)

// Só JSX. Movimento e interação moram em useProjetos.
export function Projetos({
  id,
  selo,
  titulo,
  descricao,
  rotulos,
  itens,
}: ProjetosProps) {
  const total = itens.length
  const { raizRef, ativo, aoEntrar, aoClicar, aoPressionar } = useProjetos(
    itens.map((item) => ({
      href: item.link.href,
      externo: item.link.externo ?? true,
    })),
  )
  const atual = itens[ativo] ?? itens[0]
  const externo = atual.link.externo ?? true

  return (
    <section ref={raizRef} id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <header className={s.cabecalho}>
        <p className={s.selo} data-projetos-entra>
          {selo}
        </p>
        <h2 className={s.titulo} data-projetos-entra>
          {titulo}
        </h2>
        <p className={s.descricao} data-projetos-entra>
          {descricao}
        </p>
      </header>

      <div className={s.palco}>
        <div className={s.roda} data-roda>
          {/* biome-ignore lint/a11y/useSemanticElements: um SVG não pode virar <fieldset>; o grupo nomeia os links das fatias */}
          <svg
            className={s.svg}
            viewBox="-330 -330 660 660"
            role="group"
            aria-label={rotulos.roda}
          >
            <defs>
              {itens.map((item, indice) => (
                <clipPath key={item.id} id={`corte-${item.id}`}>
                  <path d={caminhoDaFatia(indice, total)} />
                </clipPath>
              ))}
              {itens.map((item, indice) => (
                // Água: ruído que desloca a borda da fatia quando ela recebe o mouse.
                <filter
                  key={item.id}
                  id={`agua-${item.id}`}
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.011 0.019"
                    numOctaves={2}
                    seed={indice + 3}
                    result="ruido"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="ruido"
                    scale={0}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    data-respingo={indice}
                  />
                </filter>
              ))}
              <linearGradient id="fundo-onda" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2ff0de" />
                <stop offset="55%" stopColor="#0f6f86" />
                <stop offset="100%" stopColor="#0b3a52" />
              </linearGradient>
              <linearGradient id="veu-arte" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#020812" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#020812" stopOpacity="0.85" />
              </linearGradient>
              <filter
                id="brilho-agua"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feGaussianBlur stdDeviation="4" result="borrado" />
                <feMerge>
                  <feMergeNode in="borrado" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Superfície: dois anéis de água girando em sentidos opostos. */}
            <path className={s.anelFundo} d={ANEL_FUNDO} />
            <path className={s.anelFrente} d={ANEL_FRENTE} />

            {itens.map((item, indice) => {
              const meio = angulosDaFatia(indice, total).meio
              const rotulo = ponto(meio, RAIO_RODA * 0.6)
              const quadro = quadroDaFatia(indice, total)
              const linkExterno = item.link.externo ?? true
              return (
                // biome-ignore lint/a11y/useValidAnchor: a fatia é um link real; o clique só é interceptado no primeiro toque e nas rotas internas.
                <a
                  key={item.id}
                  href={item.link.href}
                  target={linkExterno ? '_blank' : undefined}
                  rel={linkExterno ? 'noreferrer' : undefined}
                  aria-label={`${item.nome}: ${item.frase}`}
                  className={s.fatia}
                  data-fatia={indice}
                  onPointerDown={aoPressionar}
                  onPointerEnter={(evento) => aoEntrar(indice, evento)}
                  onFocus={() => aoEntrar(indice)}
                  onClick={(evento) => aoClicar(evento, indice)}
                >
                  <g data-fatia-corpo filter={`url(#agua-${item.id})`}>
                    <g clipPath={`url(#corte-${item.id})`}>
                      {item.tema === 'onda' ? (
                        <rect
                          x={-330}
                          y={-330}
                          width={660}
                          height={660}
                          fill="url(#fundo-onda)"
                        />
                      ) : (
                        <rect
                          x={-330}
                          y={-330}
                          width={660}
                          height={660}
                          className={s.fundoFatia({ tema: item.tema })}
                        />
                      )}
                      {item.imagem ? (
                        <image
                          href={item.imagem.src}
                          x={quadro.x}
                          y={quadro.y}
                          width={quadro.largura}
                          height={quadro.altura}
                          preserveAspectRatio="xMidYMid slice"
                          className={s.imagemFatia({ tema: item.tema })}
                        />
                      ) : null}
                      {item.tema === 'arte' ? (
                        <rect
                          x={-330}
                          y={-330}
                          width={660}
                          height={660}
                          fill="url(#veu-arte)"
                        />
                      ) : null}
                      {item.tema === 'onda'
                        ? BALOES.map((balao) => {
                            const p = ponto(
                              meio + balao.desvio,
                              RAIO_RODA * balao.distancia,
                            )
                            return (
                              <g
                                key={balao.id}
                                transform={`translate(${p.x} ${p.y})`}
                              >
                                <g data-flutua>
                                  <rect
                                    x={-balao.largura / 2}
                                    y={-15}
                                    width={balao.largura}
                                    height={30}
                                    rx={15}
                                    className={s.balao({ lado: balao.lado })}
                                  />
                                  <path
                                    d={
                                      balao.lado === 'dono'
                                        ? 'M10 13 L4 24 L20 14 Z'
                                        : 'M-10 13 L-4 24 L-20 14 Z'
                                    }
                                    className={s.balao({ lado: balao.lado })}
                                  />
                                  {[-1, 0, 1].map((n) => (
                                    <circle
                                      key={n}
                                      cx={n * 9}
                                      cy={0}
                                      r={2.6}
                                      className={s.pontoBalao({
                                        lado: balao.lado,
                                      })}
                                    />
                                  ))}
                                </g>
                              </g>
                            )
                          })
                        : null}
                    </g>
                    <path
                      d={caminhoDaFatia(indice, total)}
                      className={s.contornoFatia({ ativa: indice === ativo })}
                    />
                    <text
                      x={rotulo.x}
                      y={rotulo.y - 6}
                      textAnchor="middle"
                      className={s.tipoFatia({ tema: item.tema })}
                    >
                      {item.tipo.split(' · ')[0]}
                    </text>
                    <text
                      x={rotulo.x}
                      y={rotulo.y + 30}
                      textAnchor="middle"
                      className={s.nomeFatia({ tema: item.tema })}
                    >
                      {item.nome}
                    </text>
                  </g>
                </a>
              )
            })}

            {/* Divisas: fios d'água correndo do miolo para a borda. */}
            {itens.map((item, indice) => (
              <path
                key={item.id}
                d={fioDaDivisa(angulosDaFatia(indice, total).inicio)}
                className={s.divisa}
                filter="url(#brilho-agua)"
              />
            ))}

            {/* Ondas que saem do miolo quando uma fatia ganha o mouse. */}
            <g>
              {[0, 1, 2].map((n) => (
                <circle
                  key={n}
                  r={RAIO_MIOLO}
                  className={s.ondaCircular}
                  data-onda-circular
                />
              ))}
            </g>

            <g>
              <circle r={RAIO_MIOLO} className={s.miolo} />
              <text y={-4} textAnchor="middle" className={s.mioloSigla}>
                T.I.
              </text>
              <text y={20} textAnchor="middle" className={s.mioloNome}>
                Sunami
              </text>
            </g>
          </svg>
          <p className={s.dica} aria-hidden="true">
            <span className={s.dicaMouse}>{rotulos.dica}</span>
            <span className={s.dicaToque}>{rotulos.dicaToque}</span>
          </p>
        </div>

        <div className={s.painel({ tema: atual.tema })} aria-live="polite">
          <div className={s.painelConteudo} data-painel-conteudo key={atual.id}>
            <p className={s.tipo}>{atual.tipo}</p>
            <h3 className={s.nome}>{atual.nome}</h3>
            <p className={s.frase}>{atual.frase}</p>
            <p className={s.projetoDescricao}>{atual.descricao}</p>
            {atual.etiquetas && atual.etiquetas.length > 0 ? (
              <ul className={s.etiquetas}>
                {atual.etiquetas.map((etiqueta) => (
                  <li key={etiqueta} className={s.etiqueta}>
                    {etiqueta}
                  </li>
                ))}
              </ul>
            ) : null}
            {externo ? (
              <a
                className={s.link}
                href={atual.link.href}
                target="_blank"
                rel="noreferrer"
              >
                {atual.link.rotulo}
                <Seta />
              </a>
            ) : (
              <Link className={s.link} to={atual.link.href}>
                {atual.link.rotulo}
                <Seta />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Seta() {
  return (
    <svg className={s.seta} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 12 12 4m0 0H5.5M12 4v6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
