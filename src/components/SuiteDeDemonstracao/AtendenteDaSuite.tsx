import {
  Bell,
  Bot,
  Minus,
  PanelRight,
  PictureInPicture2,
  Send,
  Smartphone,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { useAtendenteDaSuite } from '@/hooks/useAtendenteDaSuite'
import type { useLayoutDaSuite } from '@/hooks/useLayoutDaSuite'
import { suiteStyles as s } from './SuiteDeDemonstracao.styles'
import type {
  ModuloDaSuite,
  SuiteDeDemonstracaoData,
} from './SuiteDeDemonstracao.types'

type Props = {
  textos: SuiteDeDemonstracaoData['atendente']
  negocio: string
  layout: ReturnType<typeof useLayoutDaSuite>['atendente']
  atendente: ReturnType<typeof useAtendenteDaSuite>
  aoIrPara: (modulo: ModuloDaSuite) => void
}

const PERGUNTAS = ['resumo', 'proximo', 'falta'] as const

// Só JSX: o atendente do negócio. Na aba Avisos ele conta ao dono o que mudou
// na suíte e quem escreveu; no Celular do cliente, quem testa faz o papel do
// cliente e vê o atendente responder com o que está na suíte.
export function AtendenteDaSuite({
  textos: t,
  negocio,
  layout,
  atendente: a,
  aoIrPara,
}: Props) {
  const flutuante = layout.modo === 'flutuante'
  // flutuando, vai para o corpo da página: nada em volta o prende
  const noCorpo = (conteudo: ReactNode) =>
    typeof document === 'undefined'
      ? null
      : createPortal(conteudo, document.body)

  if (!layout.aberto)
    return noCorpo(
      <button
        type="button"
        className={s.bolha}
        onClick={layout.alternar}
        aria-label={
          a.naoLidos ? `${t.abrir} · ${a.naoLidos} ${t.naoLidos}` : t.abrir
        }
        title={t.abrir}
      >
        <Bot className="size-6" aria-hidden="true" />
        {a.naoLidos ? (
          <span className={s.contador} aria-hidden="true">
            {a.naoLidos}
          </span>
        ) : null}
      </button>,
    )

  const painel = (
    <aside
      className={s.atendente({ modo: flutuante ? 'flutuante' : 'lado' })}
      style={
        flutuante
          ? {
              right: layout.posicao.direita,
              bottom: layout.posicao.baixo,
              width: `min(${layout.largura}px, calc(100vw - 1rem))`,
            }
          : undefined
      }
      aria-label={t.titulo}
    >
      {/* biome-ignore lint/a11y/useSemanticElements: separador que se arrasta, com teclado */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={t.largura}
        aria-valuenow={layout.largura}
        tabIndex={0}
        className={s.puxador({ lado: 'esquerda' })}
        onPointerDown={layout.puxar}
        onKeyDown={layout.teclas}
      />
      <header
        className={s.atendenteTopo({ movel: flutuante })}
        onPointerDown={flutuante ? layout.mover : undefined}
        title={flutuante ? t.mover : undefined}
      >
        <span className={s.atendenteRosto} aria-hidden="true">
          <Bot className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={s.atendenteNome}>{t.titulo}</span>
          <span className={s.atendenteNegocio}>{negocio}</span>
        </span>
        <button
          type="button"
          className={s.iconeBotao}
          onClick={layout.soltarOuPrender}
          aria-label={flutuante ? t.prender : t.soltar}
          title={flutuante ? t.prender : t.soltar}
        >
          {flutuante ? (
            <PanelRight className="size-4" aria-hidden="true" />
          ) : (
            <PictureInPicture2 className="size-4" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className={s.iconeBotao}
          onClick={layout.fechar}
          aria-label={t.minimizar}
          title={t.minimizar}
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
      </header>

      <div className={s.atendenteAbas} role="tablist" aria-label={t.titulo}>
        <button
          type="button"
          role="tab"
          aria-selected={a.aba === 'avisos'}
          className={s.atendenteAba({ ativa: a.aba === 'avisos' })}
          onClick={() => a.escolherAba('avisos')}
        >
          <Bell className="size-3.5" aria-hidden="true" />
          {t.abas.avisos}
          {a.naoLidos ? (
            <span className={s.contadorPequeno}>{a.naoLidos}</span>
          ) : null}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={a.aba === 'cliente'}
          className={s.atendenteAba({ ativa: a.aba === 'cliente' })}
          onClick={() => a.escolherAba('cliente')}
        >
          <Smartphone className="size-3.5" aria-hidden="true" />
          {t.abas.cliente}
        </button>
      </div>

      {a.aba === 'avisos' ? (
        <>
          {/* de baixo para cima: o aviso mais novo fica sempre à vista */}
          <ol className={s.fluxo} aria-live="polite">
            {[...a.avisos].reverse().map((aviso) => (
              <li key={aviso.id} className={s.avisoItem}>
                <button
                  type="button"
                  className={s.avisoCartao({ tom: aviso.tom })}
                  disabled={!aviso.modulo}
                  onClick={() => aviso.modulo && aoIrPara(aviso.modulo)}
                >
                  <span>{aviso.texto}</span>
                  <span className={s.avisoHora}>{aviso.hora}</span>
                </button>
              </li>
            ))}
            <li className={s.apresentacao}>{t.apresentacao}</li>
          </ol>
          <div className={s.perguntas}>
            {PERGUNTAS.map((qual) => (
              <button
                key={qual}
                type="button"
                className={s.chip}
                onClick={() => a.perguntar(qual)}
              >
                {t.perguntas[qual]}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className={s.clienteDica}>{t.clienteDica}</p>
          <ol className={s.fluxo} aria-live="polite">
            {a.digitando ? (
              <li className={s.fala({ quem: 'atendente' })}>
                <span className={s.digitando} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </li>
            ) : null}
            {[...a.conversa].reverse().map((fala) => (
              <li key={fala.id} className={s.fala({ quem: fala.quem })}>
                {fala.texto}
              </li>
            ))}
          </ol>
          {a.opcoes.length ? (
            <div className={s.perguntas}>
              {a.opcoes.map((opcao) => (
                <button
                  key={opcao}
                  type="button"
                  className={s.chip}
                  onClick={() => a.enviarComoCliente(opcao)}
                >
                  {opcao}
                </button>
              ))}
            </div>
          ) : null}
          <form className={s.escrever} onSubmit={a.aoEnviar}>
            <input
              className={s.campo}
              name="mensagem"
              placeholder={t.clienteCampo}
              autoComplete="off"
              maxLength={300}
            />
            <button
              type="submit"
              className={s.iconeBotaoCheio}
              aria-label={t.enviar}
              title={t.enviar}
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </>
      )}
    </aside>
  )

  return flutuante ? noCorpo(painel) : painel
}
