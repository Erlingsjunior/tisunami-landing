import { Check, Sparkles } from 'lucide-react'
import { Fragment, useEffect, useRef } from 'react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { PainelDeConfianca } from '@/components/PainelDeConfianca/PainelDeConfianca'
import { RostoAnimado } from '@/components/RostoAnimado/RostoAnimado'
import {
  type Mensagem,
  useCriadorDeAssistente,
} from '@/hooks/useCriadorDeAssistente'
import {
  type EstadoDoCampo,
  useFichaDoCriador,
} from '@/hooks/useFichaDoCriador'
import { criadorDeAssistenteStyles as s } from './CriadorDeAssistente.styles'
import type { CriadorDeAssistenteProps } from './CriadorDeAssistente.types'

// Só JSX. Estado e chamadas ao motor ficam em useCriadorDeAssistente; o
// retorno de cada campo e a prévia com o nome, em useFichaDoCriador.
export function CriadorDeAssistente({
  doTime = false,
  ...t
}: CriadorDeAssistenteProps & { doTime?: boolean }) {
  const c = useCriadorDeAssistente(doTime)
  const ficha = useFichaDoCriador()
  const nomeDaPrevia = ficha.empresa || t.previa.semNome
  const etapa = c.sessao?.stage
  const mostrarTestDrive = etapa === 'test-drive' || etapa === 'ativo'

  const cabecalho = (
    <header className={s.cabecalho}>
      <div className={s.apresentacao}>
        <RostoAnimado
          personagem="dave"
          nome="Dave"
          humor={c.ocupado ? 'escrevendo' : c.sessao ? 'explicando' : 'oi'}
        />
        <p className={s.selo}>{t.selo}</p>
      </div>
      <h2 className={s.titulo}>{t.titulo}</h2>
      <p className={s.descricao}>{t.descricao}</p>
    </header>
  )

  return (
    <section id={t.id} className={s.raiz} aria-label={t.selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        {/* Com a ficha, o título vai para a coluna dela (o painel alinha ao lado). */}
        {c.fase === 'formulario' ? null : cabecalho}

        {c.fase === 'fora-do-ar' ? (
          <div className={s.cartao}>
            <p className={s.cartaoTitulo}>{t.foraDoAr.titulo}</p>
            <p className={s.cartaoTexto}>{t.foraDoAr.descricao}</p>
            <a className={s.acaoSecundaria} href={t.foraDoAr.acao.href}>
              {t.foraDoAr.acao.rotulo}
            </a>
          </div>
        ) : null}

        {c.fase === 'formulario' ? (
          <div className={s.fichaComPainel}>
            <div className={s.colunaFicha}>
              {cabecalho}
              <form className={s.formulario} onSubmit={c.iniciar} noValidate>
                <div className={s.dupla}>
                  <label className={s.campo}>
                    <span className={s.rotulo}>{t.campos.empresa.rotulo}</span>
                    <span className={s.linhaDagua}>
                      <input
                        className={s.entrada}
                        name="empresa"
                        placeholder={t.campos.empresa.dica}
                        autoComplete="organization"
                        required
                        onChange={ficha.aoMudar('empresa')}
                        onBlur={ficha.aoSair('empresa')}
                      />
                    </span>
                    <Retorno
                      estado={ficha.estado('empresa')}
                      ok={t.campos.empresa.ok}
                      confira={t.campos.empresa.confira}
                    />
                  </label>
                  <label className={s.campo}>
                    <span className={s.rotulo}>{t.campos.whatsapp.rotulo}</span>
                    <span className={s.linhaDagua}>
                      <input
                        className={s.entrada}
                        name="whatsapp"
                        placeholder={t.campos.whatsapp.dica}
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        onChange={ficha.aoMudar('whatsapp')}
                        onBlur={ficha.aoSair('whatsapp')}
                      />
                    </span>
                    <Retorno
                      estado={ficha.estado('whatsapp')}
                      ok={t.campos.whatsapp.ok}
                      confira={t.campos.whatsapp.confira}
                    />
                  </label>
                </div>
                <label className={s.campo}>
                  <span className={s.rotulo}>
                    {t.campos.dificuldades.rotulo}
                  </span>
                  <span className={s.linhaDagua}>
                    <textarea
                      className={`${s.entrada} ${s.areaTexto}`}
                      name="dificuldades"
                      placeholder={t.campos.dificuldades.dica}
                      onChange={ficha.aoMudar('dificuldades')}
                    />
                  </span>
                  <Retorno
                    estado={ficha.estado('dificuldades')}
                    ok={t.campos.dificuldades.ok}
                  />
                </label>
                {c.erro ? <p className={s.erro}>{c.erro}</p> : null}
                <div className={s.enviarFicha}>
                  <BotaoDeAgua
                    rotulo={c.ocupado ? t.conversa.pensando : t.acaoIniciar}
                    tipo="submit"
                    desativado={c.ocupado}
                  />
                </div>
              </form>
            </div>
            <PainelDeConfianca {...t.confianca}>
              <div className={s.previa} aria-live="polite">
                <div className={s.previaTopo}>
                  <span className={s.previaAvatar} aria-hidden="true">
                    <Sparkles className={s.previaIcone} />
                  </span>
                  <p className={s.previaNome}>
                    {t.previa.rotulo} ·{' '}
                    <span key={nomeDaPrevia} className={s.previaTroca}>
                      {nomeDaPrevia}
                    </span>
                  </p>
                </div>
                <p className={s.previaBalao}>
                  {t.previa.saudacao.replace('{empresa}', nomeDaPrevia)}
                </p>
              </div>
            </PainelDeConfianca>
          </div>
        ) : null}

        {c.fase === 'conversa' && c.sessao ? (
          <div className={s.area}>
            <div className={s.janela}>
              <div className={s.janelaTopo}>
                <p className={s.janelaTitulo}>{t.conversa.titulo}</p>
                <p className={s.janelaDica}>
                  {t.conversa.progresso} {c.sessao.progress.pct}%
                </p>
              </div>
              <div className={s.progresso} aria-hidden="true">
                <div
                  className={s.progressoBarra}
                  style={{ width: `${c.sessao.progress.pct}%` }}
                />
              </div>
              <ListaDeMensagens
                mensagens={c.conversa}
                pensando={c.ocupado ? t.conversa.pensando : null}
                aoTocar={c.responderAoDave}
                ocupado={c.ocupado}
              />
              <Atalhos
                itens={c.sugestoesDave}
                aoTocar={c.responderAoDave}
                ocupado={c.ocupado}
              />
              {etapa === 'coletando' ||
              etapa === 'resumo' ||
              etapa === 'test-drive' ? (
                <form className={s.entradaConversa} onSubmit={c.aoEnviarAoDave}>
                  <input
                    className={s.entradaTexto}
                    name="mensagem"
                    placeholder={t.conversa.dica}
                    autoComplete="off"
                  />
                  <button
                    className={s.enviar}
                    type="submit"
                    disabled={c.ocupado}
                  >
                    {t.conversa.enviar}
                  </button>
                </form>
              ) : null}
            </div>

            <div className="flex flex-col gap-6">
              {etapa === 'coletando' && c.sessao.catalogs.length > 0 ? (
                <div className={s.cartao}>
                  <p className={s.cartaoTitulo}>{t.planilha.titulo}</p>
                  <p className={s.cartaoTexto}>{t.planilha.descricao}</p>
                  <div className={s.linhaAcoes}>
                    {c.sessao.catalogs.length > 1 ? (
                      <select
                        className={s.seletor}
                        onChange={c.aoEscolherCatalogo}
                        aria-label={t.planilha.titulo}
                      >
                        {c.sessao.catalogs.map((cat) => (
                          <option key={cat.key} value={cat.key}>
                            {cat.titulo}
                          </option>
                        ))}
                      </select>
                    ) : null}
                    {c.sessao.catalogs.map((cat) => (
                      <a
                        key={cat.key}
                        className={s.acaoSecundaria}
                        href={c.modelo(cat.key)}
                        download
                      >
                        {t.planilha.baixar}: {cat.titulo}
                      </a>
                    ))}
                    <label className={s.acaoSecundaria}>
                      {t.planilha.enviar}
                      <input
                        className={s.arquivo}
                        type="file"
                        accept=".csv,text/csv"
                        onChange={c.aoEnviarPlanilha}
                      />
                    </label>
                  </div>
                </div>
              ) : null}

              {mostrarTestDrive ? (
                <div className={s.janela}>
                  <div className={s.janelaTopo}>
                    <p className={s.janelaTitulo}>{t.testDrive.titulo}</p>
                    {etapa === 'test-drive' ? (
                      <button
                        className={s.enviar}
                        type="button"
                        onClick={c.aprovar}
                        disabled={c.ocupado}
                      >
                        {t.testDrive.aprovar}
                      </button>
                    ) : null}
                  </div>
                  <p className="px-6 pt-4 text-sm text-neblina">
                    {t.testDrive.descricao}
                  </p>
                  <ListaDeMensagens
                    mensagens={c.testDrive}
                    pensando={null}
                    aoTocar={c.testar}
                    ocupado={c.ocupado}
                  />
                  <Atalhos
                    itens={c.sugestoesTeste}
                    aoTocar={c.testar}
                    ocupado={c.ocupado}
                  />
                  <form className={s.entradaConversa} onSubmit={c.aoTestar}>
                    <input
                      className={s.entradaTexto}
                      name="teste"
                      placeholder={t.testDrive.dica}
                      autoComplete="off"
                    />
                    <button
                      className={s.enviar}
                      type="submit"
                      disabled={c.ocupado}
                    >
                      {t.conversa.enviar}
                    </button>
                  </form>
                </div>
              ) : null}

              {etapa === 'ativo' && c.sessao.payment ? (
                <div className={s.cartao}>
                  <p className={s.cartaoTitulo}>{t.ativo.titulo}</p>
                  <p className={s.aviso}>{t.ativo.avisoTeste}</p>
                  {c.pagamento ? (
                    <p className={s.cartaoTexto}>{c.pagamento}</p>
                  ) : (
                    <button
                      className={s.acao}
                      type="button"
                      onClick={c.pagar}
                      disabled={c.ocupado}
                    >
                      {t.ativo.pagar} · R${' '}
                      {c.sessao.payment.firstPayment
                        .toFixed(2)
                        .replace('.', ',')}
                    </button>
                  )}
                </div>
              ) : null}

              {c.erro ? <p className={s.erro}>{c.erro}</p> : null}
              <button
                className={s.acaoSecundaria}
                type="button"
                onClick={c.recomecar}
              >
                {t.recomecar}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function ListaDeMensagens({
  mensagens,
  pensando,
  aoTocar,
  ocupado,
}: {
  mensagens: Mensagem[]
  pensando: string | null
  aoTocar: (texto: string) => void
  ocupado: boolean
}) {
  const fimRef = useRef<HTMLDivElement>(null)
  // biome-ignore lint/correctness/useExhaustiveDependencies: rolar para o fim a cada mensagem nova
  useEffect(() => {
    fimRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [mensagens.length, pensando])

  return (
    <div className={s.mensagens} aria-live="polite">
      {mensagens.map((m, i) => (
        <p
          key={m.id}
          className={`${s.mensagem({ autor: m.autor })}${m.reacao ? ` ${s.comReacao}` : ''}`}
        >
          {m.autor === 'voce' ? (
            <TextoComNegrito texto={m.texto} />
          ) : (
            <TextoComOpcoes
              texto={m.texto}
              aoTocar={aoTocar}
              // só a última fala vale: opções antigas viram texto comum
              ativo={i === mensagens.length - 1 && !ocupado}
            />
          )}
          {m.reacao ? (
            <span className={s.reacao} role="img" aria-label="reação">
              {m.reacao}
            </span>
          ) : null}
        </p>
      ))}
      {pensando ? <p className={s.pensando}>{pensando}</p> : null}
      <div ref={fimRef} />
    </div>
  )
}

/** Embaixo de cada campo: um elogio com ✓ quando está certo, ou uma dica gentil. */
function Retorno({
  estado,
  ok,
  confira,
}: {
  estado: EstadoDoCampo
  ok: string
  confira?: string
}) {
  return (
    <span className={s.retornoLugar} aria-live="polite">
      {estado === 'ok' ? (
        <span key="ok" className={s.retorno({ estado: 'ok' })}>
          <Check
            className={s.retornoIcone}
            strokeWidth={3}
            aria-hidden="true"
          />
          {ok}
        </span>
      ) : null}
      {estado === 'confira' && confira ? (
        <span key="confira" className={s.retorno({ estado: 'confira' })}>
          {confira}
        </span>
      ) : null}
    </span>
  )
}

/** Respostas prontas embaixo da conversa: tocar envia. */
function Atalhos({
  itens,
  aoTocar,
  ocupado,
}: {
  itens: string[]
  aoTocar: (texto: string) => void
  ocupado: boolean
}) {
  if (!itens.length || ocupado) return null
  return (
    <div className={s.atalhos}>
      {itens.map((texto) => (
        <button
          key={texto}
          className={s.atalho}
          type="button"
          onClick={() => aoTocar(texto)}
        >
          {texto}
        </button>
      ))}
    </div>
  )
}

/**
 * Opções dentro da frase: o motor marca [[assim]] o trecho que a pessoa pode
 * tocar (ex.: "prefere [[sexta às 14h]] ou [[sábado de manhã]]?").
 */
function TextoComOpcoes({
  texto,
  aoTocar,
  ativo,
}: {
  texto: string
  aoTocar: (texto: string) => void
  ativo: boolean
}) {
  const partes = texto.split(/(\[\[[^[\]\n]{1,80}\]\])/g)
  return (
    <>
      {partes.map((parte, i) => {
        const opcao = /^\[\[(.+)\]\]$/.exec(parte)?.[1]?.trim()
        if (!opcao)
          // biome-ignore lint/suspicious/noArrayIndexKey: partes de um texto fixo
          return <TextoComNegrito key={i} texto={parte} />
        return ativo ? (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: partes de um texto fixo
            key={i}
            className={s.opcao}
            type="button"
            onClick={() => aoTocar(opcao)}
          >
            {opcao}
          </button>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: partes de um texto fixo
          <Fragment key={i}>{opcao}</Fragment>
        )
      })}
    </>
  )
}

/** O Dave escreve *assim* para negrito (padrão do WhatsApp). */
function TextoComNegrito({ texto }: { texto: string }) {
  const partes = texto.split(/(\*[^*\n]+\*)/g)
  return (
    <>
      {partes.map((parte, i) =>
        parte.startsWith('*') && parte.endsWith('*') && parte.length > 2 ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: partes de um texto fixo
          <strong key={i}>{parte.slice(1, -1)}</strong>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: partes de um texto fixo
          <Fragment key={i}>{parte}</Fragment>
        ),
      )}
    </>
  )
}
