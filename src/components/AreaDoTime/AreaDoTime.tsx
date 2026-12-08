import { ArrowLeftRight, Headset, History, IdCard, Plus, X } from 'lucide-react'
import { AbasDeAgua } from '@/components/AbasDeAgua/AbasDeAgua'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { areaDoTimeStyles as s } from './AreaDoTime.styles'
import type { AreaDoTimeProps, OpcaoDaArea } from './AreaDoTime.types'

// Só JSX: a área do time. Fora, nome + código do cartão; dentro, um aplicativo
// em tela cheia: abas compactas (Maia, Marina, Suíte, Dave e falar com a
// T.I.Sunami) e a escolhida em todo o resto da janela. Nas conversas, a coluna
// de conversas antigas fica do lado que a pessoa escolher.
// Toda a lógica mora no hook da tela.
export function AreaDoTime({
  fase,
  carregando,
  falha,
  login,
  dentro,
  nome,
  escolhida,
  aoEscolher,
  aoFalarComPessoa,
  cartao,
  cartaoDeVisita,
  chat,
  conversas,
  campos,
  naoConfere,
  falhou,
  ocupado,
  aoEntrar,
  dave,
  suite,
}: AreaDoTimeProps) {
  if (fase === 'dentro') {
    const textos = dentro.conversas
    return (
      <section className={s.dentro} aria-label={dentro.selo}>
        <div className={s.barra}>
          <p className={s.ola}>
            <span className={s.olaSelo}>{dentro.selo}</span>
            <span className={s.olaNome}>
              {dentro.saudacao} {nome}
            </span>
          </p>
          <div className={s.abas}>
            <AbasDeAgua
              rotulo={dentro.selo}
              abas={dentro.opcoes.map((opcao) => ({
                id: opcao.id,
                titulo: opcao.nome,
              }))}
              ativa={escolhida}
              aoEscolher={(id) => aoEscolher(id as OpcaoDaArea)}
              compacta
            />
          </div>
          <BotaoDeAgua
            rotulo={dentro.pessoa}
            variante="vidro"
            tamanho="pequeno"
            icone={Headset}
            aoClicar={aoFalarComPessoa}
          />
        </div>

        <div
          key={escolhida}
          id={`painel-${escolhida}`}
          role="tabpanel"
          aria-labelledby={`aba-${escolhida}`}
          className={s.palco}
        >
          {chat ? (
            <>
              <aside
                className={s.coluna({
                  lado: conversas.lado,
                  aberta: conversas.aberta,
                  visual: chat.visual,
                })}
                aria-label={textos.titulo}
              >
                <div className={s.colunaTopo({ visual: chat.visual })}>
                  <span className={s.colunaTitulo({ visual: chat.visual })}>
                    {textos.titulo}
                  </span>
                  <span className={s.colunaBotoes}>
                    <button
                      type="button"
                      className={s.icone({ visual: chat.visual })}
                      title={textos.trocarLado}
                      aria-label={textos.trocarLado}
                      onClick={conversas.aoTrocarLado}
                    >
                      <ArrowLeftRight className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={`${s.icone({ visual: chat.visual })} lg:hidden`}
                      title={textos.esconder}
                      aria-label={textos.esconder}
                      onClick={conversas.aoAlternar}
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </span>
                </div>
                <div className={s.nova}>
                  {chat.visual === 'vidro' ? (
                    <BotaoDeAgua
                      rotulo={textos.nova}
                      tamanho="pequeno"
                      icone={Plus}
                      aoClicar={conversas.aoNova}
                    />
                  ) : (
                    <button
                      type="button"
                      className={s.novaFluent}
                      onClick={conversas.aoNova}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      {textos.nova}
                    </button>
                  )}
                </div>
                {conversas.lista.length ? (
                  <ul className={s.lista}>
                    {conversas.lista.map((conversa) => {
                      const atual = conversa.sessao === conversas.atual
                      return (
                        <li key={conversa.sessao}>
                          <button
                            type="button"
                            className={s.item({ atual, visual: chat.visual })}
                            aria-current={atual ? 'true' : undefined}
                            onClick={() =>
                              conversas.aoEscolher(conversa.sessao)
                            }
                          >
                            <span className={s.itemTitulo}>
                              {conversa.titulo}
                            </span>
                            <span
                              className={s.itemQuando({ visual: chat.visual })}
                            >
                              {atual ? textos.atual : conversa.quando}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className={s.vazio({ visual: chat.visual })}>
                    {textos.vazio}
                  </p>
                )}
              </aside>

              <div className={s.janela}>
                {conversas.aberta ? null : (
                  <button
                    type="button"
                    className={`${s.mostrarConversas} ${conversas.lado === 'esquerda' ? 'left-2' : 'right-2'}`}
                    onClick={conversas.aoAlternar}
                  >
                    <History className="size-3.5" aria-hidden="true" />
                    {textos.mostrar}
                  </button>
                )}
                <div className={s.moldura({ visual: chat.visual })}>
                  {chat.situacao === 'pronto' ? (
                    <iframe
                      key={chat.endereco}
                      className={s.frame}
                      src={chat.endereco}
                      title={chat.titulo}
                      allow="clipboard-write"
                      // Igual ao balão do site: com o color-scheme diferente do da
                      // página, o navegador pinta o iframe opaco e o vidro some.
                      style={{ colorScheme: 'normal' }}
                    />
                  ) : chat.situacao === 'dormindo' ? (
                    <output className={s.espera}>
                      <span className={s.esperaTitulo}>
                        {dentro.dormindo.titulo}
                      </span>
                      {dentro.dormindo.texto}
                    </output>
                  ) : (
                    <output className={s.espera}>{dentro.abrindo}</output>
                  )}
                </div>
              </div>
            </>
          ) : null}
          {escolhida === 'dave' ? (
            <div className={s.rolagem}>{dave}</div>
          ) : null}
          {escolhida === 'suite' ? suite : null}
          {escolhida === 'cartao' ? (
            <div className={s.cartao}>
              <p className={s.cartaoTexto}>
                <IdCard className="size-4 text-onda" aria-hidden="true" />
                {dentro.cartao.descricao}
              </p>
              <div className={s.cartaoPalco}>{cartaoDeVisita}</div>
              <BotaoDeAgua
                rotulo={dentro.cartao.abrir}
                href={cartao}
                externo
                tamanho="pequeno"
              />
            </div>
          ) : null}
        </div>
      </section>
    )
  }

  return (
    <section
      className={s.raiz({ largo: false })}
      aria-live="polite"
      aria-busy={ocupado}
    >
      {fase === 'carregando' ? (
        <p className={s.carregando}>{carregando}</p>
      ) : null}

      {fase === 'login' ? (
        <>
          <p className={s.selo}>{login.selo}</p>
          <h2 className={s.titulo}>{login.titulo}</h2>
          <p className={s.descricao}>{login.descricao}</p>
          <form className={s.formulario} onSubmit={aoEntrar} noValidate>
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="time-nome">
                {login.nome.rotulo}
              </label>
              <input
                id="time-nome"
                className={s.entrada}
                name="nome"
                type="text"
                autoComplete="name"
                placeholder={login.nome.dica}
                aria-invalid={Boolean(campos.nome) || naoConfere}
              />
              {campos.nome ? <p className={s.erro}>{campos.nome}</p> : null}
            </div>
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="time-codigo">
                {login.codigo.rotulo}
              </label>
              <input
                id="time-codigo"
                className={`${s.entrada} font-mono uppercase tracking-[0.2em]`}
                name="codigo"
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                placeholder={login.codigo.dica}
                aria-invalid={Boolean(campos.codigo) || naoConfere}
              />
              {campos.codigo ? <p className={s.erro}>{campos.codigo}</p> : null}
              {naoConfere ? <p className={s.erro}>{login.erro}</p> : null}
            </div>
            {falhou ? <p className={s.falha}>{falha}</p> : null}
            <button type="submit" className={s.acao} disabled={ocupado}>
              {ocupado ? login.ocupado : login.acao}
            </button>
          </form>
        </>
      ) : null}
    </section>
  )
}
