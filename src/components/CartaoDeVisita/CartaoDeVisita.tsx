import { useCartaoDeVisita } from '@/hooks/useCartaoDeVisita'
import { tracosDaAcao, tracosDoIcone } from './CartaoDeVisita.icones'
import { cartaoDeVisitaStyles as s } from './CartaoDeVisita.styles'
import type { CartaoDeVisitaProps } from './CartaoDeVisita.types'

// Só JSX. Virar, inclinar, salvar o contato e sair para o site ficam no hook.
export function CartaoDeVisita(dados: CartaoDeVisitaProps) {
  const {
    marca,
    simbolo,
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
      {/* biome-ignore lint/a11y/noStaticElementInteractions: o clique aqui só amplia a área de toque; pelo teclado o cartão vira pelos botões de dentro */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: os botões de virar, aqui dentro, respondem a Enter e Espaço */}
      <div
        ref={cartao.palcoRef}
        className={s.palco}
        data-saindo={cartao.saindo}
        onClick={cartao.aoClicarNoCartao}
      >
        <div className={s.boia}>
          <div className={s.inclina}>
            <div className={s.giro} data-virado={cartao.virado}>
              <button
                type="button"
                className={s.frente}
                inert={cartao.virado}
                data-escondida={cartao.virado}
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
                  <Icone tracos={tracosDaAcao.virar} className={s.dicaIcone} />
                  <span className={s.soNoToque}>{rotulos.dica}</span>
                  <span className={s.soNoMouse}>{rotulos.dicaMouse}</span>
                </span>
              </button>

              <div
                className={s.verso}
                inert={!cartao.virado}
                data-escondida={!cartao.virado}
              >
                <span className={s.brilho} aria-hidden="true" />

                <div className={s.miolo}>
                  <div className={s.cabeca}>
                    <img
                      className={s.simbolo}
                      src={simbolo.src}
                      alt={simbolo.alt}
                      width={simbolo.largura}
                      height={simbolo.altura}
                      decoding="async"
                    />
                    <button
                      type="button"
                      className={s.voltar}
                      aria-label={rotulos.voltar}
                    >
                      <Icone
                        tracos={tracosDaAcao.virar}
                        className={s.voltarIcone}
                      />
                    </button>
                  </div>

                  <div className={s.topo}>
                    <div className={s.identidade}>
                      <p className={s.cargo}>{cargo}</p>
                      <p className={s.nome} data-longo={cartao.nomeLongo}>
                        {nome}
                      </p>
                      <p className={s.empresa}>
                        <span className={s.empresaNome}>{empresa}</span> ·{' '}
                        {assinatura}
                      </p>
                    </div>

                    <div className={s.codigo}>
                      <div className={s.codigoMoldura}>
                        <svg
                          className={s.codigoImagem}
                          role="img"
                          aria-label={codigo.alt}
                          viewBox={`0 0 ${cartao.qr.lado} ${cartao.qr.lado}`}
                          shapeRendering="crispEdges"
                        >
                          <path d={cartao.qr.caminho} fill="currentColor" />
                        </svg>
                      </div>
                      <p className={s.codigoLegenda}>{codigo.legenda}</p>
                    </div>

                    <ul className={s.contatos}>
                      {contatos.map((contato) => (
                        <li key={contato.tipo}>
                          {contato.href ? (
                            <a
                              className={s.contato}
                              href={contato.href}
                              title={contato.valor}
                              data-nao-vira
                            >
                              <span className={s.contatoBolha}>
                                <Icone
                                  tracos={tracosDoIcone[contato.tipo]}
                                  className={s.contatoIcone}
                                />
                              </span>
                              <span className={s.contatoRotulo}>
                                {contato.rotulo}
                              </span>
                              <span className={s.contatoTexto}>
                                {contato.valor}
                              </span>
                            </a>
                          ) : (
                            <span className={s.contato} title={contato.valor}>
                              <span className={s.contatoBolha}>
                                <Icone
                                  tracos={tracosDoIcone[contato.tipo]}
                                  className={s.contatoIcone}
                                />
                              </span>
                              <span className={s.contatoRotulo}>
                                {contato.rotulo}
                              </span>
                              <span className={s.contatoTexto}>
                                {contato.valor}
                              </span>
                            </span>
                          )}
                        </li>
                      ))}
                      <li className={s.soEmPe}>
                        <button
                          type="button"
                          className={s.contato}
                          onClick={cartao.salvarContato}
                          title={rotulos.salvar}
                          data-nao-vira
                        >
                          <span className={s.contatoBolha}>
                            <Icone
                              tracos={tracosDaAcao.salvar}
                              className={s.contatoIcone}
                            />
                          </span>
                          <span className={s.contatoRotulo}>
                            {rotulos.salvarCurto}
                          </span>
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div className={s.acoes}>
                    <button
                      type="button"
                      className={s.salvar}
                      onClick={cartao.salvarContato}
                      data-nao-vira
                    >
                      <Icone
                        tracos={tracosDaAcao.salvar}
                        className={s.botaoIcone}
                      />
                      <span className={s.soNoToque}>{rotulos.salvar}</span>
                      <span className={s.soNoMouse}>{rotulos.salvarMouse}</span>
                    </button>
                    <a
                      className={s.entrar}
                      href={destino}
                      onClick={cartao.entrarNoSite}
                      data-nao-vira
                    >
                      {rotulos.entrar}
                      <Icone
                        tracos={tracosDaAcao.seta}
                        className={s.entrarSeta}
                      />
                    </a>
                  </div>
                </div>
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

// Ícone de contorno, sempre decorativo: o texto ao lado é quem dá o nome.
function Icone({ tracos, className }: { tracos: string[]; className: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {tracos.map((traco) => (
        <path key={traco} d={traco} />
      ))}
    </svg>
  )
}
