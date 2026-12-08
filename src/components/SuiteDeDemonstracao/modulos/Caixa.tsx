import {
  ArrowDownCircle,
  ArrowUpCircle,
  Lock,
  LockOpen,
  Trash2,
} from 'lucide-react'
import { lerFormulario, nomeDaForma } from '@/hooks/useModulosDaSuite'
import {
  caixaDoDia,
  diaFalado,
  FORMAS,
  type FormaDePagamento,
  hojeISO,
  mudancas,
  reais,
  somaDias,
} from '@/utils/suite'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

// Só JSX: o caixa do dia. Abrir com o troco, ver tudo o que entrou (atendimentos,
// vendas, entradas) e saiu, por forma de pagamento, e fechar contando a gaveta.
export function Caixa({ suite, t }: ModuloProps) {
  const n = suite.negocio
  const dia = suite.dia
  const c = caixaDoDia(n, dia)
  const diferenca =
    c.caixa?.contado != null ? c.caixa.contado - c.dinheiroEsperado : null
  const mes = dia.slice(0, 7)
  const doMes = Array.from(
    { length: 31 },
    (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`,
  )
    .filter((d) => d <= hojeISO())
    .map((d) => caixaDoDia(n, d))
  const entradasDoMes = doMes.reduce((soma, x) => soma + x.entradas, 0)
  const saidasDoMes = doMes.reduce((soma, x) => soma + x.saidas, 0)

  return (
    <>
      <div className={s.navDia}>
        <button
          type="button"
          className={s.botaoVidro}
          onClick={() => suite.escolherDia(somaDias(dia, -1))}
        >
          ‹ {t.anterior}
        </button>
        <strong className="text-sm text-espuma">{diaFalado(dia)}</strong>
        <button
          type="button"
          className={s.botaoVidro}
          onClick={() => suite.escolherDia(somaDias(dia, 1))}
        >
          {t.proximo} ›
        </button>
        {c.caixa ? (
          <span className={s.selo({ tom: c.caixa.fechado ? 'balcao' : 'ok' })}>
            {c.caixa.fechado
              ? `${t.fechadoAs} ${c.caixa.fechado}`
              : `${t.abertoAs} ${c.caixa.aberto}`}
          </span>
        ) : null}
      </div>

      <div className={s.grade}>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.entrou}</p>
          <p className={s.numero}>{reais(c.entradas)}</p>
          <p className={s.linhaFraca}>
            {t.ticketMedio} {reais(c.ticketMedio)}
          </p>
        </div>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.saiu}</p>
          <p className={s.numero}>{reais(c.saidas)}</p>
        </div>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.saldo}</p>
          <p className={`${s.numero} ${c.saldo < 0 ? 'text-[#ffb3a3]' : ''}`}>
            {reais(c.saldo)}
          </p>
        </div>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.noMes}</p>
          <p className={s.numero}>{reais(entradasDoMes - saidasDoMes)}</p>
          <p className={s.linhaFraca}>
            {reais(entradasDoMes)} − {reais(saidasDoMes)}
          </p>
        </div>
      </div>

      <div className={`${s.secao} grid gap-4 lg:grid-cols-2`}>
        <section className={s.ficha}>
          <h3 className={s.secaoTitulo}>{t.gaveta}</h3>
          {!c.caixa ? (
            <form
              className={s.formLinha}
              onSubmit={(e) => {
                const f = lerFormulario(e)
                suite.mudar((m) =>
                  mudancas.abrirCaixa(m, dia, f.numero('troco')),
                )
              }}
            >
              <label className={s.formCampo}>
                <span className={s.rotulo}>{t.troco}</span>
                <input
                  name="troco"
                  inputMode="decimal"
                  className={s.campo}
                  placeholder="0,00"
                />
              </label>
              <button type="submit" className={s.botaoCheio}>
                <LockOpen className="size-4" aria-hidden="true" />
                {t.abrirCaixa}
              </button>
            </form>
          ) : (
            <>
              <ul className={s.lista}>
                {FORMAS.map((f) => (
                  <li key={f} className={s.linha}>
                    <span>{nomeDaForma(f)}</span>
                    <strong>{reais(c.porForma[f])}</strong>
                  </li>
                ))}
                <li className={s.linha}>
                  <span>{t.dinheiroEsperado}</span>
                  <strong>{reais(c.dinheiroEsperado)}</strong>
                </li>
              </ul>
              {c.caixa.fechado ? (
                <div className={s.acoes}>
                  {diferenca !== null ? (
                    <span
                      className={s.selo({
                        tom: Math.abs(diferenca) < 0.01 ? 'ok' : 'alerta',
                      })}
                    >
                      {Math.abs(diferenca) < 0.01
                        ? t.bateu
                        : `${diferenca > 0 ? t.sobrou : t.faltouNaGaveta} ${reais(Math.abs(diferenca))}`}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    className={s.botaoVidro}
                    onClick={() =>
                      suite.mudar((m) => mudancas.reabrirCaixa(m, dia))
                    }
                  >
                    <LockOpen className="size-3.5" aria-hidden="true" />
                    {t.reabrir}
                  </button>
                </div>
              ) : (
                <form
                  className={s.formLinha}
                  onSubmit={(e) => {
                    const f = lerFormulario(e)
                    suite.mudar((m) =>
                      mudancas.fecharCaixa(m, dia, f.numero('contado')),
                    )
                  }}
                >
                  <label className={s.formCampo}>
                    <span className={s.rotulo}>{t.contado}</span>
                    <input
                      name="contado"
                      inputMode="decimal"
                      required
                      className={s.campo}
                      placeholder={reais(c.dinheiroEsperado)}
                    />
                  </label>
                  <button type="submit" className={s.botaoCheio}>
                    <Lock className="size-4" aria-hidden="true" />
                    {t.fecharCaixa}
                  </button>
                </form>
              )}
            </>
          )}
        </section>

        <section className={s.ficha}>
          <h3 className={s.secaoTitulo}>{t.lancar}</h3>
          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              const f = lerFormulario(e)
              suite.mudar((m) =>
                mudancas.lancar(m, {
                  tipo: f.texto('tipo') === 'entrada' ? 'entrada' : 'saida',
                  descricao: f.texto('descricao'),
                  valor: f.numero('valor'),
                  forma: (f.texto('forma') || 'dinheiro') as FormaDePagamento,
                  dia,
                }),
              )
              f.form.reset()
            }}
          >
            <div className={s.acoes}>
              <label className={s.radio}>
                <input
                  type="radio"
                  name="tipo"
                  value="saida"
                  defaultChecked
                  className="sr-only"
                />
                <ArrowUpCircle
                  className="mr-1 inline size-3.5"
                  aria-hidden="true"
                />
                {t.saida}
              </label>
              <label className={s.radio}>
                <input
                  type="radio"
                  name="tipo"
                  value="entrada"
                  className="sr-only"
                />
                <ArrowDownCircle
                  className="mr-1 inline size-3.5"
                  aria-hidden="true"
                />
                {t.entrada}
              </label>
              {FORMAS.map((f, i) => (
                <label key={f} className={s.radio}>
                  <input
                    type="radio"
                    name="forma"
                    value={f}
                    defaultChecked={i === 2}
                    className="sr-only"
                  />
                  {nomeDaForma(f)}
                </label>
              ))}
            </div>
            <div className={s.formLinha}>
              <label className={`${s.formCampo} flex-[2]`}>
                <span className={s.rotulo}>{t.descricao}</span>
                <input
                  name="descricao"
                  required
                  maxLength={80}
                  className={s.campo}
                  placeholder={t.lancamentoDica}
                />
              </label>
              <label className={s.formCampo}>
                <span className={s.rotulo}>{t.valor}</span>
                <input
                  name="valor"
                  required
                  inputMode="decimal"
                  className={s.campo}
                />
              </label>
              <button type="submit" className={s.botaoCheio}>
                {t.lancar}
              </button>
            </div>
          </form>
        </section>
      </div>

      <section className={s.secao}>
        <h3 className={s.secaoTitulo}>
          {t.movimento} · {c.linhas.length}
        </h3>
        {c.linhas.length ? (
          <ul className={s.lista}>
            {c.linhas.map((l) => (
              <li key={l.id} className={s.linha}>
                <span className="flex min-w-0 items-center gap-3">
                  <span className="font-mono text-xs text-neblina">
                    {l.hora}
                  </span>
                  <span className="truncate">{l.descricao}</span>
                  <span
                    className={s.selo({
                      tom:
                        l.tipo === 'saida'
                          ? 'alerta'
                          : l.tipo === 'atendimento'
                            ? 'bot'
                            : 'balcao',
                    })}
                  >
                    {t[`linha_${l.tipo}`]} · {nomeDaForma(l.forma)}
                  </span>
                </span>
                <span className={s.acoes}>
                  <strong
                    className={l.valor < 0 ? 'text-[#ffb3a3]' : 'text-espuma'}
                  >
                    {reais(l.valor)}
                  </strong>
                  {l.tipo === 'entrada' || l.tipo === 'saida' ? (
                    <button
                      type="button"
                      className={s.iconeBotao}
                      aria-label={t.apagar}
                      onClick={() =>
                        suite.mudar((m) => mudancas.apagarLancamento(m, l.id))
                      }
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.vazio}>{t.semMovimento}</p>
        )}
      </section>
    </>
  )
}
