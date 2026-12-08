import {
  Cake,
  Megaphone,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  UserX,
  X,
} from 'lucide-react'
import {
  deMesDia,
  type FiltroDeClientes,
  paraMesDia,
  useClientesDaSuite,
} from '@/hooks/useModulosDaSuite'
import {
  type Cliente,
  contem,
  diaCurto,
  diasParaAniversario,
  fichaDoCliente,
  hojeISO,
  linkDoWhatsapp,
  mudancas,
  nomeDoRecurso,
  porId,
  reais,
  somaDias,
  sumido,
} from '@/utils/suite'
import { Avatar } from '../Avatar'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

const FILTROS: FiltroDeClientes[] = [
  'todos',
  'aniversario',
  'sumidos',
  'faltas',
  'novos',
]

// Só JSX: os clientes com a ficha inteira (contato, aniversário, presente,
// gostos, o que mais compra, o que o atendente aprendeu, a história) e o
// balão de mensagem que chama o atendente para falar com a pessoa.
export function Clientes({ suite, t, atendente }: ModuloProps) {
  const x = useClientesDaSuite(suite)
  const n = suite.negocio
  const r = n.rotulos
  const hoje = hojeISO()

  const passa = (c: Cliente) => {
    if (
      x.busca &&
      !contem(
        `${c.nome} ${c.telefone} ${c.email} ${c.gostos.join(' ')}`,
        x.busca,
      )
    )
      return false
    if (x.filtro === 'aniversario') {
      const d = diasParaAniversario(c, hoje)
      return d !== null && d <= 30
    }
    if (x.filtro === 'sumidos') return sumido(n, c.id, hoje)
    if (x.filtro === 'faltas') return fichaDoCliente(n, c.id, hoje).faltas > 0
    if (x.filtro === 'novos') return c.desde >= somaDias(hoje, -30)
    return true
  }
  const lista = n.clientes
    .filter(passa)
    .sort((a, b) => a.nome.localeCompare(b.nome))
  const c = x.selecionado ? porId(n.clientes, x.selecionado) : undefined
  const ficha = c ? fichaDoCliente(n, c.id, hoje) : null
  const salvar = (campos: Partial<Cliente>) =>
    c && suite.mudar((m) => mudancas.cliente(m, c.id, campos))

  const campoTexto = (
    rotulo: string,
    chave:
      | 'telefone'
      | 'email'
      | 'preferencias'
      | 'presente'
      | 'notas'
      | 'foto',
    dica = '',
  ) =>
    c ? (
      <label className={s.servicoCampo}>
        <span className={s.rotulo}>{rotulo}</span>
        <input
          key={`${c.id}${chave}${c[chave]}`}
          className={s.campo}
          defaultValue={c[chave]}
          placeholder={dica}
          maxLength={chave === 'notas' || chave === 'preferencias' ? 300 : 160}
          onBlur={(e) =>
            e.target.value.trim() !== c[chave] &&
            salvar({ [chave]: e.target.value.trim() })
          }
        />
      </label>
    ) : null

  return (
    <>
      <div className={s.tarefasTopo}>
        <label className={`${s.preco} min-w-[14rem] flex-1 pr-2`}>
          <Search className="size-3.5" aria-hidden="true" />
          <input
            className="w-full bg-transparent py-1.5 text-sm text-espuma outline-none"
            value={x.busca}
            onChange={(e) => x.setBusca(e.target.value)}
            placeholder={t.buscarCliente}
            aria-label={t.buscarCliente}
          />
        </label>
        <div className={s.jeitos}>
          {FILTROS.map((f) => (
            <button
              key={f}
              type="button"
              className={s.jeito({ ativo: x.filtro === f })}
              onClick={() => x.setFiltro(f)}
            >
              {t[`filtro_${f}`]}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={s.botaoVidro}
          onClick={() => atendente.enviar('promocao', 'todos')}
        >
          <Megaphone className="size-3.5" aria-hidden="true" />
          {t.falarComTodos}
        </button>
        <button
          type="button"
          className={s.botaoCheio}
          onClick={x.alternarCriar}
        >
          <Plus className="size-4" aria-hidden="true" />
          {t.novo}
        </button>
      </div>

      {x.criando ? (
        <form className={`${s.marcar} mt-4`} onSubmit={x.criar}>
          <div className={s.formLinha}>
            <label className={`${s.formCampo} flex-[2]`}>
              <span className={s.rotulo}>{t.nome}</span>
              <input name="nome" required maxLength={60} className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.telefone}</span>
              <input name="telefone" inputMode="tel" className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.email}</span>
              <input name="email" type="email" className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.aniversario}</span>
              <input
                name="aniversario"
                className={s.campo}
                placeholder="25/12"
              />
            </label>
            <button type="submit" className={s.botaoCheio}>
              {t.salvar}
            </button>
          </div>
        </form>
      ) : null}

      <div className={`${s.secao} ${s.duasColunas}`}>
        <ul className={s.lista}>
          {lista.length ? (
            lista.map((cl) => {
              const d = diasParaAniversario(cl, hoje)
              return (
                <li key={cl.id}>
                  <button
                    type="button"
                    className={s.item({ ativo: cl.id === x.selecionado })}
                    onClick={() => x.selecionar(cl.id)}
                  >
                    <Avatar cliente={cl} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">
                        {cl.nome}
                      </span>
                      <span className={`${s.linhaFraca} block truncate`}>
                        {cl.telefone || cl.email || '—'}
                      </span>
                    </span>
                    {d === 0 ? (
                      <Cake
                        className="size-4 text-onda"
                        aria-label={t.aniversarioHoje}
                      />
                    ) : null}
                    {sumido(n, cl.id, hoje) ? (
                      <UserX
                        className="size-4 text-neblina"
                        aria-label={t.filtro_sumidos}
                      />
                    ) : null}
                  </button>
                </li>
              )
            })
          ) : (
            <li className={s.vazio}>
              {n.clientes.length ? t.ninguemNoFiltro : t.semClientes}
            </li>
          )}
        </ul>

        {c && ficha ? (
          <article className={s.ficha}>
            <div className={s.fichaTopo}>
              <Avatar cliente={c} />
              <span className="min-w-0 flex-1">
                <input
                  key={`${c.id}nome${c.nome}`}
                  className="w-full bg-transparent font-display text-lg font-black uppercase text-espuma outline-none"
                  defaultValue={c.nome}
                  aria-label={t.nome}
                  onBlur={(e) =>
                    e.target.value.trim() &&
                    salvar({ nome: e.target.value.trim() })
                  }
                />
                <span className={s.linhaFraca}>
                  {t.clienteDesde} {diaCurto(c.desde)} · {ficha.visitas}{' '}
                  {t.visitas} · {reais(ficha.gasto)}
                  {ficha.faltas ? ` · ${ficha.faltas} ${t.faltas}` : ''}
                </span>
              </span>
              <span className={s.acoes}>
                <button
                  type="button"
                  className={s.botaoCheio}
                  onClick={() => atendente.falarCom(c.id)}
                  title={t.mensagemDica}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {t.mensagem}
                </button>
                {linkDoWhatsapp(c.telefone, '') ? (
                  <a
                    className={s.botaoVidro}
                    href={linkDoWhatsapp(c.telefone, '')}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                ) : null}
                <button
                  type="button"
                  className={s.iconeBotao}
                  aria-label={t.fechar}
                  onClick={() => x.selecionar(null)}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </span>
            </div>

            <div className={s.acoes}>
              {(['promocao', 'lembrete', 'volta', 'parabens'] as const).map(
                (tipo) => (
                  <button
                    key={tipo}
                    type="button"
                    className={s.chip}
                    onClick={() => atendente.enviar(tipo, [c.id])}
                  >
                    {t[`mandar_${tipo}`]}
                  </button>
                ),
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {campoTexto(t.telefone, 'telefone')}
              {campoTexto(t.email, 'email')}
              <label className={s.servicoCampo}>
                <span className={s.rotulo}>{t.aniversario}</span>
                <input
                  key={`${c.id}niver${c.aniversario}`}
                  className={s.campo}
                  defaultValue={deMesDia(c.aniversario)}
                  placeholder="25/12"
                  onBlur={(e) =>
                    salvar({ aniversario: paraMesDia(e.target.value) })
                  }
                />
              </label>
              {campoTexto(t.presente, 'presente', t.presenteDica)}
              {campoTexto(t.preferencias, 'preferencias', t.preferenciasDica)}
              {campoTexto(t.foto, 'foto', 'https://')}
            </div>
            {campoTexto(t.notas, 'notas')}

            <div className={s.servicoCampo}>
              <span className={s.rotulo}>{t.gostos}</span>
              <div className={s.gostos}>
                {c.gostos.map((g) => (
                  <span key={g} className={s.gosto}>
                    {g}
                    <button
                      type="button"
                      className={s.focoTirar}
                      aria-label={`${t.tirar} ${g}`}
                      onClick={() =>
                        salvar({ gostos: c.gostos.filter((x) => x !== g) })
                      }
                    >
                      <X className="size-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
                <input
                  className={`${s.campoSolto} w-40 px-3 py-1 text-xs`}
                  placeholder={t.gostoDica}
                  onKeyDown={(e) => {
                    const novo = e.currentTarget.value.trim().slice(0, 40)
                    if (e.key !== 'Enter' || !novo) return
                    e.preventDefault()
                    if (!c.gostos.includes(novo))
                      salvar({ gostos: [...c.gostos, novo] })
                    e.currentTarget.value = ''
                  }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <section>
                <h4 className={s.secaoTitulo}>{t.maisCompra}</h4>
                {ficha.maisComprados.length || ficha.servicoPreferido ? (
                  <ul className={s.lista}>
                    {ficha.servicoPreferido ? (
                      <li className={s.linha}>
                        <span>{ficha.servicoPreferido.nome}</span>
                        <span className={s.selo({ tom: 'bot' })}>
                          {t.preferido}
                        </span>
                      </li>
                    ) : null}
                    {ficha.maisComprados.slice(0, 5).map((p) => (
                      <li key={p.produto?.id} className={s.linha}>
                        <span>{p.produto?.nome}</span>
                        <span className={s.linhaFraca}>{p.quantidade}×</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={s.vazio}>{t.nadaAinda}</p>
                )}
              </section>
              <section>
                <h4 className={s.secaoTitulo}>
                  <Sparkles
                    className="mr-1 inline size-3.5"
                    aria-hidden="true"
                  />
                  {t.aprendido}
                </h4>
                {c.aprendido.length ? (
                  <ul className={s.lista}>
                    {[...c.aprendido].reverse().map((a) => (
                      <li key={`${a.dia}${a.texto}`} className={s.linha}>
                        <span>{a.texto}</span>
                        <span className={s.linhaFraca}>{diaCurto(a.dia)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={s.vazio}>{t.aprendidoVazio}</p>
                )}
              </section>
            </div>

            <section>
              <h4 className={s.secaoTitulo}>
                {t.historia} · {ficha.atendimentos.length}
              </h4>
              {ficha.atendimentos.length ? (
                <ul className={s.lista}>
                  {ficha.atendimentos.slice(0, 12).map((a) => (
                    <li key={a.id} className={s.linha}>
                      <span>
                        {diaCurto(a.dia)}{' '}
                        {n.agenda.modo === 'horario' ? a.inicio : ''} ·{' '}
                        {porId(n.servicos, a.servicoId)?.nome}
                        <span className={s.linhaFraca}>
                          {' '}
                          · {nomeDoRecurso(n, a.recursoId)}
                        </span>
                      </span>
                      <span
                        className={s.selo({
                          tom:
                            a.situacao === 'faltou' ||
                            a.situacao === 'cancelado'
                              ? 'alerta'
                              : a.situacao === 'atendido'
                                ? 'ok'
                                : 'bot',
                        })}
                      >
                        {t[`situacao_${a.situacao}`]}
                        {a.pagamento ? ` · ${reais(a.pagamento.valor)}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={s.vazio}>
                  {t.semHistoria} {r.atendimentos}.
                </p>
              )}
            </section>
          </article>
        ) : (
          <p className={`${s.apresentacao} self-start`}>{t.escolhaUmCliente}</p>
        )}
      </div>
    </>
  )
}
