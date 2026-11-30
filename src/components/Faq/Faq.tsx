import { faqStyles as s } from './Faq.styles'
import type { FaqProps } from './Faq.types'

// Só JSX: o abre e fecha é do próprio <details>, não precisa de hook.
export function Faq({ id, selo, titulo, descricao, itens }: FaqProps) {
  return (
    <section id={id} className={s.raiz} aria-labelledby={`${id}-titulo`}>
      <div className={s.corrente} aria-hidden="true">
        <span className={s.fio({ camada: 'fundo' })} />
        <span className={s.fio({ camada: 'meio' })} />
        <span className={s.fio({ camada: 'frente' })} />
      </div>
      <div className={s.miolo}>
        <div className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 id={`${id}-titulo`} className={s.titulo}>
            {titulo}
          </h2>
          <p className={s.descricao}>{descricao}</p>
        </div>
        <ul className={s.lista}>
          {itens.map((item, indice) => (
            <li key={item.pergunta} className={s.linha}>
              <details className={s.item} name={id}>
                <summary className={s.pergunta}>
                  <span className={s.ordem} aria-hidden="true">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className={s.texto}>{item.pergunta}</span>
                  <span className={s.sinal} aria-hidden="true">
                    <svg
                      className={s.sinalIcone}
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M12 4v16" />
                      <path d="M4 12h16" />
                    </svg>
                  </span>
                </summary>
                <p className={s.resposta}>{item.resposta}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
