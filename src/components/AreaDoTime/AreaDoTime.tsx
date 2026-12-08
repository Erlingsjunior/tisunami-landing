import { Bot, Headset, MessagesSquare, Sparkles } from 'lucide-react'
import { areaDoTimeStyles as s } from './AreaDoTime.styles'
import type { AreaDoTimeProps, OpcaoDaArea } from './AreaDoTime.types'

const ICONES: Record<OpcaoDaArea, typeof Bot> = {
  maia: Sparkles,
  marina: MessagesSquare,
  dave: Bot,
  pessoa: Headset,
}

// Só JSX: a área do time. Fora, nome + código do cartão; dentro, as quatro
// opções (Maia, Marina, Dave e falar com a T.I.Sunami), sem limite de teste.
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
  chat,
  campos,
  naoConfere,
  falhou,
  ocupado,
  aoEntrar,
  dave,
}: AreaDoTimeProps) {
  return (
    <section
      className={s.raiz({ largo: fase === 'dentro' })}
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

      {fase === 'dentro' ? (
        <>
          <p className={s.selo}>{dentro.selo}</p>
          <h2 className={s.titulo}>
            {dentro.saudacao} {nome}
          </h2>
          <p className={s.descricao}>{dentro.descricao}</p>

          <ul className={s.opcoes}>
            {dentro.opcoes.map((opcao) => {
              const Icone = ICONES[opcao.id]
              const ativa = opcao.id === escolhida
              return (
                <li key={opcao.id}>
                  <button
                    type="button"
                    className={s.opcao({ ativa })}
                    aria-pressed={ativa}
                    onClick={() => aoEscolher(opcao.id)}
                  >
                    <span className={s.opcaoTopo}>
                      <Icone className={s.opcaoIcone} aria-hidden="true" />
                      {opcao.nome}
                    </span>
                    <span className={s.opcaoTexto({ ativa })}>
                      {opcao.descricao}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className={s.palco}>
            {chat ? (
              <div className={s.moldura}>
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
            ) : null}
            {escolhida === 'dave' ? <div className={s.dave}>{dave}</div> : null}
          </div>
        </>
      ) : null}
    </section>
  )
}
