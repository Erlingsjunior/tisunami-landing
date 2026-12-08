import {
  Check,
  LayoutGrid,
  List,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react'
import type { FormEvent } from 'react'
import {
  emReais,
  HORARIOS,
  type useSuiteDeDemonstracao,
} from '@/hooks/useSuiteDeDemonstracao'
import { suiteStyles as s } from './SuiteDeDemonstracao.styles'

type Suite = ReturnType<typeof useSuiteDeDemonstracao>
type Props = { suite: Suite; textos: Record<string, string> }

// Lê um formulário pequeno e o limpa depois de usar.
const campos = (evento: FormEvent<HTMLFormElement>) => {
  evento.preventDefault()
  const formulario = evento.currentTarget
  const dados = Object.fromEntries(new FormData(formulario)) as Record<
    string,
    string
  >
  formulario.reset()
  return dados
}

// Só JSX: o módulo aberto da suíte de demonstração.
export function ModuloDaSuiteAberto({ suite, textos: t }: Props) {
  const { negocio, calculado: c, acoes, nomeDe } = suite

  if (suite.modulo === 'inicio') {
    const proximos = c.ativos
      .filter((a) => a.situacao === 'marcado')
      .sort((a, b) => a.inicio.localeCompare(b.inicio))
      .slice(0, 5)
    return (
      <>
        <div className={s.grade}>
          <div className={s.cartao}>
            <p className={s.rotulo}>{t.hojeNaAgenda}</p>
            <p className={s.numero}>{c.ativos.length}</p>
          </div>
          <div className={s.cartao}>
            <p className={s.rotulo}>{t.marcadosPeloBot}</p>
            <p className={s.numero}>{c.pelosBot}</p>
          </div>
          <div className={s.cartao}>
            <p className={s.rotulo}>{t.caixaDoDia}</p>
            <p className={s.numero}>{emReais(c.totalDoCaixa)}</p>
          </div>
          <div className={s.cartao}>
            <p className={s.rotulo}>{t.estoqueBaixo}</p>
            <p className={s.numero}>{c.estoqueBaixo.length}</p>
          </div>
        </div>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>{t.proximos}</h3>
          {proximos.length ? (
            <ul className={s.lista}>
              {proximos.map((a) => (
                <li key={a.id} className={s.linha}>
                  <span>
                    <strong>{a.inicio}</strong> ·{' '}
                    {nomeDe.servico(a.servicoId)?.nome} ·{' '}
                    {nomeDe.cliente(a.clienteId)}
                    <span className={s.linhaFraca}>
                      {' '}
                      · {nomeDe.profissional(a.profissionalId)}
                    </span>
                  </span>
                  <span
                    className={s.selo({
                      tom: a.origem === 'bot' ? 'bot' : 'balcao',
                    })}
                  >
                    {a.origem === 'bot' ? t.peloBot : t.noBalcao}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.vazio}>{t.agendaVazia}</p>
          )}
        </div>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>{t.oBotSabe}</h3>
          <p className={s.vazio}>{t.oBotSabeTexto}</p>
        </div>
      </>
    )
  }

  if (suite.modulo === 'agenda') {
    const profissionais = negocio.profissionais
    const colunas = `4rem repeat(${profissionais.length}, minmax(9rem, 1fr))`
    const r = suite.rascunho
    return (
      <>
        {r ? (
          <form
            className={s.marcar}
            onSubmit={(e) => {
              const d = campos(e)
              acoes.marcar({
                cliente: d.cliente ?? '',
                servicoId: d.servico ?? '',
                profissionalId: r.profissionalId,
                inicio: r.inicio,
              })
              suite.escolherVaga(null)
            }}
          >
            <p className={s.secaoTitulo}>
              {t.marcarAs} {r.inicio} · {nomeDe.profissional(r.profissionalId)}
            </p>
            <div className={s.formLinha}>
              <label className={s.formCampo}>
                <span className={s.rotulo}>{t.cliente}</span>
                <input
                  className={s.campo}
                  name="cliente"
                  list="suite-clientes"
                  required
                  autoComplete="off"
                />
                <datalist id="suite-clientes">
                  {negocio.clientes.map((cl) => (
                    <option key={cl.id} value={cl.nome} />
                  ))}
                </datalist>
              </label>
              <label className={s.formCampo}>
                <span className={s.rotulo}>{t.servico}</span>
                <select className={s.campo} name="servico">
                  {negocio.servicos.map((sv) => (
                    <option key={sv.id} value={sv.id}>
                      {sv.nome} · {emReais(sv.preco)}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className={s.botaoCheio}>
                <Check className="size-4" aria-hidden="true" />
                {t.marcar}
              </button>
              <button
                type="button"
                className={s.botaoVidro}
                onClick={() => suite.escolherVaga(null)}
              >
                {t.desistir}
              </button>
            </div>
          </form>
        ) : (
          <p className={`${s.vazio} mb-3`}>{t.agendaDica}</p>
        )}
        <div className={s.agenda}>
          <div
            className={s.agendaGrade}
            style={{ gridTemplateColumns: colunas }}
          >
            <span className={s.agendaCabeca} />
            {profissionais.map((p) => (
              <span key={p.id} className={s.agendaCabeca}>
                {p.nome}
              </span>
            ))}
            {HORARIOS.map((hora) => (
              <div key={hora} className="contents">
                <span className={s.agendaHora}>{hora}</span>
                {profissionais.map((p) => {
                  const marcado = negocio.atendimentos.find(
                    (a) =>
                      a.inicio === hora &&
                      a.profissionalId === p.id &&
                      a.situacao !== 'cancelado',
                  )
                  if (marcado) {
                    return (
                      <div key={p.id} className="bg-abismo/80 p-1">
                        <div
                          className={s.agendaCartao({
                            situacao: marcado.situacao,
                          })}
                        >
                          <p className="font-semibold">
                            {nomeDe.cliente(marcado.clienteId)}
                          </p>
                          <p className="opacity-80">
                            {nomeDe.servico(marcado.servicoId)?.nome}
                          </p>
                          {marcado.situacao === 'marcado' ? (
                            <span className="mt-1 flex gap-1">
                              <button
                                type="button"
                                className={s.botaoVidro}
                                title={t.atendido}
                                onClick={() =>
                                  acoes.situacao(marcado.id, 'atendido')
                                }
                              >
                                <Check className="size-3" aria-hidden="true" />
                                {t.atendido}
                              </button>
                              <button
                                type="button"
                                className={s.botaoVidro}
                                title={t.cancelar}
                                aria-label={t.cancelar}
                                onClick={() =>
                                  acoes.situacao(marcado.id, 'cancelado')
                                }
                              >
                                <X className="size-3" aria-hidden="true" />
                              </button>
                            </span>
                          ) : null}
                        </div>
                      </div>
                    )
                  }
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={s.agendaVaga}
                      aria-label={`${t.marcarAs} ${hora} · ${p.nome}`}
                      onClick={() =>
                        suite.escolherVaga({
                          inicio: hora,
                          profissionalId: p.id,
                        })
                      }
                    >
                      <span className={s.agendaMais}>+ {t.marcar}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  if (suite.modulo === 'tarefas') {
    const aFazer = c.tarefasDoDia.filter((tarefa) => !tarefa.feita)
    const feitas = c.tarefasDoDia.filter((tarefa) => tarefa.feita)
    const origem = {
      agenda: t.origemAgenda,
      estoque: t.origemEstoque,
      sua: t.origemSua,
    }
    const tarefaNaTela = (tarefa: (typeof c.tarefasDoDia)[number]) => (
      <li
        key={tarefa.id}
        className={s.tarefa({ jeito: suite.jeito, feita: tarefa.feita })}
      >
        <button
          type="button"
          className={s.tique({ feita: tarefa.feita })}
          aria-pressed={tarefa.feita}
          aria-label={`${tarefa.feita ? t.reabrir : t.concluir}: ${tarefa.texto}`}
          title={tarefa.feita ? t.reabrir : t.concluir}
          onClick={() => acoes.tique(tarefa)}
        >
          <Check className="size-3.5" aria-hidden="true" />
        </button>
        <span className={s.tarefaTexto({ feita: tarefa.feita })}>
          {tarefa.texto}
        </span>
        <span
          className={s.selo({
            tom:
              tarefa.origem === 'estoque'
                ? 'alerta'
                : tarefa.origem === 'agenda'
                  ? 'bot'
                  : 'balcao',
          })}
        >
          {origem[tarefa.origem]}
        </span>
      </li>
    )
    return (
      <>
        <div className={s.tarefasTopo}>
          <form
            className={`${s.formLinha} flex-1`}
            onSubmit={(e) => acoes.novaTarefa(campos(e).texto ?? '')}
          >
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.novaTarefa}</span>
              <input
                className={s.campo}
                name="texto"
                placeholder={t.novaTarefaDica}
                autoComplete="off"
              />
            </label>
            <button type="submit" className={s.botaoCheio}>
              <Plus className="size-4" aria-hidden="true" />
              {t.adicionar}
            </button>
          </form>
          <fieldset className={s.jeitos}>
            <legend className="sr-only">{t.jeitoDeVer}</legend>
            {(['lista', 'cards'] as const).map((jeito) => (
              <button
                key={jeito}
                type="button"
                className={s.jeito({ ativo: suite.jeito === jeito })}
                aria-pressed={suite.jeito === jeito}
                onClick={() => suite.escolherJeito(jeito)}
              >
                {jeito === 'lista' ? (
                  <List className="size-3.5" aria-hidden="true" />
                ) : (
                  <LayoutGrid className="size-3.5" aria-hidden="true" />
                )}
                {jeito === 'lista' ? t.verLista : t.verCards}
              </button>
            ))}
          </fieldset>
        </div>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>
            {t.aFazer} · {aFazer.length}
          </h3>
          <ul className={s.tarefas({ jeito: suite.jeito })}>
            {aFazer.map(tarefaNaTela)}
            {!aFazer.length ? <li className={s.vazio}>{t.tudoEmDia}</li> : null}
          </ul>
        </div>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>
            {t.finalizadas} · {feitas.length}
          </h3>
          <ul className={s.tarefas({ jeito: suite.jeito })}>
            {feitas.map(tarefaNaTela)}
            {!feitas.length ? (
              <li className={s.vazio}>{t.nadaFinalizado}</li>
            ) : null}
          </ul>
        </div>
      </>
    )
  }

  if (suite.modulo === 'catalogo') {
    return (
      <>
        <h3 className={s.secaoTitulo}>{t.servicos}</h3>
        <ul className={s.servicos}>
          {negocio.servicos.map((sv) => (
            <li key={sv.id} className={s.servico}>
              <div className={s.servicoTopo}>
                <p className={s.servicoNome}>
                  {sv.nome}
                  <span className={s.linhaFraca}>
                    {' '}
                    · {sv.duracao} {t.minutos}
                  </span>
                </p>
                <label className={s.preco}>
                  <span className="sr-only">{t.preco}</span>
                  <span aria-hidden="true">R$</span>
                  <input
                    className={s.precoCampo}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={1}
                    defaultValue={sv.preco}
                    onBlur={(e) =>
                      acoes.precoDoServico(sv.id, Number(e.currentTarget.value))
                    }
                  />
                </label>
              </div>
              <label className={s.servicoCampo}>
                <span className={s.rotulo}>{t.descricao}</span>
                <textarea
                  className={`${s.campo} resize-none`}
                  rows={2}
                  maxLength={200}
                  placeholder={t.descricaoDica}
                  defaultValue={sv.descricao ?? ''}
                  onBlur={(e) =>
                    acoes.textoDoServico(
                      sv.id,
                      'descricao',
                      e.currentTarget.value,
                    )
                  }
                />
              </label>
              <label className={s.servicoCampo}>
                <span className={s.rotulo}>{t.observacao}</span>
                <input
                  className={s.campo}
                  maxLength={200}
                  placeholder={t.observacaoDica}
                  defaultValue={sv.observacao ?? ''}
                  onBlur={(e) =>
                    acoes.textoDoServico(
                      sv.id,
                      'observacao',
                      e.currentTarget.value,
                    )
                  }
                />
              </label>
            </li>
          ))}
        </ul>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>{t.produtos}</h3>
          <ul className={s.lista}>
            {negocio.produtos.map((p) => {
              const baixo = p.estoque <= p.minimo
              return (
                <li key={p.id} className={s.linha}>
                  <span className="flex items-center gap-2">
                    {p.nome}
                    {baixo ? (
                      <span className={s.selo({ tom: 'alerta' })}>
                        {t.repor}
                      </span>
                    ) : null}
                  </span>
                  <span className={s.acoes}>
                    <span className={s.linhaFraca}>{emReais(p.preco)}</span>
                    <button
                      type="button"
                      className={s.botaoVidro}
                      aria-label={t.menos}
                      onClick={() => acoes.estoque(p.id, -1)}
                    >
                      <Minus className="size-3" aria-hidden="true" />
                    </button>
                    <span className="w-16 text-center text-sm">
                      {p.estoque} {t.unidades}
                    </span>
                    <button
                      type="button"
                      className={s.botaoVidro}
                      aria-label={t.mais}
                      onClick={() => acoes.estoque(p.id, 1)}
                    >
                      <Plus className="size-3" aria-hidden="true" />
                    </button>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </>
    )
  }

  if (suite.modulo === 'caixa') {
    return (
      <>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.caixaDoDia}</p>
          <p className={`${s.total} mt-2`}>{emReais(c.totalDoCaixa)}</p>
        </div>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>{t.venderProduto}</h3>
          <div className={s.acoes}>
            {negocio.produtos.map((p) => (
              <button
                key={p.id}
                type="button"
                className={s.botaoVidro}
                disabled={p.estoque <= 0}
                onClick={() => acoes.vender(p.id)}
              >
                <ShoppingBag className="size-3" aria-hidden="true" />
                {p.nome} · {emReais(p.preco)}
              </button>
            ))}
          </div>
        </div>
        <div className={s.secao}>
          <h3 className={s.secaoTitulo}>{t.lancamentos}</h3>
          {c.lancamentos.length ? (
            <ul className={s.lista}>
              {c.lancamentos.map((l) => (
                <li key={l.id} className={s.linha}>
                  <span>
                    <span className={s.linhaFraca}>{l.hora} · </span>
                    {l.descricao}
                  </span>
                  <span className="flex items-center gap-2">
                    <span
                      className={s.selo({
                        tom: l.tipo === 'venda' ? 'balcao' : 'ok',
                      })}
                    >
                      {l.tipo === 'venda' ? t.venda : t.atendimento}
                    </span>
                    <strong>{emReais(l.valor)}</strong>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.vazio}>{t.caixaVazio}</p>
          )}
        </div>
      </>
    )
  }

  if (suite.modulo === 'clientes') {
    return (
      <>
        <form
          className={s.formLinha}
          onSubmit={(e) => {
            const d = campos(e)
            acoes.novoCliente(d.nome ?? '', d.telefone ?? '')
          }}
        >
          <label className={s.formCampo}>
            <span className={s.rotulo}>{t.nome}</span>
            <input
              className={s.campo}
              name="nome"
              autoComplete="off"
              required
            />
          </label>
          <label className={s.formCampo}>
            <span className={s.rotulo}>{t.telefone}</span>
            <input
              className={s.campo}
              name="telefone"
              inputMode="tel"
              autoComplete="off"
            />
          </label>
          <button type="submit" className={s.botaoCheio}>
            <Plus className="size-4" aria-hidden="true" />
            {t.cadastrar}
          </button>
        </form>
        <ul className={`${s.lista} ${s.secao}`}>
          {negocio.clientes.map((cl) => (
            <li key={cl.id} className={s.linha}>
              <span>
                {cl.nome}
                {cl.gosto ? (
                  <span className={s.linhaFraca}>
                    {' '}
                    · {t.lembra}: {cl.gosto}
                  </span>
                ) : null}
              </span>
              <span className={s.linhaFraca}>
                {cl.telefone || t.semTelefone}
              </span>
            </li>
          ))}
        </ul>
      </>
    )
  }

  return (
    <>
      <form
        className={s.formLinha}
        onSubmit={(e) => {
          const d = campos(e)
          acoes.novoProfissional(d.nome ?? '', d.funcao ?? '')
        }}
      >
        <label className={s.formCampo}>
          <span className={s.rotulo}>{t.nome}</span>
          <input className={s.campo} name="nome" autoComplete="off" required />
        </label>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{t.funcao}</span>
          <input className={s.campo} name="funcao" autoComplete="off" />
        </label>
        <button type="submit" className={s.botaoCheio}>
          <Plus className="size-4" aria-hidden="true" />
          {t.cadastrar}
        </button>
      </form>
      <ul className={`${s.lista} ${s.secao}`}>
        {negocio.profissionais.map((p) => (
          <li key={p.id} className={s.linha}>
            <span>{p.nome}</span>
            <span className={s.linhaFraca}>
              {p.funcao} ·{' '}
              {
                negocio.atendimentos.filter(
                  (a) =>
                    a.profissionalId === p.id && a.situacao !== 'cancelado',
                ).length
              }{' '}
              {t.atendimentosHoje}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
