import { Link } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import { Fragment } from 'react'
import { usePalavraQueGira } from '@/hooks/usePalavraQueGira'
import { useProjetos } from '@/hooks/useProjetos'
import {
  LUGARES_DAS_TELAS,
  LUGARES_SEM_VIDEO,
  projetosStyles as s,
} from './Projetos.styles'
import type { ProjetosProps } from './Projetos.types'

const SETA = (
  <path
    d="M4 12 12 4m0 0H5.5M12 4v6.5"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)

const SINAL_DO_AVISO = { certo: '✓', sol: '★', mare: '•' } as const

// A palavra que troca fica sozinha na última linha, colada ao "hoje?": sem buraco.
function FraseQueGira({
  antes,
  palavras,
  depois,
}: {
  antes: string
  palavras: string[]
  depois: string
}) {
  const atual = usePalavraQueGira(palavras.length, 1600)
  return (
    <p className={s.fraseGira}>
      <span className="sr-only">{`${antes} ${palavras[0]} ${depois}`}</span>
      <span aria-hidden="true">
        {antes}
        <br />
        <span key={atual} className={s.palavraGira}>
          {palavras[atual]}
        </span>{' '}
        {depois}
      </span>
    </p>
  )
}

// Só JSX. Qual painel está aberto mora em useProjetos.
export function Projetos({
  id,
  selo,
  titulo,
  descricao,
  itens,
}: ProjetosProps) {
  const paineis = useProjetos(itens.length)

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <header className={s.cabecalho}>
        <p className={s.selo}>{selo}</p>
        <h2 className={s.titulo}>{titulo}</h2>
        <p className={s.descricao}>{descricao}</p>
      </header>

      <div className={s.divisao}>
        {itens.map((item, indice) => {
          const painel = paineis[indice]
          const externo = item.link.externo ?? true
          return (
            <Fragment key={item.id}>
              {indice > 0 ? (
                <span className={s.divisa} aria-hidden="true">
                  <span className={s.queda} />
                </span>
              ) : null}
              <article
                className={s.painel({ tema: item.tema })}
                data-aberto={painel.aberto}
                onPointerEnter={painel.abrir}
                onFocus={painel.abrir}
              >
                {item.tema === 'onda' ? (
                  <>
                    <div className={s.mar} aria-hidden="true" />
                    <div className={s.corrente} aria-hidden="true">
                      <span className={s.fio({ camada: 'fundo' })} />
                      <span className={s.fio({ camada: 'frente' })} />
                    </div>
                  </>
                ) : null}
                {item.cenaNoAlto ? (
                  <img
                    className={s.cenaNoAlto}
                    src={item.cenaNoAlto}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                {item.imagem ? (
                  <img
                    className={s.imagem}
                    src={item.imagem.src}
                    alt={item.imagem.alt}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <div
                  className={s.veu({ tema: item.tema })}
                  aria-hidden="true"
                />

                {item.conversa ? (
                  <div className={s.cenarioConversa} aria-hidden="true">
                    <div className={s.conversa}>
                      {item.conversa.map((fala, ordem) => (
                        <p
                          key={fala.texto}
                          className={s.balao({ de: fala.de })}
                          style={{ '--ordem': ordem } as CSSProperties}
                        >
                          {fala.texto}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : null}
                {item.leque ? (
                  <div className={s.cenario} aria-hidden="true">
                    <span className={s.reticula} />
                    <div className={s.leque}>
                      {item.leque.telas.map((tela, lugar) => (
                        <span
                          key={tela}
                          className={s.celular({
                            lugar: item.leque?.video
                              ? LUGARES_DAS_TELAS[lugar]
                              : LUGARES_SEM_VIDEO[lugar],
                          })}
                        >
                          <img
                            className={s.celularMidia}
                            src={tela}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                      ))}
                      {item.leque.video ? (
                        <span className={s.celular({ lugar: 2 })}>
                          <video
                            className={s.celularMidia}
                            src={item.leque.video.src}
                            poster={item.leque.video.capa}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                          />
                        </span>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {item.palco ? (
                  <div className={s.palco} aria-hidden="true">
                    <div className={s.palcoFoto}>
                      <img
                        className={s.palcoImagem}
                        src={item.palco.foto.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className={s.palcoCelular}>
                      <img
                        className={s.celularMidia}
                        src={item.palco.tela}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <ul className={s.avisos}>
                      {item.palco.avisos.map((aviso, ordem) => (
                        <li
                          key={aviso.titulo}
                          className={s.aviso}
                          style={{ '--ordem': ordem } as CSSProperties}
                        >
                          <span className={s.avisoBola({ tipo: aviso.tipo })}>
                            {SINAL_DO_AVISO[aviso.tipo ?? 'mare']}
                          </span>
                          <span>
                            {aviso.titulo}
                            <small className={s.avisoSub}>{aviso.sub}</small>
                          </span>
                        </li>
                      ))}
                    </ul>
                    {item.palco.pedido ? (
                      <p className={s.pedido}>
                        <small className={s.pedidoQuem}>
                          {item.palco.pedido.quem}
                        </small>
                        {item.palco.pedido.texto}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {item.reservas ? (
                  <ul className={s.reservas} aria-hidden="true">
                    {item.reservas.map((reserva, ordem) => (
                      <li
                        key={reserva}
                        className={s.reserva}
                        style={{ '--ordem': ordem } as CSSProperties}
                      >
                        <span className={s.reservaSinal} />
                        {reserva}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className={s.penumbra} aria-hidden="true" />

                <p className={s.topo}>
                  <span className={s.numero({ tema: item.tema })}>
                    {painel.numero}
                  </span>
                  <span className={s.tipo({ tema: item.tema })}>
                    {item.tipo}
                  </span>
                </p>

                <div className={s.conteudo}>
                  <h3 className={s.nome({ tema: item.tema })}>
                    {item.logo ? (
                      <img className={s.logo} src={item.logo} alt={item.nome} />
                    ) : item.simbolo ? (
                      <span className={s.marca}>
                        <img className={s.simbolo} src={item.simbolo} alt="" />
                        {item.nome}
                      </span>
                    ) : (
                      item.nome
                    )}
                  </h3>
                  <div className={s.detalhes}>
                    <div className={s.detalhesMiolo}>
                      {item.fraseQueGira ? (
                        <FraseQueGira {...item.fraseQueGira} />
                      ) : (
                        <p
                          className={s.frase({
                            comCena: Boolean(item.cenaNoAlto),
                          })}
                        >
                          {item.frase}
                        </p>
                      )}
                      <p
                        className={s.projetoDescricao({
                          tema: item.tema,
                          comPontos: Boolean(item.pontos),
                        })}
                      >
                        {item.descricao}
                      </p>
                      {item.pontos ? (
                        <dl className={s.pontos}>
                          {item.pontos.map((ponto) => (
                            <div key={ponto.nome} className={s.ponto}>
                              <dt className={s.pontoNome}>{ponto.nome}</dt>
                              <dd>{ponto.texto}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}
                      {item.etiquetas && item.etiquetas.length > 0 ? (
                        <ul
                          className={s.etiquetas({
                            comPontos: Boolean(item.pontos),
                          })}
                        >
                          {item.etiquetas.map((etiqueta) => (
                            <li
                              key={etiqueta}
                              className={s.etiqueta({ tema: item.tema })}
                            >
                              {etiqueta}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {externo ? (
                        <a
                          className={s.link({ tema: item.tema })}
                          href={item.link.href}
                          target={
                            item.link.href.startsWith('#')
                              ? undefined
                              : '_blank'
                          }
                          rel="noreferrer"
                        >
                          {item.link.rotulo}
                          <svg
                            className={s.seta({ externo: true })}
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            {SETA}
                          </svg>
                        </a>
                      ) : (
                        <Link
                          className={s.link({ tema: item.tema })}
                          to={item.link.href}
                        >
                          {item.link.rotulo}
                          <svg
                            className={s.seta({ externo: false })}
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            {SETA}
                          </svg>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                <span
                  className={s.sinal({ tema: item.tema })}
                  aria-hidden="true"
                >
                  +
                </span>
              </article>
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
