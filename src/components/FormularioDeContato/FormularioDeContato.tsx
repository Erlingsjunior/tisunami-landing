import { PartyPopper } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { useContato } from '@/hooks/useContato'
import { formularioDeContatoStyles as s } from './FormularioDeContato.styles'
import type { FormularioDeContatoProps } from './FormularioDeContato.types'

// Só JSX. Validação (Zod), envio e estados moram em useContato. É o mesmo
// formulário da seção Contato da home e da janela "Falar com uma pessoa".
export function FormularioDeContato({
  id,
  campos,
  opcional,
  acao,
  sucesso,
  falha,
  erros,
  origem = '',
  compacto = false,
  aoEnviado,
}: FormularioDeContatoProps) {
  const contato = useContato(erros, aoEnviado)
  const v = { compacto }

  return (
    <div aria-live="polite">
      {contato.enviado ? (
        <div className={s.sucesso(v)}>
          {compacto ? (
            <span className={s.festa} aria-hidden="true">
              <PartyPopper className={s.festaIcone} />
            </span>
          ) : null}
          <h3
            ref={compacto ? contato.sucessoRef : undefined}
            tabIndex={compacto ? -1 : undefined}
            className={s.sucessoTitulo(v)}
          >
            {sucesso.titulo}
          </h3>
          <p className={s.sucessoDescricao(v)}>{sucesso.descricao}</p>
          {compacto ? (
            <BotaoDeAgua
              rotulo={sucesso.acao}
              variante="vidro"
              aoClicar={contato.escreverOutra}
            />
          ) : (
            <button
              type="button"
              className={s.sucessoAcao}
              onClick={contato.escreverOutra}
            >
              {sucesso.acao}
            </button>
          )}
        </div>
      ) : (
        <form
          className={s.formulario(v)}
          onSubmit={contato.aoEnviar}
          onChange={contato.aoMudar}
          onFocus={contato.aoFocar}
          aria-busy={contato.enviando}
          data-enviando={contato.enviando}
          noValidate
        >
          <div className={s.dupla(v)}>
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
                  className={s.entrada(v)}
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
                  className={s.entrada(v)}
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
                className={s.entrada(v)}
              />
            </div>
          </div>

          <fieldset className={s.grupo} aria-labelledby={`${id}-interesse`}>
            <p className={s.rotulo} id={`${id}-interesse`}>
              <span className={s.ordem} aria-hidden="true">
                04
              </span>
              {campos.interesse.rotulo}
              <span className={s.opcional}>({campos.interesse.dica})</span>
            </p>
            <div className={s.opcoes(v)}>
              {campos.interesse.opcoes.map((opcao) => (
                <label key={opcao} className={s.opcao}>
                  <input
                    type="checkbox"
                    name="interesse"
                    value={opcao}
                    className={s.opcaoEntrada}
                  />
                  <span className={s.opcaoRotulo(v)}>{opcao}</span>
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
                rows={compacto ? 3 : 4}
                placeholder={campos.mensagem.dica}
                className={`${s.entrada(v)} ${s.areaTexto(v)}`}
                aria-invalid={contato.erros.mensagem ? true : undefined}
                aria-describedby={
                  contato.erros.mensagem ? `${id}-mensagem-erro` : undefined
                }
              />
            </div>
            {contato.erros.mensagem ? (
              <p id={`${id}-mensagem-erro`} className={s.erro}>
                {contato.erros.mensagem}
              </p>
            ) : null}
          </div>

          {origem ? <input type="hidden" name="origem" value={origem} /> : null}
          <input
            type="text"
            name="site"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className={s.armadilha}
          />

          <div className={s.rodape(v)}>
            {contato.falhou ? (
              <p className={s.falha} role="alert">
                {falha}
              </p>
            ) : null}
            {compacto ? (
              <span className={s.acaoDeAgua}>
                <BotaoDeAgua
                  rotulo={contato.enviando ? acao.enviando : acao.rotulo}
                  tipo="submit"
                  desativado={contato.enviando}
                />
              </span>
            ) : (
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
            )}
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
  )
}
