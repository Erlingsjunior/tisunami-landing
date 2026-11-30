import { useIaFirst } from '@/hooks/useIaFirst'
import { iaFirstStyles as s } from './IaFirst.styles'
import type { IaFirstProps } from './IaFirst.types'

// Só JSX. A corrente que enche o trilho e o encontro do fecho moram em useIaFirst.
export function IaFirst({
  id,
  selo,
  titulo,
  descricao,
  etapas,
  fecho,
}: IaFirstProps) {
  const ia = useIaFirst()

  return (
    <section ref={ia.raizRef} id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho} data-ia-cabecalho>
          <p className={s.selo} data-ia-entra>
            {selo}
          </p>
          <h2 className={s.titulo} data-ia-entra>
            {titulo.map((linha) => (
              <span
                key={linha.texto}
                className={s.linha({ destaque: linha.destaque })}
              >
                {linha.texto}{' '}
              </span>
            ))}
          </h2>
          <p className={s.descricao} data-ia-entra>
            {descricao}
          </p>
        </header>

        <ol className={s.esteira} data-ia-esteira>
          <li className={s.trilho} aria-hidden="true" data-ia-trilho>
            <span className={s.fluxo({ camada: 'fundo' })} />
            <span className={s.fluxo({ camada: 'frente' })} />
            <span className={s.corrente} data-ia-corrente />
          </li>
          {etapas.map((etapa, indice) => (
            <li key={etapa.id} className={s.etapa} data-ia-etapa>
              <span
                className={s.no({ destaque: etapa.destaque })}
                data-ia-no
                aria-hidden="true"
              >
                <span className={s.cadeado}>
                  <span className={s.cadeadoArco} data-ia-arco />
                  <span className={s.cadeadoCorpo} />
                </span>
              </span>
              <p className={s.papel}>
                <span className={s.ordem}>
                  {String(indice + 1).padStart(2, '0')}
                </span>
                {etapa.papel}
              </p>
              <h3 className={s.etapaTitulo({ destaque: etapa.destaque })}>
                {etapa.titulo}
              </h3>
              <p className={s.etapaDescricao}>{etapa.descricao}</p>
              {etapa.itens && etapa.itens.length > 0 ? (
                <ul className={s.itens}>
                  {etapa.itens.map((item) => (
                    <li key={item} className={s.item}>
                      <span className={s.itemMarca} aria-hidden="true">
                        +
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>

        <p className={s.fecho} data-ia-fecho>
          {fecho.map((linha) => (
            <span
              key={linha.texto}
              className={s.fechoLinha({ destaque: linha.destaque })}
              data-ia-fecho-linha
            >
              {linha.texto}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
