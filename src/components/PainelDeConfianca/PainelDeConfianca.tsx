import { Check } from 'lucide-react'
import { painelDeConfiancaStyles as s } from './PainelDeConfianca.styles'
import type { PainelDeConfiancaProps } from './PainelDeConfianca.types'

// Só JSX: ao lado de um formulário ou de uma janela de teste, o que dá
// segurança para seguir (frases com ✓) e o que acontece depois (passos).
export function PainelDeConfianca({
  frases,
  passosTitulo,
  passos,
  children,
}: PainelDeConfiancaProps) {
  return (
    <aside className={s.raiz}>
      {children}
      <ul className={s.frases}>
        {frases.map((frase) => (
          <li key={frase} className={s.frase}>
            <span className={s.marca} aria-hidden="true">
              <Check className={s.marcaIcone} strokeWidth={3} />
            </span>
            {frase}
          </li>
        ))}
      </ul>
      {passos?.length ? (
        <div className={s.depois}>
          {passosTitulo ? (
            <p className={s.depoisTitulo}>{passosTitulo}</p>
          ) : null}
          <ol className={s.passos}>
            {passos.map((passo, i) => (
              <li key={passo} className={s.passo}>
                <span className={s.numero}>{i + 1}</span>
                {passo}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </aside>
  )
}
