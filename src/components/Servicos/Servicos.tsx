import { useServicos } from '@/hooks/useServicos'
import { servicosStyles as s } from './Servicos.styles'
import type { ServicosProps } from './Servicos.types'

// Só JSX. A corrente (painel em destaque grande, os outros boiando) mora em useServicos.
export function Servicos({
  id,
  selo,
  titulo,
  descricao,
  rotulos,
  itens,
}: ServicosProps) {
  const servicos = useServicos()

  return (
    <section
      ref={servicos.raizRef}
      id={id}
      className={s.raiz}
      aria-label={selo}
    >
      <div className={s.palco}>
        <p className={s.letreiro} data-servicos-letreiro aria-hidden="true">
          {itens.map((item) => item.titulo).join(' · ')}
        </p>

        <div className={s.corrente} aria-hidden="true">
          <span className={s.fio({ camada: 'fundo' })} />
          <span className={s.fio({ camada: 'meio' })} />
          <span className={s.fio({ camada: 'frente' })} />
        </div>

        <header className={s.cabecalho} data-servicos-cabecalho>
          <div className={s.cabecalhoTexto}>
            <p className={s.selo} data-servicos-entra>
              {selo}
            </p>
            <h2 className={s.titulo} data-servicos-entra>
              {titulo}
            </h2>
          </div>
          <p className={s.descricao} data-servicos-entra>
            {descricao}
          </p>
        </header>

        <div className={s.zona} data-servicos-zona>
          <ol className={s.trilho} data-servicos-trilho>
            {itens.map((item, indice) => (
              <li key={item.id} className={s.painel} data-servico>
                <span className={s.numeral} aria-hidden="true">
                  {String(indice + 1).padStart(2, '0')}
                </span>
                <div className={s.topo}>
                  <h3 className={s.painelTitulo}>{item.titulo}</h3>
                  <p className={s.chamada}>{item.chamada}</p>
                </div>
                <div className={s.base} data-servico-base>
                  <p className={s.painelDescricao}>{item.descricao}</p>
                  {item.etiquetas && item.etiquetas.length > 0 ? (
                    <ul className={s.etiquetas}>
                      {item.etiquetas.map((etiqueta) => (
                        <li key={etiqueta} className={s.etiqueta}>
                          {etiqueta}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={s.controles}>
          <span
            className={s.contador}
            data-servicos-contador
            aria-hidden="true"
          >
            01 / {String(itens.length).padStart(2, '0')}
          </span>
          <div className={s.progresso} aria-hidden="true">
            <span className={s.progressoCheio} data-servicos-progresso />
          </div>
          <span className={s.dica}>{rotulos.dica}</span>
          <div className={s.setas}>
            <button
              type="button"
              className={s.seta}
              aria-label={rotulos.anterior}
              data-servicos-anterior
            >
              <svg
                className={s.setaIcone}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 8H3m0 0 4.5-4.5M3 8l4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className={s.seta}
              aria-label={rotulos.proximo}
              data-servicos-proximo
            >
              <svg
                className={s.setaIcone}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8h11m0 0L8.5 3.5M13 8l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
