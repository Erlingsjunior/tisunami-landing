import { useJanela } from '@/hooks/useJanela'
import { janelaStyles as s } from './Janela.styles'
import type { JanelaProps } from './Janela.types'

// Só JSX. Abrir, fechar e o clique no fundo moram em useJanela.
export function Janela({
  id,
  selo,
  titulo,
  paragrafos,
  acao,
  fechar,
  aberta,
  aoFechar,
}: JanelaProps) {
  const janela = useJanela(aberta, aoFechar)

  return (
    <dialog
      ref={janela.ref}
      id={id}
      className={s.raiz}
      aria-labelledby={`${id}-titulo`}
      onClose={aoFechar}
      data-lenis-prevent
    >
      <div className={s.miolo}>
        <p className={s.selo}>{selo}</p>
        <h2 id={`${id}-titulo`} className={s.titulo}>
          {titulo}
        </h2>
        {paragrafos.map((paragrafo) => (
          <p key={paragrafo} className={s.paragrafo}>
            {paragrafo}
          </p>
        ))}
        <div className={s.acoes}>
          {acao ? (
            <a className={s.acao} href={acao.href} onClick={aoFechar}>
              {acao.rotulo}
            </a>
          ) : null}
          <button type="button" className={s.fechar} onClick={aoFechar}>
            {fechar}
          </button>
        </div>
      </div>
    </dialog>
  )
}
