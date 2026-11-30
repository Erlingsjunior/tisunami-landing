import { geradorDeCartaoStyles as s } from './GeradorDeCartao.styles'
import type { GeradorDeCartaoProps } from './GeradorDeCartao.types'

// Só JSX: a porta do time e o formulário rápido do cartão. Quem confere o
// código, valida, gera e guarda o cartão é o hook da tela.
export function GeradorDeCartao({
  fase,
  carregando,
  inativo,
  portao,
  formulario,
  diretor,
  cargos,
  times,
  inicial,
  erros,
  codigoErrado,
  falhou,
  ocupado,
  temCartao,
  aoEntrar,
  aoGerar,
  aoMudar,
  aoVoltar,
}: GeradorDeCartaoProps) {
  return (
    <section className={s.raiz} aria-live="polite" aria-busy={ocupado}>
      {fase === 'carregando' ? (
        <p className={s.carregando}>{carregando}</p>
      ) : null}

      {fase === 'inativo' ? (
        <>
          <h2 className={s.titulo}>{inativo.titulo}</h2>
          <p className={s.descricao}>{inativo.descricao}</p>
        </>
      ) : null}

      {fase === 'portao' ? (
        <>
          <p className={s.selo}>{portao.selo}</p>
          <h2 className={s.titulo}>{portao.titulo}</h2>
          <p className={s.descricao}>{portao.descricao}</p>
          <form className={s.formulario} onSubmit={aoEntrar} noValidate>
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="gerador-codigo">
                {portao.campo}
              </label>
              <input
                id="gerador-codigo"
                className={s.entrada}
                name="codigo"
                type="password"
                autoComplete="off"
                required
                aria-invalid={codigoErrado}
                aria-describedby={
                  codigoErrado ? 'gerador-codigo-erro' : undefined
                }
              />
              {codigoErrado ? (
                <p id="gerador-codigo-erro" className={s.erro}>
                  {portao.erro}
                </p>
              ) : null}
            </div>
            <button type="submit" className={s.acao} disabled={ocupado}>
              {ocupado ? portao.entrando : portao.acao}
            </button>
          </form>
        </>
      ) : null}

      {fase === 'formulario' ? (
        <>
          <p className={s.selo}>{formulario.selo}</p>
          <h2 className={s.titulo}>{formulario.titulo}</h2>
          <p className={s.descricao}>{formulario.descricao}</p>
          <form
            className={s.formulario}
            onSubmit={aoGerar}
            onChange={aoMudar}
            noValidate
          >
            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="gerador-nome">
                {formulario.campos.nome.rotulo}
              </label>
              <input
                id="gerador-nome"
                className={s.entrada}
                name="nome"
                type="text"
                autoComplete="name"
                placeholder={formulario.campos.nome.dica}
                defaultValue={inicial.nome}
                aria-invalid={Boolean(erros.nome)}
                aria-describedby={erros.nome ? 'gerador-nome-erro' : undefined}
              />
              {erros.nome ? (
                <p id="gerador-nome-erro" className={s.erro}>
                  {erros.nome}
                </p>
              ) : null}
            </div>

            <div className={s.grupo}>
              <label className={s.rotulo} htmlFor="gerador-telefone">
                {formulario.campos.telefone.rotulo}
              </label>
              <input
                id="gerador-telefone"
                className={s.entrada}
                name="telefone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={formulario.campos.telefone.dica}
                defaultValue={inicial.telefone}
                aria-invalid={Boolean(erros.telefone)}
                aria-describedby={
                  erros.telefone ? 'gerador-telefone-erro' : undefined
                }
              />
              {erros.telefone ? (
                <p id="gerador-telefone-erro" className={s.erro}>
                  {erros.telefone}
                </p>
              ) : null}
            </div>

            <div className={s.dupla}>
              <div className={s.grupo}>
                <label className={s.rotulo} htmlFor="gerador-cargo">
                  {formulario.campos.cargo.rotulo}
                </label>
                <select
                  id="gerador-cargo"
                  className={s.escolha}
                  name="cargo"
                  defaultValue={inicial.cargo ?? ''}
                  aria-invalid={Boolean(erros.cargo)}
                  aria-describedby={
                    erros.cargo ? 'gerador-cargo-erro' : undefined
                  }
                >
                  <option value="" disabled>
                    {formulario.campos.cargo.dica}
                  </option>
                  {cargos.map((cargo) => (
                    <option key={cargo.id} value={cargo.id}>
                      {cargo.rotulo}
                    </option>
                  ))}
                </select>
                {erros.cargo ? (
                  <p id="gerador-cargo-erro" className={s.erro}>
                    {erros.cargo}
                  </p>
                ) : null}
              </div>

              <div className={s.grupo}>
                <label className={s.rotulo} htmlFor="gerador-time">
                  {formulario.campos.time.rotulo}
                </label>
                <select
                  id="gerador-time"
                  className={s.escolha}
                  name="time"
                  defaultValue={inicial.time ?? ''}
                  aria-invalid={Boolean(erros.time)}
                  aria-describedby={
                    erros.time ? 'gerador-time-erro' : undefined
                  }
                >
                  <option value="" disabled>
                    {formulario.campos.time.dica}
                  </option>
                  {times.map((time) => (
                    <option key={time.id} value={time.id}>
                      {time.rotulo}
                    </option>
                  ))}
                </select>
                {erros.time ? (
                  <p id="gerador-time-erro" className={s.erro}>
                    {erros.time}
                  </p>
                ) : null}
              </div>
            </div>

            {falhou ? <p className={s.falha}>{formulario.falha}</p> : null}
            <button type="submit" className={s.acao} disabled={ocupado}>
              {ocupado ? formulario.gerando : formulario.acao}
            </button>
            {temCartao ? (
              <button type="button" className={s.voltar} onClick={aoVoltar}>
                {formulario.voltar}
              </button>
            ) : null}
          </form>
        </>
      ) : null}

      {fase === 'portao' || fase === 'inativo' ? (
        <p className={s.diretor}>
          {diretor.pergunta}{' '}
          <a className={s.diretorLink} href={diretor.href}>
            {diretor.rotulo}
          </a>
        </p>
      ) : null}
    </section>
  )
}
