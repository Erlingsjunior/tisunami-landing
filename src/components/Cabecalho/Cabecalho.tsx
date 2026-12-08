import { Headset, LogIn } from 'lucide-react'
import { cabecalhoStyles as s } from './Cabecalho.styles'
import type { CabecalhoProps } from './Cabecalho.types'

// Só JSX. Estado e efeitos ficam em src/hooks/, regras puras em src/utils/.
export function Cabecalho({
  marca,
  inicio,
  selo,
  produtos,
  acao,
  entrar,
  pessoa,
  idiomas,
  aoAbrirSelo,
}: CabecalhoProps) {
  return (
    <header className={s.raiz}>
      <div className={s.miolo}>
        <a
          className={s.marca}
          href={marca.href}
          aria-label={`${marca.sigla}${marca.nome}, ${inicio}`}
        >
          <span className={s.sigla}>{marca.sigla}</span>
          {marca.nome}
        </a>
        <div className={s.lado}>
          {/* Ordem: IA First, BotAí, contato, entrar e, separado, o idioma. */}
          {!selo ? null : aoAbrirSelo ? (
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
          {produtos?.map((produto) => (
            <a key={produto.href} className={s.produto} href={produto.href}>
              {produto.rotulo}
            </a>
          ))}
          {pessoa ? (
            <a className={s.pessoa} href={pessoa.href} title={pessoa.rotulo}>
              <Headset className={s.pessoaIcone} aria-hidden="true" />
              <span className={s.pessoaRotulo}>{pessoa.rotulo}</span>
            </a>
          ) : null}
          {acao ? (
            <a className={s.acao} href={acao.href}>
              {acao.rotulo}
            </a>
          ) : null}
          {entrar ? (
            <a className={s.entrar} href={entrar.href} title={entrar.rotulo}>
              <LogIn className={s.entrarIcone} aria-hidden="true" />
              <span className={s.entrarRotulo}>{entrar.rotulo}</span>
            </a>
          ) : null}
          {idiomas ? (
            <nav className={s.idiomas} aria-label={idiomas.rotulo}>
              {idiomas.opcoes.map((opcao) => (
                <a
                  key={opcao.lang}
                  className={s.idioma}
                  href={opcao.href}
                  hrefLang={opcao.lang}
                  lang={opcao.lang}
                  title={opcao.nome}
                  aria-current={opcao.atual ? 'page' : undefined}
                >
                  {opcao.rotulo}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  )
}
