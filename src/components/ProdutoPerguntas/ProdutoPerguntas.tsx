import { produtoPerguntasStyles as s } from './ProdutoPerguntas.styles'
import type { ProdutoPerguntasProps } from './ProdutoPerguntas.types'

// Só JSX: perguntas frequentes com <details> nativo (teclado e leitor de tela de graça).
export function ProdutoPerguntas({
  id,
  selo,
  titulo,
  itens,
}: ProdutoPerguntasProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
        </header>
        <div className={s.lista}>
          {itens.map((item) => (
            <details key={item.pergunta} className={s.item}>
              <summary className={s.pergunta}>{item.pergunta}</summary>
              <p className={s.resposta}>{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
