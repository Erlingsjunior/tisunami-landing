import {
  Bot,
  Minus,
  PanelRight,
  PictureInPicture2,
  Send,
  Smartphone,
  Undo2,
  UserRound,
  X,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { Atendente } from '@/hooks/useAtendenteDaSuite'
import type { useLayoutDaSuite } from '@/hooks/useLayoutDaSuite'
import { corDe, type Negocio, porId, primeiroNome } from '@/utils/suite'
import { Avatar } from './Avatar'
import { suiteStyles as s } from './SuiteDeDemonstracao.styles'
import type {
  ModuloDaSuite,
  SuiteDeDemonstracaoData,
} from './SuiteDeDemonstracao.types'

type Props = {
  textos: SuiteDeDemonstracaoData['atendente']
  negocio: Negocio
  layout: ReturnType<typeof useLayoutDaSuite>['atendente']
  atendente: Atendente
  aoIrPara: (modulo: ModuloDaSuite) => void
}

const corDoCliente = (id: string) => ({ '--cor': corDe(id) }) as CSSProperties

function Digitando() {
  return (
    <span className={s.digitando} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

// Só JSX: o atendente do negócio, numa conversa com o dono. Os avisos da
// suíte, os pedidos, as mensagens que ele manda e as respostas de cada cliente
// (com cor, nome e rosto) sobem no mesmo chat. Quem pede uma pessoa divide o
// chat: embaixo, o dono fala direto com o cliente.
export function AtendenteDaSuite({
  textos: t,
  negocio,
  layout,
  atendente: a,
  aoIrPara,
}: Props) {
  const flutuante = layout.modo === 'flutuante'
  const cliente = (id: string) => porId(negocio.clientes, id)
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

  const foco = a.foco ? cliente(a.foco) : undefined
  const sugestoes = foco ? t.sugestoesDoCliente : t.sugestoes
  const nomeNaSugestao = (texto: string) =>
    texto.replace('{nome}', foco ? primeiroNome(foco.nome) : '')
  const humano = a.humano ? cliente(a.humano) : undefined
  const fio = a.humano ? (a.fios[a.humano] ?? []) : []

  const conversa = (
    <ol className={s.fluxo} aria-live="polite">
      {a.pensando ? (
        <li className={s.fala({ quem: 'atendente' })}>
          <Digitando />
        </li>
      ) : null}
      {a.clienteDigitando && a.clienteDigitando !== a.humano ? (
        <li className={s.falaCliente} style={corDoCliente(a.clienteDigitando)}>
          <Avatar cliente={cliente(a.clienteDigitando)} />
          <span className={s.balaoCliente}>
            <span className={s.nomeDoCliente}>
              {cliente(a.clienteDigitando)?.nome}
            </span>
            <Digitando />
          </span>
        </li>
      ) : null}
      {[...a.itens].reverse().map((item) => {
        if (item.tipo === 'aviso')
          return (
            <li key={item.id} className={s.avisoItem}>
              <button
                type="button"
                className={s.avisoCartao({ tom: item.tom })}
                disabled={!item.modulo}
                onClick={() => item.modulo && aoIrPara(item.modulo)}
              >
                <span>{item.texto}</span>
                <span className={s.avisoHora}>{item.hora}</span>
              </button>
            </li>
          )
        if (item.tipo === 'dono')
          return (
            <li key={item.id} className={s.fala({ quem: 'dono' })}>
              {item.texto}
            </li>
          )
        if (item.tipo === 'atendente')
          return (
            <li key={item.id} className={s.fala({ quem: 'atendente' })}>
              {item.texto}
            </li>
          )
        const c = cliente(item.clienteId)
        if (item.tipo === 'enviada')
          return (
            <li
              key={item.id}
              className={s.enviada}
              style={corDoCliente(item.clienteId)}
            >
              <span className={s.enviadaPara}>
                {t.para} {c?.nome ?? ''}
              </span>
              <span className={s.enviadaTexto}>{item.texto}</span>
            </li>
          )
        return (
          <li
            key={item.id}
            className={s.falaCliente}
            style={corDoCliente(item.clienteId)}
          >
            <Avatar cliente={c} />
            <span className={s.balaoCliente}>
              <span className={s.nomeDoCliente}>
                {c?.nome ?? ''}
                <span className={s.avisoHora}>{item.hora}</span>
              </span>
              {item.texto}
              {item.querPessoa ? (
                <button
                  type="button"
                  className={s.atenderBotao}
                  onClick={() => a.atender(item.clienteId)}
                  disabled={a.humano === item.clienteId}
                >
                  <UserRound className="size-3.5" aria-hidden="true" />
                  {a.humano === item.clienteId
                    ? t.direto.atendendo
                    : t.direto.atender}
                </button>
              ) : null}
            </span>
          </li>
        )
      })}
      <li className={s.apresentacao}>{t.apresentacao}</li>
    </ol>
  )

  const direto = humano ? (
    <section
      className={s.direto}
      style={corDoCliente(humano.id)}
      aria-label={`${t.direto.titulo} ${humano.nome}`}
    >
      <header className={s.diretoTopo}>
        <Avatar cliente={humano} />
        <span className="min-w-0 flex-1">
          <span className={s.diretoTitulo}>{t.direto.titulo}</span>
          <span className={s.nomeDoCliente}>{humano.nome}</span>
        </span>
        <button
          type="button"
          className={s.botaoVidro}
          onClick={a.devolver}
          title={t.direto.devolverDica}
        >
          <Undo2 className="size-3.5" aria-hidden="true" />
          {t.direto.devolver}
        </button>
      </header>
      <ol className={s.fluxo} aria-live="polite">
        {a.clienteDigitando === humano.id ? (
          <li className={s.falaCliente}>
            <Avatar cliente={humano} />
            <span className={s.balaoCliente}>
              <Digitando />
            </span>
          </li>
        ) : null}
        {[...fio].reverse().map((f) =>
          f.quem === 'cliente' ? (
            <li key={f.id} className={s.falaCliente}>
              <Avatar cliente={humano} />
              <span className={s.balaoCliente}>{f.texto}</span>
            </li>
          ) : (
            <li
              key={f.id}
              className={s.fala({
                quem: f.quem === 'dono' ? 'dono' : 'atendente',
              })}
            >
              {f.quem === 'atendente' ? (
                <span className={s.quemFalou}>{t.titulo}</span>
              ) : null}
              {f.texto}
            </li>
          ),
        )}
      </ol>
      <form className={s.escrever} onSubmit={a.falarDireto}>
        <input
          className={s.campo}
          name="direto"
          placeholder={`${t.direto.campo} ${primeiroNome(humano.nome)}…`}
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
    </section>
  ) : null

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
          <span className={s.atendenteNegocio}>{negocio.nome}</span>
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
          aria-selected={a.aba === 'conversa'}
          className={s.atendenteAba({ ativa: a.aba === 'conversa' })}
          onClick={() => a.escolherAba('conversa')}
        >
          <Bot className="size-3.5" aria-hidden="true" />
          {t.abas.conversa}
          {a.naoLidos ? (
            <span className={s.contadorPequeno}>{a.naoLidos}</span>
          ) : null}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={a.aba === 'celular'}
          className={s.atendenteAba({ ativa: a.aba === 'celular' })}
          onClick={() => a.escolherAba('celular')}
        >
          <Smartphone className="size-3.5" aria-hidden="true" />
          {t.abas.celular}
        </button>
      </div>

      {a.aba === 'conversa' ? (
        <div className={s.divisao({ dividido: Boolean(direto) })}>
          <div className={s.metade}>
            {conversa}
            <div className={s.perguntas}>
              {foco ? (
                <span className={s.focoChip} style={corDoCliente(foco.id)}>
                  <Avatar cliente={foco} pequeno />
                  {primeiroNome(foco.nome)}
                  <button
                    type="button"
                    className={s.focoTirar}
                    onClick={a.tirarFoco}
                    aria-label={t.tirarFoco}
                    title={t.tirarFoco}
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </span>
              ) : null}
              {sugestoes.map((sugestao) => (
                <button
                  key={sugestao}
                  type="button"
                  className={s.chip}
                  onClick={() => a.pedir(nomeNaSugestao(sugestao))}
                >
                  {nomeNaSugestao(sugestao)}
                </button>
              ))}
            </div>
            <form className={s.escrever} onSubmit={a.aoPedir}>
              <input
                className={s.campo}
                name="pedido"
                placeholder={
                  foco ? `${t.campoFoco} ${primeiroNome(foco.nome)}…` : t.campo
                }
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
          </div>
          {direto}
        </div>
      ) : (
        <>
          <p className={s.clienteDica}>{t.clienteDica}</p>
          <ol className={s.fluxo} aria-live="polite">
            {a.digitando ? (
              <li className={s.fala({ quem: 'atendente' })}>
                <Digitando />
              </li>
            ) : null}
            {[...a.celular].reverse().map((fala) => (
              <li
                key={fala.id}
                className={s.fala({
                  quem: fala.quem === 'cliente' ? 'dono' : 'atendente',
                })}
              >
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
          <form className={s.escrever} onSubmit={a.aoEnviarComoCliente}>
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
