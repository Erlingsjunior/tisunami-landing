import {
  Bell,
  Cake,
  Hourglass,
  Megaphone,
  PackageX,
  UserX,
  Wallet,
} from 'lucide-react'
import { publicoDe } from '@/utils/atendenteDaSuite'
import {
  atendimentosDoDia,
  caixaDoDia,
  diaCurto,
  diasParaAniversario,
  equipeDoDia,
  estoqueBaixo,
  hojeISO,
  precoDoAtendimento,
  promocoesDoDia,
  reais,
  somaDias,
  tarefasDoDia,
} from '@/utils/suite'
import { suiteStyles as s } from '../SuiteDeDemonstracao.styles'
import type { ModuloProps } from './tipos'

const ativos = ['marcado', 'confirmado', 'atendido']

// Só JSX: o dia do negócio num olhar e o plano do atendente, com um botão
// para cada coisa que ele pode resolver sozinho.
export function Inicio({ suite, t, atendente, irPara }: ModuloProps) {
  const n = suite.negocio
  const r = n.rotulos
  const hoje = hojeISO()
  const doDia = atendimentosDoDia(n, hoje).filter((a) =>
    ativos.includes(a.situacao),
  )
  const caixa = caixaDoDia(n, hoje)
  const aReceber = doDia
    .filter((a) => a.situacao !== 'atendido')
    .reduce((soma, a) => soma + precoDoAtendimento(n, a), 0)
  const tarefas = tarefasDoDia(n, hoje).filter(
    (x) => !x.feita && x.origem !== 'agenda',
  )
  const niver = n.clientes.filter((c) => diasParaAniversario(c, hoje) === 0)
  const lembretes = publicoDe(n, 'lembrete', hoje)
  const sumidos = publicoDe(n, 'volta', hoje)
  const promocoes = promocoesDoDia(n, hoje)
  const baixo = n.produtos.filter(estoqueBaixo)
  const espera = n.espera.filter((e) => !e.avisado && e.dia >= hoje)
  const fora = equipeDoDia(n, hoje).filter(
    (e) => !e.escala.trabalha && e.escala.motivo !== 'naoTrabalha',
  )

  const plano = [
    niver.length && {
      icone: Cake,
      texto: `${t.planoNiver} ${niver.map((c) => c.nome).join(', ')}`,
      detalhe: niver
        .map((c) => c.presente)
        .filter(Boolean)
        .join(' · '),
      botao: t.planoNiverBotao,
      fazer: () => atendente.enviar('parabens', 'todos'),
    },
    lembretes.length && {
      icone: Bell,
      texto: `${lembretes.length} ${t.planoLembretes}`,
      detalhe: lembretes
        .map((c) => c.nome)
        .slice(0, 4)
        .join(', '),
      botao: t.planoLembretesBotao,
      fazer: () => atendente.enviar('lembrete', 'todos'),
    },
    promocoes.length && {
      icone: Megaphone,
      texto: `${promocoes.length} ${t.planoPromocoes}`,
      detalhe: promocoes.map((p) => p.item.nome).join(', '),
      botao: t.planoPromocoesBotao,
      fazer: () => atendente.enviar('promocao', 'todos'),
    },
    sumidos.length && {
      icone: UserX,
      texto: `${sumidos.length} ${r.clientes} ${t.planoSumidos}`,
      detalhe: sumidos.map((c) => c.nome).join(', '),
      botao: t.planoSumidosBotao,
      fazer: () => atendente.enviar('volta', 'todos'),
    },
    espera.length && {
      icone: Hourglass,
      texto: `${espera.length} ${t.planoEspera}`,
      detalhe: '',
      botao: t.verNaAgenda,
      fazer: () => irPara('agenda'),
    },
    baixo.length && {
      icone: PackageX,
      texto: `${t.planoEstoque} ${baixo.map((p) => p.nome).join(', ')}`,
      detalhe: '',
      botao: t.verCatalogo,
      fazer: () => irPara('catalogo'),
    },
    !caixa.caixa && {
      icone: Wallet,
      texto: t.planoCaixa,
      detalhe: '',
      botao: t.abrirCaixa,
      fazer: () => irPara('caixa'),
    },
  ].filter(Boolean) as {
    icone: typeof Bell
    texto: string
    detalhe: string
    botao: string
    fazer: () => void
  }[]

  const semana = Array.from({ length: 7 }, (_, i) => {
    const dia = somaDias(hoje, i)
    return {
      dia,
      quantos: n.atendimentos.filter(
        (a) =>
          ativos.includes(a.situacao) &&
          (a.dia === dia ||
            (n.agenda.modo === 'diaria' && a.dia < dia && dia < a.ate)),
      ).length,
    }
  })
  const passados = Array.from({ length: 7 }, (_, i) => {
    const dia = somaDias(hoje, i - 6)
    return { dia, valor: caixaDoDia(n, dia).entradas }
  })
  const maiorSemana = Math.max(1, ...semana.map((d) => d.quantos))
  const maiorValor = Math.max(1, ...passados.map((d) => d.valor))

  return (
    <>
      <div className={s.grade}>
        <div className={s.cartao}>
          <p className={s.rotulo}>
            {r.atendimentos} {t.hoje}
          </p>
          <p className={s.numero}>{doDia.length}</p>
          <p className={s.linhaFraca}>
            {doDia.filter((a) => a.origem === 'bot').length} {t.peloAtendente}
          </p>
        </div>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.entrouHoje}</p>
          <p className={s.numero}>{reais(caixa.entradas)}</p>
          <p className={s.linhaFraca}>
            {t.ticketMedio} {reais(caixa.ticketMedio)}
          </p>
        </div>
        <div className={s.cartao}>
          <p className={s.rotulo}>{t.aReceber}</p>
          <p className={s.numero}>{reais(aReceber)}</p>
          <p className={s.linhaFraca}>{t.aReceberDica}</p>
        </div>
        <button
          type="button"
          className={s.cartaoBotao}
          onClick={() => irPara('tarefas')}
        >
          <p className={s.rotulo}>{t.tarefasAbertas}</p>
          <p className={s.numero}>{tarefas.length}</p>
          <p className={s.linhaFraca}>
            {tarefas.filter((x) => x.prioridade === 'alta').length} {t.urgentes}
          </p>
        </button>
      </div>

      <section className={s.secao}>
        <h3 className={s.secaoTitulo}>{t.planoTitulo}</h3>
        {plano.length ? (
          <ul className={s.lista}>
            {plano.map((item) => (
              <li key={item.texto} className={s.linha}>
                <span className="flex min-w-0 flex-1 items-start gap-3">
                  <item.icone
                    className="mt-0.5 size-4 shrink-0 text-onda"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block">{item.texto}</span>
                    {item.detalhe ? (
                      <span className={s.linhaFraca}>{item.detalhe}</span>
                    ) : null}
                  </span>
                </span>
                <button
                  type="button"
                  className={s.botaoVidro}
                  onClick={item.fazer}
                >
                  {item.botao}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.vazio}>{t.planoVazio}</p>
        )}
        {fora.length ? (
          <p className={`${s.linhaFraca} mt-3`}>
            {t.foraHoje}{' '}
            {fora
              .map(
                (e) =>
                  `${e.profissional.nome} (${e.escala.trabalha ? '' : t[`motivo_${e.escala.motivo}`]})`,
              )
              .join(', ')}
          </p>
        ) : null}
      </section>

      <div className={`${s.secao} grid gap-6 lg:grid-cols-2`}>
        <section>
          <h3 className={s.secaoTitulo}>{t.proximos7}</h3>
          <div className={s.barras}>
            {semana.map((d) => (
              <span key={d.dia} className={s.barraColuna}>
                <span className={s.barraValor}>{d.quantos}</span>
                <span
                  className={s.barra}
                  style={{ height: `${(d.quantos / maiorSemana) * 100}%` }}
                />
                <span className={s.barraDia}>
                  {diaCurto(d.dia).slice(0, 3)}
                </span>
              </span>
            ))}
          </div>
        </section>
        <section>
          <h3 className={s.secaoTitulo}>{t.ultimos7}</h3>
          <div className={s.barras}>
            {passados.map((d) => (
              <span
                key={d.dia}
                className={s.barraColuna}
                title={reais(d.valor)}
              >
                <span className={s.barraValor}>
                  {d.valor ? Math.round(d.valor) : ''}
                </span>
                <span
                  className={s.barra}
                  style={{ height: `${(d.valor / maiorValor) * 100}%` }}
                />
                <span className={s.barraDia}>
                  {diaCurto(d.dia).slice(0, 3)}
                </span>
              </span>
            ))}
          </div>
        </section>
      </div>

      <section className={s.secao}>
        <div className={s.apresentacao}>
          <strong className="text-espuma">{t.oBotSabe}</strong>{' '}
          {t.oBotSabeTexto}
        </div>
      </section>
    </>
  )
}
