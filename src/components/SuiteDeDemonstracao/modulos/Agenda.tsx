import {
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageCircle,
  Plus,
  X,
} from 'lucide-react'
import {
  lerFormulario,
  nomeDaForma,
  useAgendaDaSuite,
} from '@/hooks/useModulosDaSuite'
import { mensagemPara } from '@/utils/atendenteDaSuite'
import {
  type Atendimento,
  atendimentosDoDia,
  diaCurto,
  diaFalado,
  diasEntre,
  fichaDoCliente,
  fimDoAtendimento,
  hojeISO,
  hora,
  horariosDoDia,
  linkDoWhatsapp,
  minutos,
  motivoOcupado,
  mudancas,
  nomeDoRecurso,
  porId,
  porQueNao,
  precoAtual,
  precoDoAtendimento,
  quemFaz,
  reais,
  recursos,
  somaDias,
  vagasLivres,
} from '@/utils/suite'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

const MEIA_HORA = 30
const DIAS_NO_MAPA = 14

// Só JSX: a agenda do dia, uma coluna para cada pessoa (ou mesa, turma, quarto).
// Toque num espaço livre para marcar; toque num horário para confirmar, receber,
// remarcar, avisar ou cancelar. Nas diárias, o mapa de quartos de duas semanas.
export function Agenda({ suite, t, atendente }: ModuloProps) {
  const n = suite.negocio
  const r = n.rotulos
  const a = useAgendaDaSuite(suite)
  const dia = suite.dia
  const hoje = hojeISO()
  const colunas = recursos(n)
  const diaria = n.agenda.modo === 'diaria'
  const selecionado = a.selecionado
    ? porId(n.atendimentos, a.selecionado)
    : undefined

  const navegar = (
    <div className={s.navDia}>
      <button
        type="button"
        className={s.iconeBotao}
        onClick={() => suite.escolherDia(somaDias(dia, diaria ? -7 : -1))}
        aria-label={t.anterior}
        title={t.anterior}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </button>
      <input
        type="date"
        className={`${s.campoSolto} w-auto px-3 py-2 text-sm`}
        value={dia}
        onChange={(e) => e.target.value && suite.escolherDia(e.target.value)}
        aria-label={t.escolherDia}
      />
      <button
        type="button"
        className={s.iconeBotao}
        onClick={() => suite.escolherDia(somaDias(dia, diaria ? 7 : 1))}
        aria-label={t.proximo}
        title={t.proximo}
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
      {dia !== hoje ? (
        <button
          type="button"
          className={s.botaoVidro}
          onClick={() => suite.escolherDia(hoje)}
        >
          {t.irParaHoje}
        </button>
      ) : null}
      <span className={s.linhaFraca}>{diaFalado(dia)}</span>
      <span className="ml-auto flex gap-1.5">
        <button
          type="button"
          className={s.botaoVidro}
          onClick={a.alternarBloquear}
          aria-pressed={a.bloqueando}
        >
          <Lock className="size-3.5" aria-hidden="true" />
          {t.bloquear}
        </button>
        <button
          type="button"
          className={s.botaoCheio}
          onClick={() =>
            a.novo({ recursoId: colunas[0]?.id ?? '', inicio: n.abre, dia })
          }
        >
          <Plus className="size-4" aria-hidden="true" />
          {t.novo} {r.atendimento}
        </button>
      </span>
    </div>
  )

  return (
    <>
      {navegar}
      {a.bloqueando ? (
        <Bloquear {...{ suite, t, fechar: a.alternarBloquear }} />
      ) : null}
      {a.rascunho ? <Marcar {...{ suite, t, agenda: a }} /> : null}
      {selecionado ? (
        <Detalhe {...{ suite, t, atendente, agenda: a, at: selecionado }} />
      ) : null}

      {diaria ? (
        <MapaDeDiarias {...{ suite, t, agenda: a }} />
      ) : (
        <GradeDoDia {...{ suite, t, agenda: a, colunas }} />
      )}

      <ListaDeEspera {...{ suite, t, atendente }} />
    </>
  )
}

type Comum = Pick<ModuloProps, 'suite' | 't'>
type ComAgenda = Comum & { agenda: ReturnType<typeof useAgendaDaSuite> }

function GradeDoDia({
  suite,
  t,
  agenda: a,
  colunas,
}: ComAgenda & { colunas: { id: string; nome: string }[] }) {
  const n = suite.negocio
  const dia = suite.dia
  const abre = minutos(n.abre)
  const fecha = minutos(n.fecha)
  const linhas: string[] = []
  for (let m = abre; m < fecha; m += MEIA_HORA) linhas.push(hora(m))
  const linhaDe = (inicio: string) =>
    Math.floor((minutos(inicio) - abre) / MEIA_HORA) + 2
  const doDia = atendimentosDoDia(n, dia).filter(
    (x) => x.situacao !== 'cancelado',
  )
  // turmas: uma caixa por horário, com quantos estão nela
  const grupos = new Map<string, Atendimento[]>()
  for (const x of doDia) {
    const chave = `${x.recursoId}|${x.inicio}`
    grupos.set(chave, [...(grupos.get(chave) ?? []), x])
  }
  const agora = minutos(new Date().toTimeString().slice(0, 5))
  const mostrarAgora = dia === hojeISO() && agora >= abre && agora < fecha

  if (!colunas.length) return <p className={s.vazio}>{t.semRecursos}</p>
  return (
    <div className={s.agenda}>
      <div
        className={s.grade2}
        style={{
          gridTemplateColumns: `3.5rem repeat(${colunas.length}, minmax(8.5rem, 1fr))`,
          gridTemplateRows: `auto repeat(${linhas.length}, 2.5rem)`,
        }}
      >
        <span
          className={s.agendaCabeca}
          style={{ gridColumn: 1, gridRow: 1 }}
        />
        {colunas.map((c, i) => {
          const p = porId(n.profissionais, c.id)
          const l = porId(n.lugares, c.id)
          return (
            <span
              key={c.id}
              className={s.agendaCabeca}
              style={{ gridColumn: i + 2, gridRow: 1 }}
            >
              {p ? (
                <span className={s.pontoCor} style={{ background: p.cor }} />
              ) : null}
              {c.nome}
              {l ? (
                <span className={s.linhaFraca}> · {l.capacidade}p</span>
              ) : null}
            </span>
          )
        })}
        {linhas.map((inicio, j) => (
          <span
            key={inicio}
            className={s.agendaHora}
            style={{ gridColumn: 1, gridRow: j + 2 }}
          >
            {inicio.endsWith(':00') ? inicio : ''}
          </span>
        ))}
        {colunas.flatMap((c, i) =>
          linhas.map((inicio, j) => {
            const motivo = motivoOcupado(n, dia, c.id, inicio, MEIA_HORA)
            const fechado =
              motivo && motivo !== 'ocupado' && motivo !== 'lotado'
            const anterior = j
              ? motivoOcupado(n, dia, c.id, linhas[j - 1] ?? inicio, MEIA_HORA)
              : null
            return fechado ? (
              <span
                key={`${c.id}${inicio}`}
                className={s.agendaFechada}
                style={{ gridColumn: i + 2, gridRow: j + 2 }}
              >
                {anterior !== motivo ? (t[`motivo_${motivo}`] ?? motivo) : ''}
              </span>
            ) : (
              <button
                key={`${c.id}${inicio}`}
                type="button"
                className={s.agendaVaga}
                style={{ gridColumn: i + 2, gridRow: j + 2 }}
                onClick={() => a.novo({ recursoId: c.id, inicio, dia })}
                aria-label={`${t.marcarAs} ${inicio} · ${c.nome}`}
              >
                <span className={s.agendaMais}>+ {inicio}</span>
              </button>
            )
          }),
        )}
        {[...grupos.values()].map((grupo) => {
          const x = grupo[0] as Atendimento
          const coluna = colunas.findIndex((c) => c.id === x.recursoId)
          if (coluna < 0) return null
          const duracao = minutos(fimDoAtendimento(n, x)) - minutos(x.inicio)
          const lugar = porId(n.lugares, x.recursoId)
          const turma = lugar?.compartilhado
          const servico = porId(n.servicos, x.servicoId)
          const cor = porId(n.profissionais, x.recursoId)?.cor
          return (
            <div
              key={x.id}
              className={s.bloco({
                situacao: x.situacao,
                selecionado: grupo.some((g) => g.id === a.selecionado),
              })}
              style={{
                gridColumn: coluna + 2,
                gridRow: `${linhaDe(x.inicio)} / span ${Math.max(1, Math.ceil(duracao / MEIA_HORA))}`,
                borderLeftColor: cor,
              }}
            >
              {turma ? (
                <>
                  <span className={s.blocoTitulo}>
                    {x.inicio} · {servico?.nome}
                  </span>
                  <span className={s.blocoLinha}>
                    {grupo.reduce((soma, g) => soma + g.pessoas, 0)}/
                    {lugar?.capacidade} {t.pessoas}
                  </span>
                  <span className="flex flex-wrap gap-1">
                    {grupo.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        className={s.blocoNome}
                        onClick={() => a.selecionar(g.id)}
                      >
                        {porId(n.clientes, g.clienteId)?.nome.split(' ')[0]}
                        {g.pessoas > 1 ? ` +${g.pessoas - 1}` : ''}
                      </button>
                    ))}
                  </span>
                </>
              ) : (
                <button
                  type="button"
                  className="h-full w-full cursor-pointer text-left"
                  onClick={() => a.selecionar(x.id)}
                >
                  <span className={s.blocoTitulo}>
                    {x.inicio} · {porId(n.clientes, x.clienteId)?.nome}
                  </span>
                  <span className={s.blocoLinha}>
                    {servico?.nome}
                    {x.pessoas > 1 ? ` · ${x.pessoas} ${t.pessoas}` : ''}
                  </span>
                  <span className={s.blocoLinha}>
                    {x.origem === 'bot' ? `🤖 ${t.peloAtendente}` : t.noBalcao}
                    {x.situacao === 'confirmado' ? ' · ✓' : ''}
                    {x.situacao === 'faltou' ? ` · ${t.faltou}` : ''}
                  </span>
                </button>
              )}
            </div>
          )
        })}
        {mostrarAgora ? (
          <span
            className={s.agora}
            style={{
              gridColumn: `2 / span ${colunas.length}`,
              gridRow: Math.floor((agora - abre) / MEIA_HORA) + 2,
              marginTop: `${(((agora - abre) % MEIA_HORA) / MEIA_HORA) * 2.5}rem`,
            }}
          />
        ) : null}
      </div>
    </div>
  )
}

function MapaDeDiarias({ suite, t, agenda: a }: ComAgenda) {
  const n = suite.negocio
  const inicio = suite.dia
  const dias = Array.from({ length: DIAS_NO_MAPA }, (_, i) =>
    somaDias(inicio, i),
  )
  const fim = somaDias(inicio, DIAS_NO_MAPA)
  const lugares = n.lugares.filter((l) => l.ativo)
  const estadias = n.atendimentos.filter(
    (x) => x.situacao !== 'cancelado' && x.dia < fim && x.ate > inicio,
  )
  return (
    <div className={s.agenda}>
      <div
        className={s.grade2}
        style={{
          gridTemplateColumns: `9rem repeat(${DIAS_NO_MAPA}, minmax(3.25rem, 1fr))`,
          gridTemplateRows: `auto repeat(${lugares.length}, 3.25rem)`,
        }}
      >
        <span className={s.agendaCabeca} style={{ gridColumn: 1, gridRow: 1 }}>
          {n.rotulos.lugares}
        </span>
        {dias.map((d, i) => (
          <span
            key={d}
            className={s.agendaCabeca}
            style={{ gridColumn: i + 2, gridRow: 1 }}
          >
            {diaCurto(d)}
          </span>
        ))}
        {lugares.map((l, j) => (
          <span
            key={l.id}
            className={s.agendaHora}
            style={{ gridColumn: 1, gridRow: j + 2, textAlign: 'left' }}
          >
            <span className="block truncate text-espuma">{l.nome}</span>
            <span>
              {l.capacidade}p · {reais(l.preco)}
            </span>
          </span>
        ))}
        {lugares.flatMap((l, j) =>
          dias.map((d, i) => {
            const bloqueado = n.bloqueios.some(
              (b) =>
                b.dia === d && (b.recursoId === null || b.recursoId === l.id),
            )
            return bloqueado ? (
              <span
                key={`${l.id}${d}`}
                className={s.agendaFechada}
                style={{ gridColumn: i + 2, gridRow: j + 2 }}
              >
                {t.bloqueado}
              </span>
            ) : (
              <button
                key={`${l.id}${d}`}
                type="button"
                className={s.agendaVaga}
                style={{ gridColumn: i + 2, gridRow: j + 2 }}
                onClick={() =>
                  a.novo({ recursoId: l.id, inicio: n.abre, dia: d })
                }
                aria-label={`${t.reservar} ${l.nome} · ${diaCurto(d)}`}
              >
                <span className={s.agendaMais}>+</span>
              </button>
            )
          }),
        )}
        {estadias.map((x) => {
          const linha = lugares.findIndex((l) => l.id === x.recursoId)
          if (linha < 0) return null
          const de = Math.max(0, diasEntre(inicio, x.dia))
          const ate = Math.min(DIAS_NO_MAPA, diasEntre(inicio, x.ate))
          if (ate <= de) return null
          return (
            <button
              key={x.id}
              type="button"
              className={s.bloco({
                situacao: x.situacao,
                selecionado: x.id === a.selecionado,
              })}
              style={{
                gridColumn: `${de + 2} / span ${ate - de}`,
                gridRow: linha + 2,
              }}
              onClick={() => a.selecionar(x.id)}
            >
              <span className={s.blocoTitulo}>
                {porId(n.clientes, x.clienteId)?.nome}
              </span>
              <span className={s.blocoLinha}>
                {diasEntre(x.dia, x.ate)} {t.noites} · {x.pessoas}p
                {x.sinal ? ` · ${t.sinal} ✓` : ''}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Marcar({ suite, t, agenda: a }: ComAgenda) {
  const n = suite.negocio
  const r = n.rotulos
  const rascunho = a.rascunho
  if (!rascunho) return null
  const diaria = n.agenda.modo === 'diaria'
  const porLugar = n.agenda.reserva === 'lugares'
  const servicos = n.servicos.filter(
    (sv) =>
      sv.ativo &&
      (porLugar || quemFaz(n, sv).some((p) => p.id === rascunho.recursoId)),
  )
  const marcar = (evento: React.FormEvent<HTMLFormElement>) => {
    const { texto, numero } = lerFormulario(evento)
    const servicoId = texto('servico')
    const recursoId = texto('recurso')
    const dia = texto('dia')
    const inicio = diaria ? n.abre : texto('inicio')
    const pessoas = Math.max(1, numero('pessoas') || 1)
    const ate = diaria ? somaDias(dia, Math.max(1, numero('noites') || 1)) : dia
    if (!texto('cliente')) return a.setErro(t.erroCliente)
    const motivo = porQueNao(
      n,
      { dia, inicio, recursoId, ate },
      servicoId,
      pessoas,
    )
    if (motivo)
      return a.setErro(`${t.naoDa}: ${t[`motivo_${motivo}`] ?? motivo}`)
    suite.mudar((x) =>
      mudancas.marcar(x, {
        cliente: texto('cliente'),
        servicoId,
        recursoId,
        dia,
        inicio,
        ate,
        pessoas,
        observacao: texto('observacao'),
      }),
    )
    a.novo(null)
  }
  return (
    <form
      className={s.marcar}
      onSubmit={marcar}
      key={`${rascunho.recursoId}${rascunho.dia}${rascunho.inicio}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className={s.secaoTitulo}>
          {t.novo} {r.atendimento}
        </p>
        <button
          type="button"
          className={s.iconeBotao}
          onClick={() => a.novo(null)}
          aria-label={t.desistir}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className={s.formLinha}>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{r.cliente}</span>
          <input
            className={s.campo}
            name="cliente"
            list="clientes-da-suite"
            autoComplete="off"
            required
          />
          <datalist id="clientes-da-suite">
            {n.clientes.map((c) => (
              <option key={c.id} value={c.nome} />
            ))}
          </datalist>
        </label>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{r.servico}</span>
          <select
            className={s.campo}
            name="servico"
            defaultValue={servicos[0]?.id}
          >
            {servicos.map((sv) => (
              <option key={sv.id} value={sv.id}>
                {sv.nome} · {reais(precoAtual(sv, rascunho.dia))}
              </option>
            ))}
          </select>
        </label>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{porLugar ? r.lugar : r.membro}</span>
          <select
            className={s.campo}
            name="recurso"
            defaultValue={rascunho.recursoId}
          >
            {recursos(n).map((x) => (
              <option key={x.id} value={x.id}>
                {x.nome}
              </option>
            ))}
          </select>
        </label>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{diaria ? t.chegada : t.dia}</span>
          <input
            className={s.campo}
            type="date"
            name="dia"
            defaultValue={rascunho.dia}
            required
          />
        </label>
        {diaria ? (
          <label className={`${s.formCampo} max-w-28`}>
            <span className={s.rotulo}>{t.noites}</span>
            <input
              className={s.campo}
              type="number"
              name="noites"
              min={1}
              max={30}
              defaultValue={2}
            />
          </label>
        ) : (
          <label className={`${s.formCampo} max-w-32`}>
            <span className={s.rotulo}>{t.hora}</span>
            <select
              className={s.campo}
              name="inicio"
              defaultValue={rascunho.inicio}
            >
              {horariosDoDia(n).map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </label>
        )}
        {porLugar ? (
          <label className={`${s.formCampo} max-w-28`}>
            <span className={s.rotulo}>{t.pessoas}</span>
            <input
              className={s.campo}
              type="number"
              name="pessoas"
              min={1}
              max={50}
              defaultValue={diaria ? 2 : 1}
            />
          </label>
        ) : null}
      </div>
      <div className={`${s.formLinha} mt-2`}>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{t.observacao}</span>
          <input
            className={s.campo}
            name="observacao"
            placeholder={t.observacaoDoAtendimento}
            maxLength={200}
          />
        </label>
        <button type="submit" className={s.botaoCheio}>
          {diaria ? t.reservar : t.marcar}
        </button>
      </div>
      {a.erro ? <p className={s.erro}>{a.erro}</p> : null}
    </form>
  )
}

function Detalhe({
  suite,
  t,
  atendente,
  agenda: a,
  at,
}: ComAgenda & { atendente: ModuloProps['atendente']; at: Atendimento }) {
  const n = suite.negocio
  const r = n.rotulos
  const c = porId(n.clientes, at.clienteId)
  const servico = porId(n.servicos, at.servicoId)
  const ficha = c ? fichaDoCliente(n, c.id) : null
  const preco = precoDoAtendimento(n, at)
  const diaria = n.agenda.modo === 'diaria'
  const aberto = at.situacao === 'marcado' || at.situacao === 'confirmado'
  const lembrete = c
    ? linkDoWhatsapp(c.telefone, mensagemPara(n, c.id, 'lembrete'))
    : ''
  const vagas = a.remarcando
    ? vagasLivres(n, at.servicoId, {
        aPartirDe: suite.dia,
        depoisDe: suite.dia === hojeISO() ? undefined : '00:00',
        quantas: 8,
        pessoas: at.pessoas,
        noites: Math.max(1, diasEntre(at.dia, at.ate)),
      })
    : []
  const situacao = (qual: Atendimento['situacao']) =>
    suite.mudar((x) => mudancas.situacao(x, at.id, qual))
  const receber = (evento: React.FormEvent<HTMLFormElement>) => {
    const { texto, numero } = lerFormulario(evento)
    const forma = texto('forma') as Parameters<typeof mudancas.receber>[2]
    suite.mudar((x) => mudancas.receber(x, at.id, forma, numero('desconto')))
  }

  return (
    <section className={s.marcar} aria-label={t.detalhe}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={s.secaoTitulo}>
            {servico?.nome} ·{' '}
            {diaria
              ? `${diaCurto(at.dia)} → ${diaCurto(at.ate)}`
              : `${diaFalado(at.dia)} ${at.inicio}–${fimDoAtendimento(n, at)}`}
          </p>
          <p className="text-lg font-semibold text-espuma">{c?.nome}</p>
          <p className={s.linhaFraca}>
            {nomeDoRecurso(n, at.recursoId)} · {at.pessoas} {t.pessoas} ·{' '}
            {reais(preco)}
            {at.sinal ? ` · ${t.sinal} ${reais(at.sinal)}` : ''} ·{' '}
            {at.origem === 'bot' ? t.peloAtendente : t.noBalcao}
          </p>
          {c?.preferencias ? (
            <p className={`${s.linhaFraca} mt-1`}>⭐ {c.preferencias}</p>
          ) : null}
          {ficha?.faltas ? (
            <p className={`${s.selo({ tom: 'alerta' })} mt-1 inline-block`}>
              {t.jaFaltou} {ficha.faltas}×
            </p>
          ) : null}
        </div>
        <span className="flex items-center gap-2">
          <span
            className={s.selo({
              tom:
                at.situacao === 'atendido' || at.situacao === 'confirmado'
                  ? 'ok'
                  : at.situacao === 'marcado'
                    ? 'bot'
                    : 'alerta',
            })}
          >
            {t[`situacao_${at.situacao}`]}
          </span>
          <button
            type="button"
            className={s.iconeBotao}
            onClick={() => a.selecionar(null)}
            aria-label={t.fechar}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </span>
      </div>

      <div className={`${s.acoes} mt-3`}>
        {at.situacao === 'marcado' ? (
          <button
            type="button"
            className={s.botaoVidro}
            onClick={() => situacao('confirmado')}
          >
            ✓ {t.confirmar}
          </button>
        ) : null}
        {aberto ? (
          <>
            <button
              type="button"
              className={s.botaoVidro}
              onClick={a.alternarRemarcar}
              aria-pressed={a.remarcando}
            >
              {t.remarcar}
            </button>
            <button
              type="button"
              className={s.botaoVidro}
              onClick={() => situacao('faltou')}
            >
              {t.faltou}
            </button>
            <button
              type="button"
              className={s.botaoVidro}
              onClick={() => situacao('cancelado')}
            >
              {t.cancelar}
            </button>
            {n.regras.sinal && !at.sinal ? (
              <button
                type="button"
                className={s.botaoVidro}
                onClick={() =>
                  suite.mudar((x) =>
                    mudancas.sinal(
                      x,
                      at.id,
                      Math.round((preco * n.regras.sinal) / 100),
                    ),
                  )
                }
              >
                {t.registrarSinal} (
                {reais(Math.round((preco * n.regras.sinal) / 100))})
              </button>
            ) : null}
          </>
        ) : (
          <button
            type="button"
            className={s.botaoVidro}
            onClick={() => situacao('marcado')}
          >
            {t.voltarAMarcar}
          </button>
        )}
        {c ? (
          <button
            type="button"
            className={s.botaoVidro}
            onClick={() => atendente.falarCom(c.id)}
          >
            <MessageCircle className="size-3.5" aria-hidden="true" />
            {t.mensagem}
          </button>
        ) : null}
        {aberto && lembrete ? (
          <a
            className={s.botaoVidro}
            href={lembrete}
            target="_blank"
            rel="noreferrer"
          >
            {t.lembreteWhats} {at.lembrado ? '✓' : ''}
          </a>
        ) : null}
      </div>

      {aberto ? (
        <form className={`${s.formLinha} mt-3`} onSubmit={receber}>
          <span className={s.rotulo}>{t.receber}</span>
          <span className={s.jeitos}>
            {n.formas.map((f, i) => (
              <label key={f} className={s.radio}>
                <input
                  type="radio"
                  name="forma"
                  value={f}
                  defaultChecked={i === 0}
                  className="sr-only"
                />
                {nomeDaForma(f)}
              </label>
            ))}
          </span>
          <label className={`${s.formCampo} max-w-28`}>
            <span className={s.rotulo}>{t.desconto}</span>
            <input
              className={s.campo}
              name="desconto"
              inputMode="decimal"
              placeholder="0"
            />
          </label>
          <button type="submit" className={s.botaoCheio}>
            {t.atendidoEPago} · {reais(preco - at.sinal)}
          </button>
        </form>
      ) : at.pagamento ? (
        <p className={`${s.linhaFraca} mt-3`}>
          {t.pago} {reais(at.pagamento.valor)} (
          {nomeDaForma(at.pagamento.forma)}) {t.as} {at.pagamento.hora}
          {at.pagamento.desconto
            ? ` · ${t.desconto} ${reais(at.pagamento.desconto)}`
            : ''}
        </p>
      ) : null}

      {a.remarcando ? (
        <div className="mt-3">
          <p className={s.rotulo}>{t.vagasLivres}</p>
          <div className={`${s.acoes} mt-1.5`}>
            {vagas.length ? (
              vagas.map((v) => (
                <button
                  key={`${v.dia}${v.inicio}${v.recursoId}`}
                  type="button"
                  className={s.chip}
                  onClick={() => {
                    suite.mudar((x) => mudancas.remarcar(x, at.id, v))
                    a.alternarRemarcar()
                  }}
                >
                  {diaria
                    ? `${diaCurto(v.dia)}→${diaCurto(v.ate)}`
                    : `${diaCurto(v.dia)} ${v.inicio}`}{' '}
                  · {nomeDoRecurso(n, v.recursoId)}
                </button>
              ))
            ) : (
              <span className={s.vazio}>{t.semVagas}</span>
            )}
          </div>
        </div>
      ) : null}

      <label className={`${s.formCampo} mt-3`}>
        <span className={s.rotulo}>{t.observacao}</span>
        <input
          key={at.id}
          className={s.campo}
          defaultValue={at.observacao}
          placeholder={t.observacaoDoAtendimento}
          onBlur={(e) =>
            e.target.value !== at.observacao &&
            suite.mudar((x) =>
              mudancas.observacaoDoAtendimento(x, at.id, e.target.value),
            )
          }
        />
      </label>
      <p className={`${s.linhaFraca} mt-2`}>
        {r.servico}: {servico?.descricao}
        {servico?.observacao ? ` · ⚠️ ${servico.observacao}` : ''}
      </p>
    </section>
  )
}

function Bloquear({ suite, t, fechar }: Comum & { fechar: () => void }) {
  const n = suite.negocio
  const doDia = n.bloqueios.filter((b) => b.dia === suite.dia)
  const bloquear = (evento: React.FormEvent<HTMLFormElement>) => {
    const { texto } = lerFormulario(evento)
    if (texto('fim') <= texto('inicio')) return
    suite.mudar((x) =>
      mudancas.bloquear(x, {
        recursoId: texto('recurso') || null,
        dia: suite.dia,
        inicio: texto('inicio'),
        fim: texto('fim'),
        motivo: texto('motivo') || t.bloqueado,
      }),
    )
    fechar()
  }
  return (
    <form className={s.marcar} onSubmit={bloquear}>
      <p className={s.secaoTitulo}>
        {t.bloquear} · {diaCurto(suite.dia)}
      </p>
      <div className={s.formLinha}>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{t.quem}</span>
          <select className={s.campo} name="recurso">
            <option value="">{t.todaAAgenda}</option>
            {recursos(n).map((x) => (
              <option key={x.id} value={x.id}>
                {x.nome}
              </option>
            ))}
          </select>
        </label>
        <label className={`${s.formCampo} max-w-32`}>
          <span className={s.rotulo}>{t.de}</span>
          <input
            className={s.campo}
            type="time"
            name="inicio"
            defaultValue="12:00"
          />
        </label>
        <label className={`${s.formCampo} max-w-32`}>
          <span className={s.rotulo}>{t.ate}</span>
          <input
            className={s.campo}
            type="time"
            name="fim"
            defaultValue="13:00"
          />
        </label>
        <label className={s.formCampo}>
          <span className={s.rotulo}>{t.motivo}</span>
          <input className={s.campo} name="motivo" placeholder={t.motivoDica} />
        </label>
        <button type="submit" className={s.botaoCheio}>
          {t.bloquear}
        </button>
      </div>
      {doDia.length ? (
        <ul className={`${s.lista} mt-3`}>
          {doDia.map((b) => (
            <li key={b.id} className={s.linha}>
              <span>
                {b.inicio}–{b.fim} ·{' '}
                {b.recursoId ? nomeDoRecurso(n, b.recursoId) : t.todaAAgenda} ·{' '}
                {b.motivo}
              </span>
              <button
                type="button"
                className={s.botaoVidro}
                onClick={() =>
                  suite.mudar((x) => mudancas.desbloquear(x, b.id))
                }
              >
                {t.liberar}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  )
}

function ListaDeEspera({
  suite,
  t,
  atendente,
}: Comum & { atendente: ModuloProps['atendente'] }) {
  const n = suite.negocio
  const lista = n.espera.filter((e) => e.dia >= hojeISO())
  if (!lista.length) return null
  return (
    <section className={s.secao}>
      <h3 className={s.secaoTitulo}>{t.listaDeEspera}</h3>
      <ul className={s.lista}>
        {lista.map((e) => {
          const c = porId(n.clientes, e.clienteId)
          const servico = porId(n.servicos, e.servicoId)
          const vaga = servico
            ? vagasLivres(n, servico.id, {
                aPartirDe: e.dia,
                depoisDe: e.deHora || undefined,
                dias: 3,
                quantas: 1,
                noites: 2,
              })[0]
            : undefined
          return (
            <li key={e.id} className={s.linha}>
              <span className="min-w-0">
                <span className="block">
                  {c?.nome} · {servico?.nome}
                </span>
                <span className={s.linhaFraca}>
                  {diaFalado(e.dia)}
                  {e.deHora ? ` · ${e.deHora}–${e.ateHora}` : ''}
                  {e.avisado ? ` · ${t.jaAvisado}` : ''}
                  {vaga
                    ? ` · ${t.vagaAchada}: ${diaCurto(vaga.dia)} ${n.agenda.modo === 'diaria' ? '' : vaga.inicio}`
                    : ` · ${t.semVagaAinda}`}
                </span>
              </span>
              <span className={s.acoes}>
                {vaga && c && !e.avisado ? (
                  <button
                    type="button"
                    className={s.botaoVidro}
                    onClick={() => {
                      atendente.enviar(
                        'livre',
                        [c.id],
                        `abriu uma vaga de ${servico?.nome} ${diaFalado(vaga.dia)}${n.agenda.modo === 'diaria' ? '' : ` às ${vaga.inicio}`}. Quer que eu reserve para você?`,
                      )
                      suite.mudar((x) => mudancas.avisarEspera(x, e.id))
                    }}
                  >
                    {t.oferecerVaga}
                  </button>
                ) : null}
                <button
                  type="button"
                  className={s.botaoVidro}
                  onClick={() =>
                    suite.mudar((x) => mudancas.tirarEspera(x, e.id))
                  }
                >
                  {t.tirar}
                </button>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
