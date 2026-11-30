import { Fragment } from 'react'
import { LUGARES_DAS_TELAS, projetosStyles as s } from './Projetos.styles'
import type { ProjetosProps } from './Projetos.types'

// Só JSX. A metade que cresce sob o mouse é CSS puro (flex-grow), sem hook.
export function Projetos({
  id,
  selo,
  titulo,
  descricao,
  itens,
  extra,
}: ProjetosProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <header className={s.cabecalho}>
        <p className={s.selo}>{selo}</p>
        <h2 className={s.titulo}>{titulo}</h2>
        <p className={s.descricao}>{descricao}</p>
      </header>

      <div className={s.divisao}>
        {itens.map((item, indice) => (
          <Fragment key={item.id}>
            {indice > 0 ? (
              <span className={s.divisa} aria-hidden="true">
                <span className={s.queda} />
              </span>
            ) : null}
            <article className={s.metade({ tema: item.tema })}>
              {item.imagem ? (
                <>
                  <img
                    className={s.imagem}
                    src={item.imagem.src}
                    alt={item.imagem.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className={s.veu} aria-hidden="true" />
                </>
              ) : (
                <div className={s.brilho} aria-hidden="true" />
              )}
              {item.leque ? (
                <div className={s.cenario} aria-hidden="true">
                  <span className={s.reticula} />
                  <div className={s.leque}>
                    {item.leque.telas.map((tela, indice) => (
                      <span
                        key={tela}
                        className={s.celular({
                          lugar: LUGARES_DAS_TELAS[indice],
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
                  </div>
                </div>
              ) : null}
              <div className={s.conteudo}>
                <p className={s.tipo({ tema: item.tema })}>{item.tipo}</p>
                <h3 className={s.nome({ tema: item.tema })}>{item.nome}</h3>
                <p className={s.frase}>{item.frase}</p>
                <p className={s.projetoDescricao({ tema: item.tema })}>
                  {item.descricao}
                </p>
                {item.etiquetas && item.etiquetas.length > 0 ? (
                  <ul className={s.etiquetas}>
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
                <a
                  className={s.link({ tema: item.tema })}
                  href={item.link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.link.rotulo}
                  <svg
                    className={s.seta}
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 12 12 4m0 0H5.5M12 4v6.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </article>
          </Fragment>
        ))}
      </div>

      {extra ? (
        <p className={s.extra}>
          <span className={s.extraNome}>{extra.nome}</span>
          {extra.texto}
        </p>
      ) : null}
    </section>
  )
}
