import { FormularioDeContato } from '@/components/FormularioDeContato/FormularioDeContato'
import { contatoStyles as s } from './Contato.styles'
import type { ContatoProps } from './Contato.types'

// Só JSX. O formulário (validação, envio e estados) é o FormularioDeContato.
export function Contato({
  id,
  selo,
  titulo,
  descricao,
  passos,
  campos,
  opcional,
  acao,
  sucesso,
  falha,
  erros,
}: ContatoProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.corrente} aria-hidden="true">
        <span className={s.fio({ camada: 'fundo' })} />
        <span className={s.fio({ camada: 'meio' })} />
        <span className={s.fio({ camada: 'frente' })} />
      </div>

      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>
            {titulo.map((linha) => (
              <span
                key={linha.texto}
                className={s.linha({ destaque: linha.destaque })}
              >
                {linha.texto}{' '}
              </span>
            ))}
          </h2>
        </header>

        <div className={s.corpo}>
          <div className={s.lado}>
            <p className={s.descricao}>{descricao}</p>
            {passos && passos.length > 0 ? (
              <ol className={s.passos}>
                {passos.map((passo, indice) => (
                  <li key={passo} className={s.passo}>
                    <span className={s.passoOrdem} aria-hidden="true">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                    {passo}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          <div className={s.area}>
            <FormularioDeContato
              id={id}
              campos={campos}
              opcional={opcional}
              acao={acao}
              sucesso={sucesso}
              falha={falha}
              erros={erros}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
