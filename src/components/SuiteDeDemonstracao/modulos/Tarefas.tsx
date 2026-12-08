import {
  Check,
  ChevronDown,
  LayoutGrid,
  List,
  Plus,
  Trash2,
  X,
} from 'lucide-react'
import { useTarefasDaSuite } from '@/hooks/useModulosDaSuite'
import { hojeISO, mudancas, porId, tarefasDoDia } from '@/utils/suite'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

// Só JSX: as tarefas do dia (as suas e as que a suíte cria sozinha: repor
// estoque, dar parabéns, a agenda), em lista ou em cards, com etapas e festa.
export function Tarefas({ suite, t, irPara }: ModuloProps) {
  const x = useTarefasDaSuite(suite)
  const n = suite.negocio
  const dia = suite.dia
  const todas = tarefasDoDia(n, dia)
  const abertas = todas.filter((a) => !a.feita)
  const feitas = todas.filter((a) => a.feita)

  const concluir = (id: string, origem: string, alvo: string) => {
    if (origem === 'sua')
      x.comemorarE(id, () =>
        suite.mudar((m) => mudancas.alternarTarefa(m, alvo)),
      )
    else if (origem === 'agenda') irPara('agenda')
    else if (origem === 'estoque') irPara('catalogo')
    else if (origem === 'aniversario')
      x.comemorarE(id, () =>
        suite.mudar((m) => mudancas.parabens(m, alvo, dia)),
      )
  }

  const cartao = (a: (typeof todas)[number]) => {
    const festa = x.comemorando === a.id
    const aberta = x.abertas.includes(a.id)
    const feitasEtapas = a.etapas.filter((e) => e.feita).length
    return (
      <li
        key={a.id}
        className={s.tarefa({ jeito: x.jeito, feita: a.feita || festa })}
      >
        <button
          type="button"
          className={s.tique({ feita: a.feita || festa })}
          aria-label={a.feita ? t.desfazer : t.feito}
          title={a.feita ? t.desfazer : t.feito}
          onClick={() =>
            a.feita && a.origem === 'sua'
              ? suite.mudar((m) => mudancas.alternarTarefa(m, a.alvo))
              : concluir(a.id, a.origem, a.alvo)
          }
        >
          <Check className="size-3.5" aria-hidden="true" />
        </button>
        <span
          className={s.tarefaTexto({ jeito: x.jeito, feita: a.feita || festa })}
        >
          <span className="block">{a.texto}</span>
          <span className={s.linhaFraca}>
            {[
              a.detalhe,
              a.responsavelId
                ? porId(n.profissionais, a.responsavelId)?.nome
                : '',
              a.etapas.length
                ? `${feitasEtapas}/${a.etapas.length} ${t.etapas}`
                : '',
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </span>
        <span className={s.acoes}>
          {a.prioridade === 'alta' && !a.feita ? (
            <span className={s.selo({ tom: 'alerta' })}>{t.urgente}</span>
          ) : null}
          {a.origem !== 'sua' ? (
            <span className={s.selo({ tom: 'bot' })}>
              {t[`origem_${a.origem}`]}
            </span>
          ) : null}
          {a.etapas.length ? (
            <button
              type="button"
              className={s.iconeBotao}
              aria-expanded={aberta}
              aria-label={t.etapas}
              onClick={() => x.alternarAberta(a.id)}
            >
              <ChevronDown
                className={`size-4 transition-transform ${aberta ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          ) : null}
          {a.origem === 'sua' ? (
            <button
              type="button"
              className={s.iconeBotao}
              aria-label={t.apagar}
              title={t.apagar}
              onClick={() =>
                suite.mudar((m) => mudancas.apagarTarefa(m, a.alvo))
              }
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </span>
        {aberta && a.etapas.length ? (
          <ul className={s.etapas}>
            {a.etapas.map((e) => (
              <li key={e.id} className={s.etapa}>
                <button
                  type="button"
                  className={s.tique({ feita: e.feita })}
                  aria-label={e.texto}
                  onClick={() =>
                    suite.mudar((m) => mudancas.alternarEtapa(m, a.alvo, e.id))
                  }
                >
                  <Check className="size-3" aria-hidden="true" />
                </button>
                <span className={e.feita ? 'line-through' : ''}>{e.texto}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </li>
    )
  }

  return (
    <>
      {x.comemorando ? <p className={s.festa}>{t.festa}</p> : null}
      <form className={s.marcar} onSubmit={x.criar}>
        <p className={s.secaoTitulo}>{t.novaTarefa}</p>
        <div className={s.formLinha}>
          <label className={`${s.formCampo} min-w-[14rem] flex-[2]`}>
            <span className={s.rotulo}>{t.oQueFazer}</span>
            <input
              name="texto"
              required
              maxLength={120}
              className={s.campo}
              placeholder={t.oQueFazerDica}
            />
          </label>
          <label className={s.formCampo}>
            <span className={s.rotulo}>{t.dia}</span>
            <input
              name="dia"
              type="date"
              defaultValue={dia}
              className={s.campo}
            />
          </label>
          <label className={`${s.formCampo} min-w-[6rem] flex-none`}>
            <span className={s.rotulo}>{t.ate}</span>
            <input name="hora" type="time" className={s.campo} />
          </label>
          <label className={s.formCampo}>
            <span className={s.rotulo}>{t.quem}</span>
            <select name="responsavel" className={s.campo} defaultValue="">
              <option value="">{t.ninguem}</option>
              {n.profissionais.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome}
                </option>
              ))}
            </select>
          </label>
          <label className={s.formCampo}>
            <span className={s.rotulo}>{n.rotulos.cliente}</span>
            <select name="cliente" className={s.campo} defaultValue="">
              <option value="">—</option>
              {n.clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </label>
          <label className={`${s.radio} flex-none`}>
            <input
              type="checkbox"
              name="prioridade"
              value="alta"
              className="sr-only"
            />
            {t.urgente}
          </label>
        </div>
        <div className={`${s.formLinha} mt-3`}>
          <label className={s.formCampo}>
            <span className={s.rotulo}>{t.etapas}</span>
            <input
              className={s.campo}
              placeholder={t.etapaDica}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return
                e.preventDefault()
                x.adicionarEtapa(e.currentTarget.value)
                e.currentTarget.value = ''
              }}
            />
          </label>
          <button type="submit" className={s.botaoCheio}>
            <Plus className="size-4" aria-hidden="true" />
            {t.criarTarefa}
          </button>
        </div>
        {x.etapasNovas.length ? (
          <ol className={`${s.gostos} mt-2 list-none p-0`}>
            {x.etapasNovas.map((e, i) => (
              <li key={e} className={s.gosto}>
                {i + 1}. {e}
                <button
                  type="button"
                  className={s.focoTirar}
                  aria-label={t.tirar}
                  onClick={() => x.tirarEtapa(i)}
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        ) : null}
      </form>

      <div className={s.tarefasTopo}>
        <div className={s.navDia}>
          <input
            type="date"
            className={`${s.campoSolto} w-auto px-3 py-2 text-sm`}
            value={dia}
            onChange={(e) =>
              e.target.value && suite.escolherDia(e.target.value)
            }
            aria-label={t.escolherDia}
          />
          {dia !== hojeISO() ? (
            <button
              type="button"
              className={s.botaoVidro}
              onClick={() => suite.escolherDia(hojeISO())}
            >
              {t.irParaHoje}
            </button>
          ) : null}
        </div>
        <div className={`${s.jeitos} ml-auto`}>
          <button
            type="button"
            className={s.jeito({ ativo: x.jeito === 'lista' })}
            onClick={() => x.escolherJeito('lista')}
          >
            <List className="size-3.5" aria-hidden="true" />
            {t.lista}
          </button>
          <button
            type="button"
            className={s.jeito({ ativo: x.jeito === 'cards' })}
            onClick={() => x.escolherJeito('cards')}
          >
            <LayoutGrid className="size-3.5" aria-hidden="true" />
            {t.cards}
          </button>
        </div>
      </div>

      <section className={s.secao}>
        <h3 className={s.secaoTitulo}>
          {t.aFazer} · {abertas.length}
        </h3>
        {abertas.length ? (
          <ul className={s.tarefas({ jeito: x.jeito })}>
            {abertas.map(cartao)}
          </ul>
        ) : (
          <p className={s.vazio}>{t.semTarefas}</p>
        )}
      </section>
      {feitas.length ? (
        <section className={s.secao}>
          <h3 className={s.secaoTitulo}>
            {t.feitas} · {feitas.length}
          </h3>
          <ul className={s.tarefas({ jeito: x.jeito })}>
            {feitas.map(cartao)}
          </ul>
        </section>
      ) : null}
    </>
  )
}
