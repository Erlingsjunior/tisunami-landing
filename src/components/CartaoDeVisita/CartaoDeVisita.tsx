import { useCartaoDeVisita } from '@/hooks/useCartaoDeVisita'
import { tracosDoIcone } from './CartaoDeVisita.icones'
import { cartaoDeVisitaStyles as s } from './CartaoDeVisita.styles'
import type { CartaoDeVisitaProps } from './CartaoDeVisita.types'

// Só JSX. Virar, inclinar, salvar o contato e sair para o site ficam no hook.
export function CartaoDeVisita(dados: CartaoDeVisitaProps) {
  const {
    marca,
    selo,
    nome,
    cargo,
    empresa,
    assinatura,
    contatos,
    codigo,
    destino,
    rotulos,
  } = dados
  const cartao = useCartaoDeVisita(dados)

  return (
    <div className={s.raiz}>
      <div
        ref={cartao.palcoRef}
        className={s.palco}
        data-saindo={cartao.saindo}
      >
        <div className={s.boia}>
          <div className={s.inclina}>
            <div className={s.giro} data-virado={cartao.virado}>
              <button
                type="button"
                className={s.frente}
                onClick={cartao.virar}
                inert={cartao.virado}
                aria-label={rotulos.virar}
              >
                <span className={s.corrente} aria-hidden="true">
                  <span className={s.fio({ camada: 'fundo' })} />
                  <span className={s.fio({ camada: 'frente' })} />
                </span>
                <span className={s.brilho} aria-hidden="true" />
                <span className={s.selo}>{selo}</span>
                <img
                  className={s.marca}
                  src={marca.src}
                  alt={marca.alt}
                  width={marca.largura}
                  height={marca.altura}
                  decoding="async"
                />
                <span className={s.dica}>
                  <svg
                    className={s.dicaIcone}
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8" />
                    <path d="M4 4v4h4" />
                    <path d="M4 13a8 8 0 0 0 14.500 4.500L20 16" />
                    <path d="M20 20v-4h-4" />
                  </svg>
                  {rotulos.dica}
                </span>
              </button>

              <div className={s.verso} inert={!cartao.virado}>
                <span className={s.brilho} aria-hidden="true" />
                <div className={s.topo}>
                  <div className={s.identidade}>
                    <p className={s.cargo}>{cargo}</p>
                    <p className={s.nome}>{nome}</p>
                    <p className={s.empresa}>
                      <span className={s.empresaNome}>{empresa}</span> ·{' '}
                      {assinatura}
                    </p>
                    <ul className={s.contatos}>
                      {contatos.map((contato) => (
                        <li key={contato.tipo} className={s.contato}>
                          <svg
                            className={s.contatoIcone}
                            role="img"
                            aria-label={contato.rotulo}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {tracosDoIcone[contato.tipo].map((traco) => (
                              <path key={traco} d={traco} />
                            ))}
                          </svg>
                          {contato.href ? (
                            <a className={s.contatoLink} href={contato.href}>
                              {contato.valor}
                            </a>
                          ) : (
                            <span>{contato.valor}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={s.codigo}>
                    <div className={s.codigoMoldura}>
                      <img
                        className={s.codigoImagem}
                        src={codigo.src}
                        alt={codigo.alt}
                        width="29"
                        height="29"
                      />
                    </div>
                    <p className={s.codigoLegenda}>{codigo.legenda}</p>
                  </div>
                </div>

                <div className={s.acoes}>
                  <button
                    type="button"
                    className={s.salvar}
                    onClick={cartao.salvarContato}
                  >
                    <svg
                      className={s.botaoIcone}
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 4v11" />
                      <path d="m7 11 5 5 5-5" />
                      <path d="M5 20h14" />
                    </svg>
                    {rotulos.salvar}
                  </button>
                  <a
                    className={s.entrar}
                    href={destino}
                    onClick={cartao.entrarNoSite}
                  >
                    {rotulos.entrar}
                    <svg
                      className={s.entrarSeta}
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </a>
                </div>

                <button
                  type="button"
                  className={s.voltar}
                  onClick={cartao.virar}
                  aria-label={rotulos.voltar}
                >
                  <svg
                    className={s.voltarIcone}
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8" />
                    <path d="M4 4v4h4" />
                    <path d="M4 13a8 8 0 0 0 14.500 4.500L20 16" />
                    <path d="M20 20v-4h-4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={s.onda}
        data-saindo={cartao.saindo}
        onTransitionEnd={cartao.aoCobrirATela}
        aria-hidden="true"
      >
        <svg
          className={s.ondaCrista}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <title>Onda</title>
          <path
            fill="currentColor"
            d="M0 120V70c120-46 240-58 360-36s240 46 360 30 240-56 360-52c50 2 90 10 120 22v86z"
          />
        </svg>
      </div>
    </div>
  )
}
