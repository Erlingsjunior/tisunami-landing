import { useCartoesQueAbrem } from '@/hooks/useCartoesQueAbrem'
import { ICONES } from '@/lib/icones'
import { setoresDoEspecialistaStyles as s } from './SetoresDoEspecialista.styles'
import type { SetoresDoEspecialistaProps } from './SetoresDoEspecialista.types'

// Só JSX: o que o Especialista faz por cada área, com uma pergunta de exemplo.
export function SetoresDoEspecialista({
  id,
  selo,
  titulo,
  descricao,
  rotuloPergunta,
  setores,
}: SetoresDoEspecialistaProps) {
  const cartoes = useCartoesQueAbrem()

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>
        </header>
        <ul className={s.grade}>
          {setores.map((setor, indice) => {
            const Icone = ICONES[setor.icone]
            const chave = `${id}-${indice}`
            const aberto = cartoes.aberto === chave
            return (
              <li
                key={setor.nome}
                className={s.cartao({ abre: Boolean(setor.detalhe), aberto })}
              >
                <span className={s.icone} aria-hidden="true">
                  <Icone className={s.iconeSvg} />
                </span>
                <h3 className={s.nome}>
                  {setor.detalhe ? (
                    <button
                      type="button"
                      className={s.gatilho}
                      aria-expanded={aberto}
                      aria-controls={`${chave}-mais`}
                      onClick={() => cartoes.alternar(chave)}
                    >
                      {setor.nome}
                      <span
                        className={s.sinal({ aberto })}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    setor.nome
                  )}
                </h3>
                <p className={s.resumo}>{setor.resumo}</p>
                {setor.detalhe ? (
                  <div
                    id={`${chave}-mais`}
                    className={s.gaveta({ aberto })}
                    inert={!aberto}
                  >
                    <div className={s.gavetaMiolo}>
                      <p className={s.detalhe}>{setor.detalhe}</p>
                    </div>
                  </div>
                ) : null}
                <p className={s.pergunta}>
                  <span className={s.perguntaRotulo}>{rotuloPergunta}</span>
                  <span className={s.perguntaTexto}>“{setor.pergunta}”</span>
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
