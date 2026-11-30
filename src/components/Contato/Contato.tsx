import { useContato } from '@/hooks/useContato'
import { contatoStyles as s } from './Contato.styles'
import type { ContatoProps } from './Contato.types'

// Só JSX. Validação (Zod), envio e estados moram em useContato.
export function Contato({
  id,
  selo,
  titulo,
  descricao,
  passos,
  campos,
  opcional,
  acao,
  sucesso,
  falha,
  erros,
}: ContatoProps) {
  const contato = useContato(erros)

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.corrente} aria-hidden="true">
        <span className={s.fio({ camada: 'fundo' })} />
        <span className={s.fio({ camada: 'meio' })} />
        <span className={s.fio({ camada: 'frente' })} />
      </div>

      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>
            {titulo.map((linha) => (
              <span
                key={linha.texto}
                className={s.linha({ destaque: linha.destaque })}
              >
                {linha.texto}{' '}
              </span>
            ))}
          </h2>
        </header>

        <div className={s.corpo}>
          <div className={s.lado}>
            <p className={s.descricao}>{descricao}</p>
            {passos && passos.length > 0 ? (
              <ol className={s.passos}>
                {passos.map((passo, indice) => (
                  <li key={passo} className={s.passo}>
                    <span className={s.passoOrdem} aria-hidden="true">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                    {passo}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          <div className={s.area} aria-live="polite">
            {contato.enviado ? (
              <div className={s.sucesso}>
                <h3 className={s.sucessoTitulo}>{sucesso.titulo}</h3>
                <p className={s.sucessoDescricao}>{sucesso.descricao}</p>
                <button
                  type="button"
                  className={s.sucessoAcao}
                  onClick={contato.escreverOutra}
                >
                  {sucesso.acao}
                </button>
              </div>
            ) : (
              <form
                className={s.formulario}
                onSubmit={contato.aoEnviar}
                onChange={contato.aoMudar}
                onFocus={contato.aoFocar}
                aria-busy={contato.enviando}
                data-enviando={contato.enviando}
                noValidate
              >
                <div className={s.dupla}>
                  <div className={s.campo}>
                    <label className={s.rotulo} htmlFor={`${id}-nome`}>
                      <span className={s.ordem} aria-hidden="true">
                        01
                      </span>
                      {campos.nome.rotulo}
                    </label>
                    <div className={s.linhaDagua}>
                      <input
                        id={`${id}-nome`}
                        name="nome"
                        type="text"
                        autoComplete="name"
                        placeholder={campos.nome.dica}
                        className={s.entrada}
                        aria-invalid={contato.erros.nome ? true : undefined}
                        aria-describedby={
                          contato.erros.nome ? `${id}-nome-erro` : undefined
                        }
                      />
                    </div>
                    {contato.erros.nome ? (
                      <p id={`${id}-nome-erro`} className={s.erro}>
                        {contato.erros.nome}
                      </p>
                    ) : null}
                  </div>

                  <div className={s.campo}>
                    <label className={s.rotulo} htmlFor={`${id}-email`}>
                      <span className={s.ordem} aria-hidden="true">
                        02
                      </span>
                      {campos.email.rotulo}
                    </label>
                    <div className={s.linhaDagua}>
                      <input
                        id={`${id}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder={campos.email.dica}
                        className={s.entrada}
                        aria-invalid={contato.erros.email ? true : undefined}
                        aria-describedby={
                          contato.erros.email ? `${id}-email-erro` : undefined
                        }
                      />
                    </div>
                    {contato.erros.email ? (
                      <p id={`${id}-email-erro`} className={s.erro}>
                        {contato.erros.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className={s.campo}>
                  <label className={s.rotulo} htmlFor={`${id}-empresa`}>
                    <span className={s.ordem} aria-hidden="true">
                      03
                    </span>
                    {campos.empresa.rotulo}
                    <span className={s.opcional}>({opcional})</span>
                  </label>
                  <div className={s.linhaDagua}>
                    <input
                      id={`${id}-empresa`}
                      name="empresa"
                      type="text"
                      autoComplete="organization"
                      placeholder={campos.empresa.dica}
                      className={s.entrada}
                    />
                  </div>
                </div>

                <fieldset
                  className={s.grupo}
                  aria-labelledby={`${id}-interesse`}
                >
                  <p className={s.rotulo} id={`${id}-interesse`}>
                    <span className={s.ordem} aria-hidden="true">
                      04
                    </span>
                    {campos.interesse.rotulo}
                    <span className={s.opcional}>
                      ({campos.interesse.dica})
                    </span>
                  </p>
                  <div className={s.opcoes}>
                    {campos.interesse.opcoes.map((opcao) => (
                      <label key={opcao} className={s.opcao}>
                        <input
                          type="checkbox"
                          name="interesse"
                          value={opcao}
                          className={s.opcaoEntrada}
                        />
                        <span className={s.opcaoRotulo}>{opcao}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={s.campo}>
                  <label className={s.rotulo} htmlFor={`${id}-mensagem`}>
                    <span className={s.ordem} aria-hidden="true">
                      05
                    </span>
                    {campos.mensagem.rotulo}
                  </label>
                  <div className={s.linhaDagua}>
                    <textarea
                      id={`${id}-mensagem`}
                      name="mensagem"
                      rows={4}
                      placeholder={campos.mensagem.dica}
                      className={`${s.entrada} ${s.areaTexto}`}
                      aria-invalid={contato.erros.mensagem ? true : undefined}
                      aria-describedby={
                        contato.erros.mensagem
                          ? `${id}-mensagem-erro`
                          : undefined
                      }
                    />
                  </div>
                  {contato.erros.mensagem ? (
                    <p id={`${id}-mensagem-erro`} className={s.erro}>
                      {contato.erros.mensagem}
                    </p>
                  ) : null}
                </div>

                <input
                  type="text"
                  name="site"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className={s.armadilha}
                />

                <div className={s.rodape}>
                  {contato.falhou ? (
                    <p className={s.falha} role="alert">
                      {falha}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    className={s.acao}
                    disabled={contato.enviando}
                  >
                    {contato.enviando ? acao.enviando : acao.rotulo}
                    {contato.enviando ? (
                      <svg
                        className={s.girando}
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 2a6 6 0 1 0 6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        className={s.seta}
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 8h11m0 0L8.5 3.5M13 8l-4.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                  {contato.enviando ? (
                    <p className={s.aguarde}>
                      <span className={s.aguardeTrilho} aria-hidden="true">
                        <span className={s.aguardeBarra} />
                      </span>
                      {contato.demorando ? acao.demora : acao.aguarde}
                    </p>
                  ) : null}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
