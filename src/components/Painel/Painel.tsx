import { painelStyles as s } from './Painel.styles'
import type { PainelProps } from './Painel.types'

// Só JSX: o painel da direção. Primeiro acesso, login e, dentro, o cadastro
// do time com o código de cada cartão. Toda a lógica mora no hook da tela.
export function Painel({
  fase,
  carregando,
  falha,
  primeiro,
  login,
  dentro,
  nome,
  equipe,
  codigoNovo,
  campos,
  senhaErrada,
  falhou,
  ocupado,
  aoPrimeiroAcesso,
  aoEntrar,
  aoCadastrar,
  aoRemover,
}: PainelProps) {
  return (
    <section
      className={s.raiz({ largo: fase === 'dentro' })}
      aria-live="polite"
      aria-busy={ocupado}
    >
      {fase === 'carregando' ? (
        <p className={s.carregando}>{carregando}</p>
      ) : null}

      {fase === 'primeiro' ? (
        <>
          <p className={s.selo}>{primeiro.selo}</p>
          <h2 className={s.titulo}>{primeiro.titulo}</h2>
          <p className={s.descricao}>{primeiro.descricao}</p>
          <form className={s.formulario} onSubmit={aoPrimeiroAcesso} noValidate>
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="painel-nome">
                {primeiro.nome}
              </label>
              <input
                id="painel-nome"
                className={s.entrada}
                name="nome"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(campos.nome)}
              />
              {campos.nome ? <p className={s.erro}>{campos.nome}</p> : null}
            </div>
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="painel-senha-nova">
                {primeiro.senha}
              </label>
              <input
                id="painel-senha-nova"
                className={s.entrada}
                name="senha"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(campos.senha)}
              />
              {campos.senha ? <p className={s.erro}>{campos.senha}</p> : null}
            </div>
            {falhou ? <p className={s.falha}>{falha}</p> : null}
            <button type="submit" className={s.acao} disabled={ocupado}>
              {ocupado ? primeiro.ocupado : primeiro.acao}
            </button>
          </form>
        </>
      ) : null}

      {fase === 'login' ? (
        <>
          <p className={s.selo}>{login.selo}</p>
          <h2 className={s.titulo}>{login.titulo}</h2>
          <p className={s.descricao}>{login.descricao}</p>
          <form className={s.formulario} onSubmit={aoEntrar} noValidate>
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="painel-senha">
                {login.senha}
              </label>
              <input
                id="painel-senha"
                className={s.entrada}
                name="senha"
                type="password"
                autoComplete="current-password"
                aria-invalid={senhaErrada}
              />
              {senhaErrada ? <p className={s.erro}>{login.erro}</p> : null}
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

          <div className={s.colunas}>
            <div>
              <h3 className={s.subtitulo}>{dentro.novo.titulo}</h3>
              <p className={s.descricao}>{dentro.novo.descricao}</p>
              <form className={s.formulario} onSubmit={aoCadastrar} noValidate>
                <div className={s.grupo}>
                  <label className={s.rotulo} htmlFor="painel-pessoa-nome">
                    {dentro.novo.nome.rotulo}
                  </label>
                  <input
                    id="painel-pessoa-nome"
                    className={s.entrada}
                    name="nome"
                    type="text"
                    autoComplete="off"
                    placeholder={dentro.novo.nome.dica}
                    aria-invalid={Boolean(campos.nome)}
                  />
                  {campos.nome ? <p className={s.erro}>{campos.nome}</p> : null}
                </div>
                <div className={s.dupla}>
                  <div className={s.grupo}>
                    <label className={s.rotulo} htmlFor="painel-pessoa-funcao">
                      {dentro.novo.funcao.rotulo}
                    </label>
                    <input
                      id="painel-pessoa-funcao"
                      className={s.entrada}
                      name="funcao"
                      type="text"
                      autoComplete="off"
                      placeholder={dentro.novo.funcao.dica}
                      aria-invalid={Boolean(campos.funcao)}
                    />
                    {campos.funcao ? (
                      <p className={s.erro}>{campos.funcao}</p>
                    ) : null}
                  </div>
                  <div className={s.grupo}>
                    <label className={s.rotulo} htmlFor="painel-pessoa-time">
                      {dentro.novo.time.rotulo}
                    </label>
                    <input
                      id="painel-pessoa-time"
                      className={s.entrada}
                      name="time"
                      type="text"
                      autoComplete="off"
                      placeholder={dentro.novo.time.dica}
                      aria-invalid={Boolean(campos.time)}
                    />
                    {campos.time ? (
                      <p className={s.erro}>{campos.time}</p>
                    ) : null}
                  </div>
                </div>
                <div className={s.grupo}>
                  <label className={s.rotulo} htmlFor="painel-pessoa-telefone">
                    {dentro.novo.telefone.rotulo}
                  </label>
                  <input
                    id="painel-pessoa-telefone"
                    className={s.entrada}
                    name="telefone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="off"
                    placeholder={dentro.novo.telefone.dica}
                    aria-invalid={Boolean(campos.telefone)}
                  />
                  {campos.telefone ? (
                    <p className={s.erro}>{campos.telefone}</p>
                  ) : null}
                </div>
                {falhou ? <p className={s.falha}>{falha}</p> : null}
                {codigoNovo ? (
                  <p className={s.pronto}>
                    {dentro.novo.pronto}
                    <span className={s.prontoCodigo}>{codigoNovo}</span>
                  </p>
                ) : null}
                <button type="submit" className={s.acao} disabled={ocupado}>
                  {ocupado ? dentro.novo.ocupado : dentro.novo.acao}
                </button>
              </form>
            </div>

            <div>
              <h3 className={s.subtitulo}>{dentro.equipe.titulo}</h3>
              {equipe.length === 0 ? (
                <p className={s.vazio}>{dentro.equipe.vazio}</p>
              ) : (
                <ul className={s.lista}>
                  {equipe.map((pessoa) => (
                    <li key={pessoa.codigo} className={s.pessoa}>
                      <span className={s.pessoaCodigo}>{pessoa.codigo}</span>
                      <div className={s.pessoaDados}>
                        <p className={s.pessoaNome}>{pessoa.nome}</p>
                        <p className={s.pessoaCargo}>
                          {pessoa.cargo} ·{' '}
                          {pessoa.telefone ?? dentro.equipe.semTelefone}
                        </p>
                      </div>
                      <div className={s.pessoaAcoes}>
                        <a className={s.link} href={pessoa.href}>
                          {dentro.equipe.verCartao}
                        </a>
                        <button
                          type="button"
                          className={s.remover({
                            confirmando: pessoa.confirmando,
                          })}
                          onClick={aoRemover(pessoa.codigo)}
                          disabled={ocupado}
                        >
                          {pessoa.confirmando
                            ? dentro.equipe.confirmar
                            : dentro.equipe.remover}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      ) : null}
    </section>
  )
}
