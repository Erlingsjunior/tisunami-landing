import { rodapeStyles as s } from './Rodape.styles'
import type { RodapeProps } from './Rodape.types'

// Só JSX. O efeito de ser descoberto pelo conteúdo é CSS (sticky), sem hook.
export function Rodape({
  chamada,
  rotuloNavegacao,
  links,
  marca,
  direitos,
  dominio,
  voltar,
}: RodapeProps) {
  return (
    <footer className={s.raiz}>
      <div className={s.corrente} aria-hidden="true">
        <span className={s.fio({ camada: 'fundo' })} />
        <span className={s.fio({ camada: 'frente' })} />
      </div>

      <div className={s.topo}>
        <p className={s.chamada}>{chamada}</p>
        <nav aria-label={rotuloNavegacao}>
          <ul className={s.navegacao}>
            {links.map((link) => (
              <li key={link.href}>
                <a className={s.link} href={link.href}>
                  {link.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className={s.marca} aria-hidden="true">
        {marca.simbolo ? (
          <img
            className={s.simbolo}
            src={marca.simbolo.src}
            alt=""
            width={marca.simbolo.largura}
            height={marca.simbolo.altura}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className={s.sigla}>{marca.sigla}</span>
        )}
        {marca.nome}
      </p>

      <div className={s.base}>
        <span>{direitos}</span>
        <a className={s.voltar} href={voltar.href}>
          <span className={s.voltarBotao} aria-hidden="true">
            <svg
              className={s.voltarSeta}
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </span>
          {voltar.rotulo}
        </a>
        <a className={s.link} href={dominio.href}>
          {dominio.rotulo}
        </a>
      </div>
    </footer>
  )
}
