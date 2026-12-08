import { Plus, Trash2, X } from 'lucide-react'
import {
  lerFormulario,
  numeroDe,
  useEquipeDaSuite,
} from '@/hooks/useModulosDaSuite'
import {
  atendimentosDoDia,
  corDe,
  diaCurto,
  escalaDoDia,
  hojeISO,
  mudancas,
  NOMES_DA_SEMANA,
  numerosDaPessoa,
  type Profissional,
  reais,
} from '@/utils/suite'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

const SEMANA_PADRAO = [0, 1, 2, 3, 4, 5, 6].map((d) =>
  d >= 1 && d <= 6 ? { inicio: '09:00', fim: '18:00' } : null,
)

// Só JSX: a equipe com contato, horário de cada dia da semana, almoço, folgas,
// férias e atestados (a agenda e o atendente respeitam), comissão e os números do mês.
export function Equipe({ suite, t }: ModuloProps) {
  const x = useEquipeDaSuite(suite)
  const n = suite.negocio
  const r = n.rotulos
  const hoje = hojeISO()
  const inicioDoMes = `${hoje.slice(0, 7)}-01`
  const fimDoMes = `${hoje.slice(0, 7)}-31`

  const ficha = (p: Profissional) => {
    const salvar = (campos: Partial<Profissional>) =>
      suite.mudar((m) => mudancas.profissional(m, p.id, campos))
    const numeros = numerosDaPessoa(n, p.id, inicioDoMes, fimDoMes)
    const texto = (
      rotulo: string,
      chave: 'nome' | 'funcao' | 'telefone' | 'email',
    ) => (
      <label className={s.servicoCampo}>
        <span className={s.rotulo}>{rotulo}</span>
        <input
          key={`${p.id}${chave}${p[chave]}`}
          className={s.campo}
          defaultValue={p[chave]}
          maxLength={80}
          onBlur={(e) =>
            e.target.value.trim() !== p[chave] &&
            salvar({ [chave]: e.target.value.trim() })
          }
        />
      </label>
    )
    return (
      <article className={`${s.ficha} mt-2`}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {texto(t.nome, 'nome')}
          {texto(t.funcao, 'funcao')}
          {texto(t.telefone, 'telefone')}
          {texto(t.email, 'email')}
        </div>
        <div className={s.acoes}>
          <label className={s.preco}>
            {t.comissao} %
            <input
              key={`c${p.comissao}`}
              className={s.precoCampo}
              inputMode="numeric"
              defaultValue={p.comissao}
              aria-label={t.comissao}
              onBlur={(e) =>
                salvar({
                  comissao: Math.min(
                    100,
                    Math.max(0, numeroDe(e.target.value)),
                  ),
                })
              }
            />
          </label>
          <label className={s.preco}>
            {t.cor}
            <input
              type="color"
              className="h-7 w-9 cursor-pointer bg-transparent"
              value={p.cor}
              onChange={(e) => salvar({ cor: e.target.value })}
              aria-label={t.cor}
            />
          </label>
          <label className={s.radio}>
            <input
              type="checkbox"
              className="sr-only"
              checked={p.ativo}
              onChange={(e) => salvar({ ativo: e.target.checked })}
            />
            {p.ativo ? t.ativo : t.pausado}
          </label>
        </div>

        <section>
          <h4 className={s.secaoTitulo}>{t.horarioDaSemana}</h4>
          <div className={s.semana}>
            {p.jornada.map((turno, d) => (
              <div
                key={NOMES_DA_SEMANA[d]}
                className={`${s.cartao} flex flex-col gap-1.5 p-2`}
              >
                <label className="flex items-center justify-between gap-2 text-xs font-semibold text-espuma">
                  {NOMES_DA_SEMANA[d]?.slice(0, 3)}
                  <input
                    type="checkbox"
                    checked={Boolean(turno)}
                    onChange={(e) =>
                      salvar({
                        jornada: p.jornada.map((j, i) =>
                          i === d
                            ? e.target.checked
                              ? { inicio: n.abre, fim: n.fecha }
                              : null
                            : j,
                        ),
                      })
                    }
                    aria-label={`${t.trabalha} ${NOMES_DA_SEMANA[d]}`}
                  />
                </label>
                {turno ? (
                  <>
                    <input
                      type="time"
                      className={`${s.campoSolto} w-full px-1.5 py-1 text-xs`}
                      value={turno.inicio}
                      aria-label={`${t.entra} ${NOMES_DA_SEMANA[d]}`}
                      onChange={(e) =>
                        salvar({
                          jornada: p.jornada.map((j, i) =>
                            i === d && j ? { ...j, inicio: e.target.value } : j,
                          ),
                        })
                      }
                    />
                    <input
                      type="time"
                      className={`${s.campoSolto} w-full px-1.5 py-1 text-xs`}
                      value={turno.fim}
                      aria-label={`${t.sai} ${NOMES_DA_SEMANA[d]}`}
                      onChange={(e) =>
                        salvar({
                          jornada: p.jornada.map((j, i) =>
                            i === d && j ? { ...j, fim: e.target.value } : j,
                          ),
                        })
                      }
                    />
                  </>
                ) : (
                  <span className={s.linhaFraca}>{t.folga}</span>
                )}
              </div>
            ))}
          </div>
          <div className={`${s.acoes} mt-2`}>
            <label className={s.radio}>
              <input
                type="checkbox"
                className="sr-only"
                checked={Boolean(p.almoco)}
                onChange={(e) =>
                  salvar({
                    almoco: e.target.checked
                      ? { inicio: '12:00', fim: '13:00' }
                      : null,
                  })
                }
              />
              {t.almoco}
            </label>
            {p.almoco ? (
              <>
                <input
                  type="time"
                  className={`${s.campoSolto} w-auto px-3 py-1 text-xs`}
                  value={p.almoco.inicio}
                  aria-label={t.almoco}
                  onChange={(e) =>
                    p.almoco &&
                    salvar({ almoco: { ...p.almoco, inicio: e.target.value } })
                  }
                />
                <input
                  type="time"
                  className={`${s.campoSolto} w-auto px-3 py-1 text-xs`}
                  value={p.almoco.fim}
                  aria-label={t.almoco}
                  onChange={(e) =>
                    p.almoco &&
                    salvar({ almoco: { ...p.almoco, fim: e.target.value } })
                  }
                />
              </>
            ) : null}
          </div>
        </section>

        <section>
          <h4 className={s.secaoTitulo}>{t.ausencias}</h4>
          {p.ausencias.length ? (
            <ul className={`${s.lista} mb-2`}>
              {p.ausencias.map((a) => (
                <li key={a.id} className={s.linha}>
                  <span>
                    <span
                      className={s.selo({
                        tom: a.tipo === 'atestado' ? 'alerta' : 'balcao',
                      })}
                    >
                      {t[`ausencia_${a.tipo}`]}
                    </span>{' '}
                    {diaCurto(a.de)} → {diaCurto(a.ate)}
                    {a.motivo ? (
                      <span className={s.linhaFraca}> · {a.motivo}</span>
                    ) : null}
                  </span>
                  <button
                    type="button"
                    className={s.iconeBotao}
                    aria-label={t.apagar}
                    onClick={() =>
                      suite.mudar((m) => mudancas.tirarAusencia(m, p.id, a.id))
                    }
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <form
            className={s.formLinha}
            onSubmit={(e) => {
              const f = lerFormulario(e)
              const tipo = f.texto('tipo')
              suite.mudar((m) =>
                mudancas.ausencia(m, p.id, {
                  tipo:
                    tipo === 'ferias' || tipo === 'atestado' ? tipo : 'folga',
                  de: f.texto('de'),
                  ate: f.texto('ate') || f.texto('de'),
                  motivo: f.texto('motivo'),
                }),
              )
              f.form.reset()
            }}
          >
            <select
              name="tipo"
              className={`${s.campoSolto} w-auto px-3 py-2 text-sm`}
              aria-label={t.tipo}
            >
              {(['folga', 'ferias', 'atestado'] as const).map((tipo) => (
                <option key={tipo} value={tipo}>
                  {t[`ausencia_${tipo}`]}
                </option>
              ))}
            </select>
            <input
              name="de"
              type="date"
              required
              defaultValue={hoje}
              className={`${s.campoSolto} w-auto px-3 py-2 text-sm`}
              aria-label={t.de}
            />
            <input
              name="ate"
              type="date"
              className={`${s.campoSolto} w-auto px-3 py-2 text-sm`}
              aria-label={t.ate}
            />
            <input
              name="motivo"
              maxLength={60}
              className={`${s.campo} min-w-0 flex-1`}
              placeholder={t.motivo}
            />
            <button type="submit" className={s.botaoVidro}>
              <Plus className="size-3.5" aria-hidden="true" />
              {t.marcarAusencia}
            </button>
          </form>
        </section>

        <section>
          <h4 className={s.secaoTitulo}>{t.numerosDoMes}</h4>
          <div className={s.grade}>
            <div className={s.cartao}>
              <p className={s.rotulo}>{t.feitos}</p>
              <p className={s.numero}>{numeros.feitos}</p>
            </div>
            <div className={s.cartao}>
              <p className={s.rotulo}>{t.faturado}</p>
              <p className={s.numero}>{reais(numeros.faturado)}</p>
            </div>
            <div className={s.cartao}>
              <p className={s.rotulo}>{t.comissao}</p>
              <p className={s.numero}>{reais(numeros.comissao)}</p>
            </div>
            <div className={s.cartao}>
              <p className={s.rotulo}>{t.faltasDeClientes}</p>
              <p className={s.numero}>{numeros.faltas}</p>
            </div>
          </div>
        </section>
      </article>
    )
  }

  return (
    <>
      <div className={s.tarefasTopo}>
        <p className={s.linhaFraca}>
          {n.profissionais.filter((p) => p.ativo).length} {r.equipe} ·{' '}
          {t.equipeDica}
        </p>
        <button
          type="button"
          className={`${s.botaoCheio} ml-auto`}
          onClick={x.alternarCriar}
        >
          <Plus className="size-4" aria-hidden="true" />
          {t.novo}
        </button>
      </div>

      {x.criando ? (
        <form
          className={`${s.marcar} mt-4`}
          onSubmit={(e) => {
            const f = lerFormulario(e)
            suite.mudar((m) =>
              mudancas.novoProfissional(m, {
                nome: f.texto('nome'),
                funcao: f.texto('funcao'),
                telefone: f.texto('telefone'),
                email: f.texto('email'),
                cor: corDe(f.texto('nome') || String(m.profissionais.length)),
                comissao: Math.min(100, Math.max(0, f.numero('comissao'))),
                ativo: true,
                jornada: SEMANA_PADRAO,
                almoco: null,
                ausencias: [],
              }),
            )
            x.alternarCriar()
          }}
        >
          <div className={s.formLinha}>
            <label className={`${s.formCampo} flex-[2]`}>
              <span className={s.rotulo}>{t.nome}</span>
              <input name="nome" required maxLength={60} className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.funcao}</span>
              <input name="funcao" maxLength={40} className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.telefone}</span>
              <input name="telefone" inputMode="tel" className={s.campo} />
            </label>
            <label className={s.formCampo}>
              <span className={s.rotulo}>{t.email}</span>
              <input name="email" type="email" className={s.campo} />
            </label>
            <label className={`${s.formCampo} min-w-[6rem] flex-none`}>
              <span className={s.rotulo}>{t.comissao} %</span>
              <input
                name="comissao"
                inputMode="numeric"
                className={s.campo}
                placeholder="0"
              />
            </label>
            <button type="submit" className={s.botaoCheio}>
              {t.salvar}
            </button>
          </div>
        </form>
      ) : null}

      <ul className={`${s.secao} ${s.lista}`}>
        {n.profissionais.map((p) => {
          const escala = escalaDoDia(p, hoje)
          const hojeComEla = atendimentosDoDia(n, hoje).filter(
            (a) => a.recursoId === p.id && a.situacao !== 'cancelado',
          ).length
          const aberta = x.selecionado === p.id
          return (
            <li key={p.id}>
              <button
                type="button"
                className={s.item({ ativo: aberta })}
                aria-expanded={aberta}
                onClick={() => x.selecionar(p.id)}
              >
                <span className={s.pontoCor} style={{ background: p.cor }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{p.nome}</span>
                  <span className={`${s.linhaFraca} block truncate`}>
                    {[p.funcao, p.telefone].filter(Boolean).join(' · ') || '—'}
                  </span>
                </span>
                <span
                  className={s.selo({ tom: escala.trabalha ? 'ok' : 'balcao' })}
                >
                  {escala.trabalha
                    ? `${t.hoje} ${escala.inicio}–${escala.fim} · ${hojeComEla}`
                    : t[`motivo_${escala.motivo}`]}
                </span>
                {aberta ? (
                  <X className="size-4 text-neblina" aria-hidden="true" />
                ) : null}
              </button>
              {aberta ? ficha(p) : null}
            </li>
          )
        })}
      </ul>
    </>
  )
}
