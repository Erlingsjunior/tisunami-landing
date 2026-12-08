import { OceanoCanvas } from '@/components/OceanoCanvas/OceanoCanvas'
import { cenaDoCartaoStyles as s } from './CenaDoCartao.styles'
import type { CenaDoCartaoProps } from './CenaDoCartao.types'

// Só JSX: o palco das páginas de cartão. O mar calmo no fundo, a marca no
// alto e, no meio, o que a página trouxer (o cartão ou o gerador).
export function CenaDoCartao({
  titulo,
  marca,
  atalho,
  acao,
  aoCriarMar,
  cheia = false,
  children,
}: CenaDoCartaoProps) {
  return (
    <div className={s.pagina({ cheia })}>
      <div className={s.mar}>
        <OceanoCanvas aoCriar={aoCriarMar} />
      </div>
      <div className={s.veu} aria-hidden="true" />

      <header className={s.topo({ cheia })}>
        <a className={s.marca} href={marca.href} aria-label={marca.rotulo}>
          <span className={s.sigla}>{marca.sigla}</span>
          {marca.nome}
        </a>
        <div className={s.atalhos}>
          {acao ? (
            <button type="button" className={s.acao} onClick={acao.aoClicar}>
              {acao.rotulo}
            </button>
          ) : null}
          <a
            className={s.atalho({ comAcao: Boolean(acao) })}
            href={atalho.href}
          >
            {atalho.rotulo}
          </a>
        </div>
      </header>

      <main className={s.conteudo({ cheia })}>
        <h1 className={s.titulo}>{titulo}</h1>
        {children}
      </main>
    </div>
  )
}
