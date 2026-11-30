import { cabecalhoStyles as s } from './Cabecalho.styles'
import type { CabecalhoProps } from './Cabecalho.types'

// Só JSX. Estado e efeitos ficam em src/hooks/, regras puras em src/utils/.
export function Cabecalho({ marca, selo, acao, aoAbrirSelo }: CabecalhoProps) {
  return (
    <header className={s.raiz}>
      <div className={s.miolo}>
        <a
          className={s.marca}
          href={marca.href}
          aria-label={`${marca.sigla}${marca.nome}, início`}
        >
          <span className={s.sigla}>{marca.sigla}</span>
          {marca.nome}
        </a>
        <div className={s.lado}>
          {aoAbrirSelo ? (
            <button
              type="button"
              className={`${s.selo} ${s.seloBotao}`}
              aria-haspopup="dialog"
              onClick={aoAbrirSelo}
            >
              {selo}
            </button>
          ) : (
            <span className={s.selo}>{selo}</span>
          )}
          {acao ? (
            <a className={s.acao} href={acao.href}>
              {acao.rotulo}
            </a>
          ) : null}
        </div>
      </div>
    </header>
  )
}
