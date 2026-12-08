import { Megaphone, Minus, Plus, ShoppingBag } from 'lucide-react'
import {
  lerFormulario,
  nomeDaForma,
  numeroDe,
  useCatalogoDaSuite,
} from '@/hooks/useModulosDaSuite'
import {
  emPromocao,
  estoqueBaixo,
  FORMAS,
  type FormaDePagamento,
  hojeISO,
  mudancas,
  precoAtual,
  reais,
  somaDias,
} from '@/utils/suite'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

type ComPromocao = { preco: number; promocao: number; promocaoAte: string }

// Só JSX: o que o negócio vende e reserva. Cada item com preço, promoção com
// prazo, descrição (o atendente conta ao cliente) e observação (aviso da equipe).
export function Catalogo({ suite, t, atendente }: ModuloProps) {
  const c = useCatalogoDaSuite()
  const n = suite.negocio
  const r = n.rotulos
  const hoje = hojeISO()
  const comPromocao =
    n.servicos.filter((x) => emPromocao(x, hoje)).length +
    n.produtos.filter((x) => emPromocao(x, hoje)).length
  const abas = [
    { id: 'servicos' as const, nome: r.servicos, quantos: n.servicos.length },
    { id: 'produtos' as const, nome: r.produtos, quantos: n.produtos.length },
    { id: 'lugares' as const, nome: r.lugares, quantos: n.lugares.length },
  ]

  const precoComPromocao = (
    item: ComPromocao,
    salvar: (campos: Partial<ComPromocao>) => void,
  ) => (
    <div className="flex flex-wrap items-end gap-2">
      <label className={s.preco} title={t.preco}>
        R$
        <input
          key={`p${item.preco}`}
          className={s.precoCampo}
          inputMode="decimal"
          defaultValue={item.preco}
          aria-label={t.preco}
          onBlur={(e) =>
            salvar({ preco: Math.max(0, numeroDe(e.target.value)) })
          }
        />
      </label>
      <label
        className={`${s.preco} ${emPromocao(item, hoje) ? 'border-onda' : ''}`}
        title={t.promocao}
      >
        {t.promo}
        <input
          key={`q${item.promocao}`}
          className={s.precoCampo}
          inputMode="decimal"
          defaultValue={item.promocao || ''}
          placeholder="—"
          aria-label={t.promocao}
          onBlur={(e) => {
            const valor = Math.max(0, numeroDe(e.target.value))
            salvar({
              promocao: valor,
              promocaoAte: valor ? item.promocaoAte || somaDias(hoje, 7) : '',
            })
          }}
        />
      </label>
      {item.promocao ? (
        <label className={`${s.preco} pr-2`} title={t.promocaoAte}>
          {t.ate}
          <input
            type="date"
            className="bg-transparent py-1.5 text-xs text-espuma outline-none"
            value={item.promocaoAte}
            onChange={(e) => salvar({ promocaoAte: e.target.value })}
            aria-label={t.promocaoAte}
          />
        </label>
      ) : null}
      {emPromocao(item, hoje) ? (
        <span className={s.selo({ tom: 'ok' })}>
          {reais(precoAtual(item, hoje))}
        </span>
      ) : null}
    </div>
  )

  const ativo = (valor: boolean, mudar: (v: boolean) => void) => (
    <label className={s.radio}>
      <input
        type="checkbox"
        checked={valor}
        onChange={(e) => mudar(e.target.checked)}
        className="sr-only"
      />
      {valor ? t.ativo : t.pausado}
    </label>
  )

  const textoLivre = (
    rotulo: string,
    valor: string,
    salvar: (v: string) => void,
    dica: string,
  ) => (
    <label className={s.servicoCampo}>
      <span className={s.rotulo}>{rotulo}</span>
      <textarea
        key={valor}
        rows={2}
        maxLength={300}
        className={`${s.campoSolto} w-full resize-y px-3 py-2 text-xs`}
        defaultValue={valor}
        placeholder={dica}
        onBlur={(e) =>
          e.target.value !== valor && salvar(e.target.value.trim())
        }
      />
    </label>
  )

  return (
    <>
      <div className={s.tarefasTopo}>
        <div className={s.jeitos}>
          {abas.map((a) => (
            <button
              key={a.id}
              type="button"
              className={s.jeito({ ativo: c.aba === a.id })}
              onClick={() => c.escolherAba(a.id)}
            >
              {a.nome} · {a.quantos}
            </button>
          ))}
        </div>
        <span className="ml-auto" />
        {comPromocao ? (
          <button
            type="button"
            className={s.botaoVidro}
            onClick={() => atendente.enviar('promocao', 'todos')}
          >
            <Megaphone className="size-3.5" aria-hidden="true" />
            {t.avisarPromocoes} ({comPromocao})
          </button>
        ) : null}
        <button
          type="button"
          className={s.botaoCheio}
          onClick={c.alternarCriar}
        >
          <Plus className="size-4" aria-hidden="true" />
          {t.novo}
        </button>
      </div>

      {c.criando ? (
        <form
          className={`${s.marcar} mt-4`}
          onSubmit={(e) => {
            const f = lerFormulario(e)
            const base = {
              nome: f.texto('nome'),
              preco: f.numero('preco'),
              ativo: true,
            }
            if (c.aba === 'servicos')
              suite.mudar((m) =>
                mudancas.novoServico(m, {
                  ...base,
                  categoria: f.texto('categoria'),
                  duracao: Math.max(5, f.numero('duracao') || 30),
                  descricao: f.texto('descricao'),
                  observacao: '',
                  promocao: 0,
                  promocaoAte: '',
                  profissionais: [],
                }),
              )
            else if (c.aba === 'produtos')
              suite.mudar((m) =>
                mudancas.novoProduto(m, {
                  ...base,
                  custo: f.numero('custo'),
                  estoque: f.numero('estoque'),
                  minimo: f.numero('minimo'),
                  promocao: 0,
                  promocaoAte: '',
                }),
              )
            else
              suite.mudar((m) =>
                mudancas.novoLugar(m, {
                  ...base,
                  capacidade: Math.max(1, f.numero('capacidade') || 1),
                  descricao: f.texto('descricao'),
                  compartilhado: f.texto('compartilhado') === 'sim',
                }),
              )
            f.form.reset()
            c.alternarCriar()
          }}
        >
          <div className={s.formLinha}>
            <label className={`${s.formCampo} flex-[2]`}>
              <span className={s.rotulo}>{t.nome}</span>
              <input name="nome" required maxLength={80} className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.preco}</span>
              <input
                name="preco"
                inputMode="decimal"
                className={s.campo}
                placeholder="0,00"
              />
            </label>
            {c.aba === 'servicos' ? (
              <>
                <label className={s.formCampo}>
                  <span className={s.rotulo}>{t.duracao}</span>
                  <input
                    name="duracao"
                    inputMode="numeric"
                    className={s.campo}
                    placeholder="30"
                  />
                </label>
                <label className={s.formCampo}>
                  <span className={s.rotulo}>{t.categoria}</span>
                  <input name="categoria" maxLength={40} className={s.campo} />
                </label>
              </>
            ) : null}
            {c.aba === 'produtos' ? (
              <>
                <label className={s.formCampo}>
                  <span className={s.rotulo}>{t.custo}</span>
                  <input name="custo" inputMode="decimal" className={s.campo} />
                </label>
                <label className={s.formCampo}>
                  <span className={s.rotulo}>{t.estoque}</span>
                  <input
                    name="estoque"
                    inputMode="numeric"
                    className={s.campo}
                  />
                </label>
                <label className={s.formCampo}>
                  <span className={s.rotulo}>{t.minimo}</span>
                  <input
                    name="minimo"
                    inputMode="numeric"
                    className={s.campo}
                  />
                </label>
              </>
            ) : null}
            {c.aba === 'lugares' ? (
              <>
                <label className={s.formCampo}>
                  <span className={s.rotulo}>{t.capacidade}</span>
                  <input
                    name="capacidade"
                    inputMode="numeric"
                    className={s.campo}
                    placeholder="2"
                  />
                </label>
                <label className={`${s.radio} flex-none`}>
                  <input
                    type="checkbox"
                    name="compartilhado"
                    value="sim"
                    className="sr-only"
                  />
                  {t.compartilhado}
                </label>
              </>
            ) : null}
          </div>
          {c.aba !== 'produtos' ? (
            <label className={`${s.formCampo} mt-2`}>
              <span className={s.rotulo}>{t.descricao}</span>
              <input
                name="descricao"
                maxLength={300}
                className={s.campo}
                placeholder={t.descricaoDica}
              />
            </label>
          ) : null}
          <div className={`${s.acoes} mt-3`}>
            <button type="submit" className={s.botaoCheio}>
              {t.salvar}
            </button>
            <button
              type="button"
              className={s.botaoVidro}
              onClick={c.alternarCriar}
            >
              {t.desistir}
            </button>
          </div>
        </form>
      ) : null}

      <section className={s.secao}>
        {c.aba === 'servicos' ? (
          n.servicos.length ? (
            <ul className={s.servicos}>
              {n.servicos.map((x) => {
                const salvar = (
                  campos: Parameters<typeof mudancas.servico>[2],
                ) => suite.mudar((m) => mudancas.servico(m, x.id, campos))
                return (
                  <li
                    key={x.id}
                    className={`${s.servico} ${x.ativo ? '' : 'opacity-60'}`}
                  >
                    <div className={s.servicoTopo}>
                      <span>
                        <span className={s.servicoNome}>{x.nome}</span>
                        <span className={`${s.linhaFraca} block`}>
                          {[
                            x.categoria,
                            n.agenda.modo === 'diaria'
                              ? t.porDiaria
                              : `${x.duracao} min`,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      </span>
                      {ativo(x.ativo, (v) => salvar({ ativo: v }))}
                    </div>
                    {precoComPromocao(x, salvar)}
                    {textoLivre(
                      t.descricao,
                      x.descricao,
                      (v) => salvar({ descricao: v }),
                      t.descricaoDica,
                    )}
                    {textoLivre(
                      t.observacao,
                      x.observacao,
                      (v) => salvar({ observacao: v }),
                      t.observacaoDica,
                    )}
                    {n.agenda.reserva === 'equipe' &&
                    n.profissionais.length > 1 ? (
                      <div className={s.servicoCampo}>
                        <span className={s.rotulo}>{t.quemFaz}</span>
                        <div className={s.gostos}>
                          {n.profissionais.map((p) => {
                            const faz =
                              !x.profissionais.length ||
                              x.profissionais.includes(p.id)
                            return (
                              <label key={p.id} className={s.radio}>
                                <input
                                  type="checkbox"
                                  className="sr-only"
                                  checked={faz}
                                  onChange={() => {
                                    const atuais = x.profissionais.length
                                      ? x.profissionais
                                      : n.profissionais.map((q) => q.id)
                                    const novos = faz
                                      ? atuais.filter((id) => id !== p.id)
                                      : [...atuais, p.id]
                                    salvar({
                                      profissionais:
                                        novos.length === n.profissionais.length
                                          ? []
                                          : novos,
                                    })
                                  }}
                                />
                                {p.nome.split(' ')[0]}
                              </label>
                            )
                          })}
                        </div>
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className={s.vazio}>{t.catalogoVazio}</p>
          )
        ) : null}

        {c.aba === 'produtos' ? (
          n.produtos.length ? (
            <ul className={s.servicos}>
              {n.produtos.map((x) => {
                const salvar = (
                  campos: Parameters<typeof mudancas.produto>[2],
                ) => suite.mudar((m) => mudancas.produto(m, x.id, campos))
                const baixo = estoqueBaixo(x)
                const margem = x.preco
                  ? Math.round(((x.preco - x.custo) / x.preco) * 100)
                  : 0
                return (
                  <li
                    key={x.id}
                    className={`${s.servico} ${x.ativo ? '' : 'opacity-60'}`}
                  >
                    <div className={s.servicoTopo}>
                      <span>
                        <span className={s.servicoNome}>{x.nome}</span>
                        <span className={`${s.linhaFraca} block`}>
                          {t.custo} {reais(x.custo)} · {t.margem} {margem}%
                        </span>
                      </span>
                      {ativo(x.ativo, (v) => salvar({ ativo: v }))}
                    </div>
                    {precoComPromocao(x, salvar)}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={s.rotulo}>{t.estoque}</span>
                      <button
                        type="button"
                        className={s.iconeBotao}
                        aria-label={t.tirarUm}
                        onClick={() => salvar({ estoque: x.estoque - 1 })}
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <strong
                        className={baixo ? 'text-[#ffb3a3]' : 'text-espuma'}
                      >
                        {x.estoque}
                      </strong>
                      <button
                        type="button"
                        className={s.iconeBotao}
                        aria-label={t.porUm}
                        onClick={() => salvar({ estoque: x.estoque + 1 })}
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className={s.linhaFraca}>
                        {t.minimo} {x.minimo}
                      </span>
                      {baixo ? (
                        <span className={s.selo({ tom: 'alerta' })}>
                          {t.repor}
                        </span>
                      ) : null}
                    </div>
                    <form
                      className={s.formLinha}
                      onSubmit={(e) => {
                        const f = lerFormulario(e)
                        suite.mudar((m) =>
                          mudancas.vender(m, {
                            produtoId: x.id,
                            quantidade: f.numero('quantidade') || 1,
                            forma: (f.texto('forma') ||
                              'pix') as FormaDePagamento,
                            clienteId: f.texto('cliente'),
                            dia: hoje,
                          }),
                        )
                        f.form.reset()
                      }}
                    >
                      <input
                        name="quantidade"
                        inputMode="numeric"
                        defaultValue={1}
                        className={`${s.campoSolto} w-14 px-3 py-2 text-sm`}
                        aria-label={t.quantidade}
                      />
                      <select
                        name="forma"
                        className={`${s.campoSolto} w-auto px-3 py-2 text-sm`}
                        aria-label={t.forma}
                      >
                        {FORMAS.filter((f) => n.formas.includes(f)).map((f) => (
                          <option key={f} value={f}>
                            {nomeDaForma(f)}
                          </option>
                        ))}
                      </select>
                      <select
                        name="cliente"
                        className={`${s.campoSolto} min-w-0 flex-1 px-3 py-2 text-sm`}
                        aria-label={r.cliente}
                        defaultValue=""
                      >
                        <option value="">{t.semCliente}</option>
                        {n.clientes.map((cl) => (
                          <option key={cl.id} value={cl.id}>
                            {cl.nome}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className={s.botaoVidro}
                        disabled={x.estoque < 1 || !x.ativo}
                      >
                        <ShoppingBag className="size-3.5" aria-hidden="true" />
                        {t.vender}
                      </button>
                    </form>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className={s.vazio}>{t.catalogoVazio}</p>
          )
        ) : null}

        {c.aba === 'lugares' ? (
          n.lugares.length ? (
            <ul className={s.servicos}>
              {n.lugares.map((x) => {
                const salvar = (campos: Parameters<typeof mudancas.lugar>[2]) =>
                  suite.mudar((m) => mudancas.lugar(m, x.id, campos))
                return (
                  <li
                    key={x.id}
                    className={`${s.servico} ${x.ativo ? '' : 'opacity-60'}`}
                  >
                    <div className={s.servicoTopo}>
                      <span className={s.servicoNome}>{x.nome}</span>
                      {ativo(x.ativo, (v) => salvar({ ativo: v }))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className={s.preco}>
                        R$
                        <input
                          key={`p${x.preco}`}
                          className={s.precoCampo}
                          inputMode="decimal"
                          defaultValue={x.preco}
                          aria-label={t.preco}
                          onBlur={(e) =>
                            salvar({
                              preco: Math.max(0, numeroDe(e.target.value)),
                            })
                          }
                        />
                      </label>
                      <label className={s.preco}>
                        {t.capacidade}
                        <input
                          key={`c${x.capacidade}`}
                          className={s.precoCampo}
                          inputMode="numeric"
                          defaultValue={x.capacidade}
                          aria-label={t.capacidade}
                          onBlur={(e) =>
                            salvar({
                              capacidade: Math.max(
                                1,
                                Math.round(numeroDe(e.target.value)),
                              ),
                            })
                          }
                        />
                      </label>
                      <label className={s.radio}>
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={x.compartilhado}
                          onChange={(e) =>
                            salvar({ compartilhado: e.target.checked })
                          }
                        />
                        {t.compartilhado}
                      </label>
                    </div>
                    {textoLivre(
                      t.descricao,
                      x.descricao,
                      (v) => salvar({ descricao: v }),
                      t.descricaoDica,
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className={s.vazio}>{t.lugaresVazio}</p>
          )
        ) : null}
      </section>
    </>
  )
}
