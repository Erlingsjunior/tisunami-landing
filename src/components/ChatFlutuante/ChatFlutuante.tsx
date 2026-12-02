import { Link } from '@tanstack/react-router'
import { useChatFlutuante } from '@/hooks/useChatFlutuante'
import { chatFlutuanteStyles as s } from './ChatFlutuante.styles'
import type { ChatFlutuanteProps } from './ChatFlutuante.types'

// Só JSX. A conversa com o motor do BotAí mora em useChatFlutuante.
export function ChatFlutuante(t: ChatFlutuanteProps) {
  const c = useChatFlutuante(t)

  return (
    <>
      <section
        className={s.janela({ aberto: c.aberto })}
        aria-label={t.nome}
        aria-hidden={!c.aberto}
        inert={!c.aberto}
      >
        <header className={s.topo}>
          <span className={s.avatar} aria-hidden="true">
            {t.nome.slice(0, 1)}
          </span>
          <div className={s.identidade}>
            <p className={s.nome}>{t.nome}</p>
            <p className={s.status}>
              <span className={s.statusPonto} aria-hidden="true" />
              {t.status}
            </p>
          </div>
          <button
            className={s.fechar}
            type="button"
            onClick={c.fechar}
            aria-label={t.fechar}
          >
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
              <path
                d="M3 3l10 10M13 3 3 13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className={s.mensagens} aria-live="polite">
          {c.mensagens.map((m) => (
            <p key={m.id} className={s.mensagem({ autor: m.autor })}>
              {m.texto}
            </p>
          ))}
          {c.digitando ? (
            <p className={s.digitando}>
              <span className={s.pontos} aria-hidden="true">
                <span className={s.ponto} />
                <span className={`${s.ponto} [animation-delay:0.15s]`} />
                <span className={`${s.ponto} [animation-delay:0.3s]`} />
              </span>
              {c.pensamento}
            </p>
          ) : null}
          <div ref={c.fimRef} />
        </div>

        <form className={s.entrada} onSubmit={c.aoEnviar}>
          <input
            className={s.campo}
            name="mensagem"
            placeholder={t.dica}
            autoComplete="off"
            maxLength={600}
          />
          <button className={s.enviar} type="submit" disabled={c.digitando}>
            {t.enviar}
          </button>
        </form>
        <Link className={s.assinatura} to={t.assinatura.href}>
          {t.assinatura.texto}
        </Link>
      </section>

      <button
        className={s.botao}
        type="button"
        onClick={c.alternar}
        aria-expanded={c.aberto}
        data-chamando={c.chamando}
        aria-label={c.aberto ? t.fechar : t.abrir}
      >
        {c.aberto ? null : <span className={s.pulso} aria-hidden="true" />}
        <svg
          className={`${s.icone} relative`}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          {/* Balão de conversa com uma onda dentro. */}
          <path
            d="M6 8.5A3.5 3.5 0 0 1 9.5 5h13A3.5 3.5 0 0 1 26 8.5v9a3.5 3.5 0 0 1-3.5 3.5H14l-6 5v-5.2A3.5 3.5 0 0 1 6 17.5z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M10 14c1.5-1.6 3-1.6 4.5 0s3 1.6 4.5 0 2-1.2 3 0"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </>
  )
}
