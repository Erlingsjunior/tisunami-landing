import type { NegocioDeExemplo } from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao.types'

/**
 * As regras da Suíte de exemplo, sem tela: datas, quem trabalha em cada dia,
 * horários livres, caixa, ficha do cliente e as mudanças (cada uma devolve o
 * negócio novo). A tela e o atendente usam as mesmas contas: o que a pessoa vê
 * é o que o atendente sabe.
 */

export type Negocio = NegocioDeExemplo
export type Profissional = Negocio['profissionais'][number]
export type Servico = Negocio['servicos'][number]
export type Produto = Negocio['produtos'][number]
export type Cliente = Negocio['clientes'][number]
export type Atendimento = Negocio['atendimentos'][number]
export type Bloqueio = Negocio['bloqueios'][number]
export type Tarefa = Negocio['tarefas'][number]
export type Venda = Negocio['vendas'][number]
export type Lancamento = Negocio['lancamentos'][number]
export type Caixa = Negocio['caixas'][number]
export type Ausencia = Profissional['ausencias'][number]
export type Lugar = Negocio['lugares'][number]
export type Espera = Negocio['espera'][number]
export type FormaDePagamento = Venda['forma']
export type Situacao = Atendimento['situacao']

export const FORMAS: FormaDePagamento[] = ['pix', 'cartao', 'dinheiro']
/** a agenda anda de 15 em 15 minutos */
export const PASSO = 15

// ── datas e horas ──────────────────────────────────────────────────────

const doisDigitos = (n: number) => String(n).padStart(2, '0')

export const paraISO = (data: Date) =>
  `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`

export const hojeISO = () => paraISO(new Date())

const deISO = (dia: string) => {
  const [a, m, d] = dia.split('-').map(Number)
  return new Date(a ?? 2026, (m ?? 1) - 1, d ?? 1, 12)
}

export const somaDias = (dia: string, dias: number) => {
  const data = deISO(dia)
  data.setDate(data.getDate() + dias)
  return paraISO(data)
}

export const diasEntre = (de: string, ate: string) =>
  Math.round((deISO(ate).getTime() - deISO(de).getTime()) / 86400000)

export const diaDaSemana = (dia: string) => deISO(dia).getDay()

const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
export const NOMES_DA_SEMANA = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
]

/** "seg, 08/12" */
export const diaCurto = (dia: string) => {
  const [, m, d] = dia.split('-')
  return `${SEMANA[diaDaSemana(dia)]}, ${d}/${m}`
}

/** "hoje", "amanhã", "ontem" ou "seg, 08/12" */
export const diaFalado = (dia: string, hoje = hojeISO()) => {
  const diferenca = diasEntre(hoje, dia)
  if (diferenca === 0) return 'hoje'
  if (diferenca === 1) return 'amanhã'
  if (diferenca === -1) return 'ontem'
  return diaCurto(dia)
}

export const minutos = (hora: string) => {
  const [h, m] = hora.split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0)
}
export const hora = (total: number) =>
  `${doisDigitos(Math.floor(total / 60))}:${doisDigitos(total % 60)}`

export const horaAgora = () => {
  const agora = new Date()
  return hora(agora.getHours() * 60 + agora.getMinutes())
}

/** Os horários da agenda do dia, de PASSO em PASSO, do abrir ao fechar. */
export const horariosDoDia = (n: Negocio) => {
  const lista: string[] = []
  for (let m = minutos(n.abre); m < minutos(n.fecha); m += PASSO)
    lista.push(hora(m))
  return lista
}

export const reais = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/** O preço que vale no dia: o da promoção, se houver e ainda estiver no prazo. */
export const precoAtual = (
  item: { preco: number; promocao: number; promocaoAte: string },
  dia = hojeISO(),
) =>
  item.promocao > 0 && (!item.promocaoAte || dia <= item.promocaoAte)
    ? item.promocao
    : item.preco

export const emPromocao = (
  item: { preco: number; promocao: number; promocaoAte: string },
  dia = hojeISO(),
) => precoAtual(item, dia) < item.preco

/** Tudo o que está em promoção hoje: serviços e produtos. */
export const promocoesDoDia = (n: Negocio, dia = hojeISO()) => [
  ...n.servicos
    .filter((s) => s.ativo && emPromocao(s, dia))
    .map((s) => ({ tipo: 'servico' as const, item: s })),
  ...n.produtos
    .filter((p) => p.ativo && p.estoque > 0 && emPromocao(p, dia))
    .map((p) => ({ tipo: 'produto' as const, item: p })),
]

const CORES = [
  '#8fb8ff',
  '#ffb38f',
  '#b8ff8f',
  '#ff8fd0',
  '#ffe08f',
  '#8fffe8',
  '#c79bff',
  '#ff9b9b',
]
/** Cada cliente com a sua cor nas conversas (sempre a mesma). */
export const corDe = (id: string) => {
  let soma = 0
  for (const letra of id) soma = (soma * 31 + letra.charCodeAt(0)) >>> 0
  return CORES[soma % CORES.length] ?? CORES[0]
}
export const iniciais = (nome: string) =>
  nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
export const primeiroNome = (nome: string) =>
  nome.trim().split(/\s+/)[0] ?? nome

export const novoId = () => Math.random().toString(36).slice(2, 10)

export const porId = <T extends { id: string }>(lista: T[], qual: string) =>
  lista.find((item) => item.id === qual)

const simples = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

/** Estoque no fim: só vale para quem definiu um mínimo (sem mínimo, não controla). */
export const estoqueBaixo = (p: {
  ativo: boolean
  estoque: number
  minimo: number
}) => p.ativo && p.minimo > 0 && p.estoque <= p.minimo

export const contem = (texto: string, busca: string) =>
  simples(texto).includes(simples(busca))

/** Só os números, com 55 na frente: para abrir o WhatsApp. */
export const linkDoWhatsapp = (telefone: string, texto: string) => {
  const numeros = telefone.replace(/\D/g, '')
  if (numeros.length < 10) return ''
  const comPais = numeros.startsWith('55') ? numeros : `55${numeros}`
  return `https://wa.me/${comPais}?text=${encodeURIComponent(texto)}`
}

// ── o exemplo anda com o calendário ────────────────────────────────────

/** Aberto noutro dia, o exemplo inteiro anda junto: "hoje" continua hoje. */
export function trazerParaHoje(n: Negocio, hoje = hojeISO()): Negocio {
  const dias = diasEntre(n.base, hoje)
  if (!dias) return n
  const anda = (dia: string) => somaDias(dia, dias)
  return {
    ...n,
    base: hoje,
    profissionais: n.profissionais.map((p) => ({
      ...p,
      ausencias: p.ausencias.map((a) => ({
        ...a,
        de: anda(a.de),
        ate: anda(a.ate),
      })),
    })),
    clientes: n.clientes.map((c) => ({
      ...c,
      desde: anda(c.desde),
      aprendido: c.aprendido.map((a) => ({ ...a, dia: anda(a.dia) })),
    })),
    atendimentos: n.atendimentos.map((a) => ({
      ...a,
      dia: anda(a.dia),
      ate: anda(a.ate),
    })),
    servicos: n.servicos.map((s) => ({
      ...s,
      promocaoAte: s.promocaoAte && anda(s.promocaoAte),
    })),
    produtos: n.produtos.map((p) => ({
      ...p,
      promocaoAte: p.promocaoAte && anda(p.promocaoAte),
    })),
    espera: n.espera.map((e) => ({ ...e, dia: anda(e.dia) })),
    bloqueios: n.bloqueios.map((b) => ({ ...b, dia: anda(b.dia) })),
    tarefas: n.tarefas.map((t) => ({ ...t, dia: anda(t.dia) })),
    vendas: n.vendas.map((v) => ({ ...v, dia: anda(v.dia) })),
    lancamentos: n.lancamentos.map((l) => ({ ...l, dia: anda(l.dia) })),
    caixas: n.caixas.map((c) => ({ ...c, dia: anda(c.dia) })),
  }
}

// ── equipe: quem trabalha em cada dia ──────────────────────────────────

export type Escala =
  | {
      trabalha: true
      inicio: string
      fim: string
      almoco: Profissional['almoco']
    }
  | {
      trabalha: false
      motivo: 'folga' | 'ferias' | 'atestado' | 'naoTrabalha' | 'inativo'
      ausencia?: Ausencia
    }

export function escalaDoDia(p: Profissional, dia: string): Escala {
  if (!p.ativo) return { trabalha: false, motivo: 'inativo' }
  const ausencia = p.ausencias.find((a) => a.de <= dia && dia <= a.ate)
  if (ausencia) return { trabalha: false, motivo: ausencia.tipo, ausencia }
  const turno = p.jornada[diaDaSemana(dia)]
  if (!turno) return { trabalha: false, motivo: 'naoTrabalha' }
  return { trabalha: true, ...turno, almoco: p.almoco }
}

export const equipeDoDia = (n: Negocio, dia: string) =>
  n.profissionais
    .map((p) => ({ profissional: p, escala: escalaDoDia(p, dia) }))
    .filter((e) => e.profissional.ativo)

export const quemFaz = (n: Negocio, servico: Servico) =>
  n.profissionais.filter(
    (p) =>
      p.ativo &&
      (!servico.profissionais.length || servico.profissionais.includes(p.id)),
  )

// ── agenda: ocupado e livre ────────────────────────────────────────────

const ocupa = (a: Atendimento) =>
  a.situacao !== 'cancelado' && a.situacao !== 'faltou'

/** Quanto custa: por hora é o preço do serviço; na diária, por noite (o lugar pode ter preço próprio). */
export function precoDoAtendimento(n: Negocio, a: Atendimento) {
  const s = porId(n.servicos, a.servicoId)
  const servico = s ? precoAtual(s, a.dia) : 0
  // aula em turma: cada pessoa paga a sua
  if (porId(n.lugares, a.recursoId)?.compartilhado) return servico * a.pessoas
  if (n.agenda.modo !== 'diaria') return servico
  const lugar = porId(n.lugares, a.recursoId)?.preco ?? 0
  return (lugar || servico) * Math.max(1, diasEntre(a.dia, a.ate))
}

export const fimDoAtendimento = (n: Negocio, a: Atendimento) =>
  hora(minutos(a.inicio) + (porId(n.servicos, a.servicoId)?.duracao ?? 30))

export const atendimentosDoDia = (n: Negocio, dia: string) =>
  n.atendimentos
    .filter((a) => a.dia === dia)
    .sort((a, b) => a.inicio.localeCompare(b.inicio))

export const bloqueiosDoDia = (n: Negocio, dia: string, recursoId: string) =>
  n.bloqueios.filter(
    (b) => b.dia === dia && (b.recursoId === null || b.recursoId === recursoId),
  )

/** O que a agenda reserva: a equipe ou os lugares (quartos, mesas, carros). */
export const recursos = (n: Negocio) =>
  n.agenda.reserva === 'lugares'
    ? n.lugares.filter((l) => l.ativo).map((l) => ({ id: l.id, nome: l.nome }))
    : n.profissionais
        .filter((p) => p.ativo)
        .map((p) => ({ id: p.id, nome: p.nome }))

export const nomeDoRecurso = (n: Negocio, qual: string) =>
  (porId(n.profissionais, qual) ?? porId(n.lugares, qual))?.nome ?? ''

/** Nas diárias: o lugar está livre de "dia" até "ate" (a saída não conta)? */
function motivoOcupadoNaDiaria(
  n: Negocio,
  lugarId: string,
  dia: string,
  ate: string,
  pessoas: number,
  ignorar?: string,
) {
  const lugar = porId(n.lugares, lugarId)
  if (!lugar || !lugar.ativo) return 'indisponível'
  if (pessoas > lugar.capacidade) return `cabe até ${lugar.capacidade}`
  if (ate <= dia) return 'datas'
  const outra = n.atendimentos.find(
    (a) =>
      a.id !== ignorar &&
      a.recursoId === lugarId &&
      ocupa(a) &&
      a.dia < ate &&
      dia < a.ate,
  )
  if (outra) return 'ocupado'
  const bloqueio = n.bloqueios.find(
    (b) =>
      (b.recursoId === null || b.recursoId === lugarId) &&
      b.dia >= dia &&
      b.dia < ate,
  )
  return bloqueio ? bloqueio.motivo || 'bloqueado' : null
}

const cruza = (a0: number, a1: number, b0: number, b1: number) =>
  a0 < b1 && b0 < a1

/** Por que o horário não serve (ou null, se está livre). */
export function motivoOcupado(
  n: Negocio,
  dia: string,
  recursoId: string,
  inicio: string,
  duracao: number,
  ignorar?: string,
  pessoas = 1,
): string | null {
  const i = minutos(inicio)
  const f = i + duracao
  const p = porId(n.profissionais, recursoId)
  if (p) {
    const escala = escalaDoDia(p, dia)
    if (!escala.trabalha) return escala.motivo
    if (i < minutos(escala.inicio) || f > minutos(escala.fim))
      return 'fora do horário'
    if (
      escala.almoco &&
      cruza(i, f, minutos(escala.almoco.inicio), minutos(escala.almoco.fim))
    )
      return 'almoço'
  } else {
    // um lugar (mesa, sala, carro): segue o horário da casa e a lotação
    const lugar = porId(n.lugares, recursoId)
    if (!lugar || !lugar.ativo) return 'indisponível'
    if (pessoas > lugar.capacidade) return `cabe até ${lugar.capacidade}`
    if (i < minutos(n.abre) || f > minutos(n.fecha)) return 'fora do horário'
    if (lugar.compartilhado) {
      // turma: cabe enquanto a soma das pessoas não passar da lotação
      const juntos = n.atendimentos
        .filter(
          (a) =>
            a.id !== ignorar &&
            a.dia === dia &&
            a.recursoId === recursoId &&
            ocupa(a) &&
            cruza(i, f, minutos(a.inicio), minutos(fimDoAtendimento(n, a))),
        )
        .reduce((s, a) => s + a.pessoas, 0)
      if (juntos + pessoas > lugar.capacidade) return 'lotado'
      const bloqueio = bloqueiosDoDia(n, dia, recursoId).find((b) =>
        cruza(i, f, minutos(b.inicio), minutos(b.fim)),
      )
      return bloqueio ? bloqueio.motivo || 'bloqueado' : null
    }
  }
  const bloqueio = bloqueiosDoDia(n, dia, recursoId).find((b) =>
    cruza(i, f, minutos(b.inicio), minutos(b.fim)),
  )
  if (bloqueio) return bloqueio.motivo || 'bloqueado'
  const outro = n.atendimentos.find(
    (a) =>
      a.id !== ignorar &&
      a.dia === dia &&
      a.recursoId === recursoId &&
      ocupa(a) &&
      cruza(i, f, minutos(a.inicio), minutos(fimDoAtendimento(n, a))),
  )
  if (outro) return 'ocupado'
  return null
}

export type Vaga = {
  dia: string
  inicio: string
  recursoId: string
  ate: string
}

/** Está livre? Serve para hora e para diária. */
export const livre = (
  n: Negocio,
  v: Vaga,
  servicoId: string,
  pessoas = 1,
  ignorar?: string,
) =>
  n.agenda.modo === 'diaria'
    ? !motivoOcupadoNaDiaria(n, v.recursoId, v.dia, v.ate, pessoas, ignorar)
    : !motivoOcupado(
        n,
        v.dia,
        v.recursoId,
        v.inicio,
        porId(n.servicos, servicoId)?.duracao ?? 30,
        ignorar,
        pessoas,
      )

/** Por que não dá (para mostrar na tela), ou null. */
export const porQueNao = (
  n: Negocio,
  v: Vaga,
  servicoId: string,
  pessoas = 1,
  ignorar?: string,
) =>
  n.agenda.modo === 'diaria'
    ? motivoOcupadoNaDiaria(n, v.recursoId, v.dia, v.ate, pessoas, ignorar)
    : motivoOcupado(
        n,
        v.dia,
        v.recursoId,
        v.inicio,
        porId(n.servicos, servicoId)?.duracao ?? 30,
        ignorar,
        pessoas,
      )

/**
 * Os próximos horários livres para um serviço, a partir de agora: um por
 * horário, com quem estiver livre (ou só com a pessoa pedida).
 */
export function vagasLivres(
  n: Negocio,
  servicoId: string,
  {
    aPartirDe = hojeISO(),
    depoisDe = horaAgora(),
    dias = 7,
    quantas = 4,
    recursoId,
    pessoas = 1,
    noites = 1,
  }: {
    aPartirDe?: string
    depoisDe?: string
    dias?: number
    quantas?: number
    recursoId?: string
    pessoas?: number
    noites?: number
  } = {},
): Vaga[] {
  const servico = porId(n.servicos, servicoId)
  if (!servico || !servico.ativo) return []
  const candidatos = (
    n.agenda.reserva === 'lugares'
      ? n.lugares.filter((l) => l.ativo && l.capacidade >= pessoas)
      : quemFaz(n, servico)
  ).filter((r) => !recursoId || r.id === recursoId)
  const vagas: Vaga[] = []
  const minimo = minutos(depoisDe) + n.regras.antecedencia
  for (let d = 0; d < dias && vagas.length < quantas; d++) {
    const dia = somaDias(aPartirDe, d)
    if (n.agenda.modo === 'diaria') {
      const ate = somaDias(dia, noites)
      const achado = candidatos.find((r) =>
        livre(
          n,
          { dia, ate, inicio: n.abre, recursoId: r.id },
          servicoId,
          pessoas,
        ),
      )
      if (achado) vagas.push({ dia, ate, inicio: n.abre, recursoId: achado.id })
      continue
    }
    for (const inicio of horariosDoDia(n)) {
      if (d === 0 && minutos(inicio) < minimo) continue
      // de meia em meia hora, para a lista não ficar comprida
      if (minutos(inicio) % 30) continue
      const achado = candidatos.find(
        (r) =>
          !motivoOcupado(
            n,
            dia,
            r.id,
            inicio,
            servico.duracao,
            undefined,
            pessoas,
          ),
      )
      if (achado) vagas.push({ dia, inicio, recursoId: achado.id, ate: dia })
      if (vagas.length >= quantas) break
    }
  }
  return vagas
}

// ── caixa ──────────────────────────────────────────────────────────────

export type LinhaDoCaixa = {
  id: string
  hora: string
  descricao: string
  valor: number
  forma: FormaDePagamento
  tipo: 'atendimento' | 'venda' | 'entrada' | 'saida'
}

export function caixaDoDia(n: Negocio, dia: string) {
  const linhas: LinhaDoCaixa[] = [
    ...n.atendimentos
      .filter((a) => a.dia === dia && a.pagamento)
      .map((a) => ({
        id: a.id,
        hora: a.pagamento?.hora ?? a.inicio,
        descricao: `${porId(n.servicos, a.servicoId)?.nome ?? 'Serviço'} · ${porId(n.clientes, a.clienteId)?.nome ?? ''}`,
        valor: a.pagamento?.valor ?? 0,
        forma: a.pagamento?.forma ?? 'pix',
        tipo: 'atendimento' as const,
      })),
    ...n.vendas
      .filter((v) => v.dia === dia)
      .map((v) => ({
        id: v.id,
        hora: v.hora,
        descricao: `${v.quantidade}× ${porId(n.produtos, v.produtoId)?.nome ?? 'Produto'}`,
        valor: v.valor * v.quantidade,
        forma: v.forma,
        tipo: 'venda' as const,
      })),
    ...n.lancamentos
      .filter((l) => l.dia === dia)
      .map((l) => ({
        id: l.id,
        hora: l.hora,
        descricao: l.descricao,
        valor: l.tipo === 'saida' ? -l.valor : l.valor,
        forma: l.forma,
        tipo: l.tipo,
      })),
  ].sort((a, b) => a.hora.localeCompare(b.hora))

  const porForma = Object.fromEntries(
    FORMAS.map((f) => [
      f,
      linhas.filter((l) => l.forma === f).reduce((s, l) => s + l.valor, 0),
    ]),
  ) as Record<FormaDePagamento, number>
  const entradas = linhas
    .filter((l) => l.valor > 0)
    .reduce((s, l) => s + l.valor, 0)
  const saidas = linhas
    .filter((l) => l.valor < 0)
    .reduce((s, l) => s - l.valor, 0)
  const atendidos = linhas.filter((l) => l.tipo === 'atendimento').length
  const caixa = n.caixas.find((c) => c.dia === dia) ?? null
  return {
    linhas,
    porForma,
    entradas,
    saidas,
    saldo: entradas - saidas,
    ticketMedio: atendidos
      ? linhas
          .filter((l) => l.tipo === 'atendimento')
          .reduce((s, l) => s + l.valor, 0) / atendidos
      : 0,
    caixa,
    /** o que deveria ter na gaveta: troco + tudo o que entrou e saiu em dinheiro */
    dinheiroEsperado: (caixa?.troco ?? 0) + porForma.dinheiro,
  }
}

// ── clientes ───────────────────────────────────────────────────────────

export function fichaDoCliente(
  n: Negocio,
  clienteId: string,
  hoje = hojeISO(),
) {
  const atendimentos = n.atendimentos
    .filter((a) => a.clienteId === clienteId)
    .sort((a, b) => (b.dia + b.inicio).localeCompare(a.dia + a.inicio))
  const feitos = atendimentos.filter((a) => a.situacao === 'atendido')
  const vendas = n.vendas.filter((v) => v.clienteId === clienteId)
  const contagem = new Map<string, number>()
  for (const v of vendas)
    contagem.set(v.produtoId, (contagem.get(v.produtoId) ?? 0) + v.quantidade)
  const maisComprados = [...contagem.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([produtoId, quantidade]) => ({
      produto: porId(n.produtos, produtoId),
      quantidade,
    }))
    .filter((p) => p.produto)
  const servicos = new Map<string, number>()
  for (const a of feitos)
    servicos.set(a.servicoId, (servicos.get(a.servicoId) ?? 0) + 1)
  const servicoPreferido = [...servicos.entries()].sort(
    (a, b) => b[1] - a[1],
  )[0]
  const ultima = feitos.find((a) => a.dia <= hoje)
  const proximo = [...atendimentos]
    .reverse()
    .find(
      (a) =>
        a.dia >= hoje &&
        (a.situacao === 'marcado' || a.situacao === 'confirmado'),
    )
  const gasto =
    feitos.reduce((s, a) => s + (a.pagamento?.valor ?? 0), 0) +
    vendas.reduce((s, v) => s + v.valor * v.quantidade, 0)
  return {
    atendimentos,
    vendas,
    maisComprados,
    servicoPreferido: servicoPreferido
      ? porId(n.servicos, servicoPreferido[0])
      : undefined,
    ultima,
    proximo,
    visitas: feitos.length,
    gasto,
    diasSemVir: ultima ? diasEntre(ultima.dia, hoje) : null,
    faltas: atendimentos.filter((a) => a.situacao === 'faltou').length,
  }
}

/** Dias até o próximo aniversário (0 = hoje), ou null sem data. */
export function diasParaAniversario(cliente: Cliente, hoje = hojeISO()) {
  if (!/^\d{2}-\d{2}$/.test(cliente.aniversario)) return null
  const ano = Number(hoje.slice(0, 4))
  let dia = `${ano}-${cliente.aniversario}`
  if (dia < hoje) dia = `${ano + 1}-${cliente.aniversario}`
  return diasEntre(hoje, dia)
}

/** Sem vir há mais de 30 dias e sem nada marcado: hora de chamar de volta. */
export const sumido = (n: Negocio, clienteId: string, hoje = hojeISO()) => {
  const f = fichaDoCliente(n, clienteId, hoje)
  return f.diasSemVir !== null && f.diasSemVir > 30 && !f.proximo
}

// ── equipe: números ────────────────────────────────────────────────────

export function numerosDaPessoa(
  n: Negocio,
  profissionalId: string,
  de: string,
  ate: string,
) {
  const p = porId(n.profissionais, profissionalId)
  const lista = n.atendimentos.filter(
    (a) => a.recursoId === profissionalId && a.dia >= de && a.dia <= ate,
  )
  const feitos = lista.filter((a) => a.situacao === 'atendido')
  const faturado = feitos.reduce((s, a) => s + (a.pagamento?.valor ?? 0), 0)
  return {
    marcados: lista.filter(
      (a) => a.situacao === 'marcado' || a.situacao === 'confirmado',
    ).length,
    feitos: feitos.length,
    faltas: lista.filter((a) => a.situacao === 'faltou').length,
    faturado,
    comissao: (faturado * (p?.comissao ?? 0)) / 100,
  }
}

// ── tarefas do dia (as da pessoa e as que a suíte cria sozinha) ─────────

export type TarefaDoDia = {
  id: string
  alvo: string
  origem: 'agenda' | 'estoque' | 'aniversario' | 'sua'
  feita: boolean
  texto: string
  detalhe: string
  prioridade: 'alta' | 'normal'
  etapas: Tarefa['etapas']
  responsavelId: string
}

export function tarefasDoDia(n: Negocio, dia: string): TarefaDoDia[] {
  const estoque = n.produtos.filter(estoqueBaixo).map((p) => ({
    id: `estoque-${p.id}`,
    alvo: p.id,
    origem: 'estoque' as const,
    feita: false,
    texto: `Repor ${p.nome}`,
    detalhe: `restam ${p.estoque}, o mínimo é ${p.minimo}`,
    prioridade: 'alta' as const,
    etapas: [],
    responsavelId: '',
  }))
  const aniversarios = n.clientes
    .filter((c) => diasParaAniversario(c, dia) === 0)
    .map((c) => ({
      id: `aniversario-${c.id}`,
      alvo: c.id,
      origem: 'aniversario' as const,
      feita: n.tarefas.some(
        (t) =>
          t.clienteId === c.id &&
          t.dia === dia &&
          t.texto.startsWith('Parabéns'),
      ),
      texto: `Dar parabéns a ${c.nome}`,
      detalhe: c.presente ? `presente: ${c.presente}` : 'aniversário hoje',
      prioridade: 'normal' as const,
      etapas: [],
      responsavelId: '',
    }))
  const agenda = atendimentosDoDia(n, dia)
    .filter((a) => a.situacao !== 'cancelado' && a.situacao !== 'faltou')
    .map((a) => ({
      id: `agenda-${a.id}`,
      alvo: a.id,
      origem: 'agenda' as const,
      feita: a.situacao === 'atendido',
      texto: `${a.inicio} · ${porId(n.servicos, a.servicoId)?.nome ?? ''} com ${porId(n.clientes, a.clienteId)?.nome ?? ''}`,
      detalhe: nomeDoRecurso(n, a.recursoId),
      prioridade: 'normal' as const,
      etapas: [],
      responsavelId: a.recursoId,
    }))
  const suas = n.tarefas
    .filter((t) => t.dia === dia || (!t.feita && t.dia < dia))
    .filter((t) => !t.texto.startsWith('Parabéns'))
    .map((t) => ({
      id: t.id,
      alvo: t.id,
      origem: 'sua' as const,
      feita: t.feita,
      texto: t.texto,
      detalhe: [
        t.hora ? `até ${t.hora}` : '',
        t.dia < dia ? `atrasada desde ${diaCurto(t.dia)}` : '',
        t.clienteId ? (porId(n.clientes, t.clienteId)?.nome ?? '') : '',
      ]
        .filter(Boolean)
        .join(' · '),
      prioridade: t.prioridade,
      etapas: t.etapas,
      responsavelId: t.responsavelId,
    }))
  return [...estoque, ...aniversarios, ...suas, ...agenda]
}

// ── as mudanças (cada uma devolve o negócio novo) ──────────────────────

const troca = <T extends { id: string }>(
  lista: T[],
  qual: string,
  mudar: (item: T) => T,
) => lista.map((item) => (item.id === qual ? mudar(item) : item))

/** Acha o cliente pelo nome (sem diferença de acento e maiúscula) ou cadastra. */
export function clientePeloNome(
  n: Negocio,
  nome: string,
  hoje = hojeISO(),
): [Negocio, string] {
  const limpo = nome.trim().slice(0, 60)
  const achado = n.clientes.find((c) => simples(c.nome) === simples(limpo))
  if (achado) return [n, achado.id]
  const cliente: Cliente = {
    id: novoId(),
    nome: limpo,
    foto: '',
    telefone: '',
    email: '',
    aniversario: '',
    preferencias: '',
    gostos: [],
    presente: '',
    notas: '',
    aprendido: [],
    desde: hoje,
  }
  return [{ ...n, clientes: [...n.clientes, cliente] }, cliente.id]
}

export const mudancas = {
  marcar: (
    n: Negocio,
    dados: {
      cliente: string
      servicoId: string
      recursoId: string
      dia: string
      inicio: string
      ate?: string
      pessoas?: number
      origem?: 'bot' | 'balcao'
      observacao?: string
    },
  ): Negocio => {
    if (!dados.cliente.trim()) return n
    const [comCliente, clienteId] = clientePeloNome(n, dados.cliente)
    return {
      ...comCliente,
      atendimentos: [
        ...comCliente.atendimentos,
        {
          id: novoId(),
          clienteId,
          servicoId: dados.servicoId,
          recursoId: dados.recursoId,
          dia: dados.dia,
          inicio: dados.inicio,
          ate: dados.ate ?? dados.dia,
          pessoas: Math.max(1, dados.pessoas ?? 1),
          situacao: 'marcado',
          origem: dados.origem ?? 'balcao',
          observacao: dados.observacao?.trim() ?? '',
          pagamento: null,
          lembrado: false,
          sinal: 0,
        },
      ],
    }
  },
  situacao: (n: Negocio, qual: string, situacao: Situacao): Negocio => ({
    ...n,
    atendimentos: troca(n.atendimentos, qual, (a) => ({
      ...a,
      situacao,
      pagamento: situacao === 'atendido' ? a.pagamento : null,
    })),
  }),
  /** atendido e pago: entra no caixa do dia */
  receber: (
    n: Negocio,
    qual: string,
    forma: FormaDePagamento,
    desconto: number,
  ): Negocio => ({
    ...n,
    atendimentos: troca(n.atendimentos, qual, (a) => {
      const preco = precoDoAtendimento(n, a)
      const tira = Math.min(Math.max(0, desconto), preco)
      return {
        ...a,
        situacao: 'atendido',
        pagamento: {
          forma,
          desconto: tira,
          valor: preco - tira,
          hora: horaAgora(),
        },
      }
    }),
  }),
  remarcar: (
    n: Negocio,
    qual: string,
    para: { dia: string; inicio: string; recursoId: string; ate: string },
  ): Negocio => ({
    ...n,
    atendimentos: troca(n.atendimentos, qual, (a) => ({
      ...a,
      ...para,
      situacao: 'marcado',
    })),
  }),
  observacaoDoAtendimento: (
    n: Negocio,
    qual: string,
    texto: string,
  ): Negocio => ({
    ...n,
    atendimentos: troca(n.atendimentos, qual, (a) => ({
      ...a,
      observacao: texto.trim().slice(0, 200),
    })),
  }),
  /** o atendente mandou o lembrete */
  lembrar: (n: Negocio, ids: string[]): Negocio => ({
    ...n,
    atendimentos: n.atendimentos.map((a) =>
      ids.includes(a.id) ? { ...a, lembrado: true } : a,
    ),
  }),
  sinal: (n: Negocio, qual: string, valor: number): Negocio => ({
    ...n,
    atendimentos: troca(n.atendimentos, qual, (a) => ({
      ...a,
      sinal: Math.max(0, valor),
    })),
  }),
  esperar: (n: Negocio, e: Omit<Espera, 'id' | 'avisado'>): Negocio => ({
    ...n,
    espera: [...n.espera, { ...e, id: novoId(), avisado: false }],
  }),
  avisarEspera: (n: Negocio, qual: string): Negocio => ({
    ...n,
    espera: troca(n.espera, qual, (e) => ({ ...e, avisado: true })),
  }),
  tirarEspera: (n: Negocio, qual: string): Negocio => ({
    ...n,
    espera: n.espera.filter((e) => e.id !== qual),
  }),
  lugar: (n: Negocio, qual: string, campos: Partial<Lugar>): Negocio => ({
    ...n,
    lugares: troca(n.lugares, qual, (l) => ({ ...l, ...campos })),
  }),
  novoLugar: (n: Negocio, l: Omit<Lugar, 'id'>): Negocio =>
    l.nome.trim()
      ? { ...n, lugares: [...n.lugares, { ...l, id: novoId() }] }
      : n,
  bloquear: (n: Negocio, b: Omit<Bloqueio, 'id'>): Negocio => ({
    ...n,
    bloqueios: [...n.bloqueios, { ...b, id: novoId() }],
  }),
  desbloquear: (n: Negocio, qual: string): Negocio => ({
    ...n,
    bloqueios: n.bloqueios.filter((b) => b.id !== qual),
  }),

  // tarefas
  novaTarefa: (
    n: Negocio,
    dados: Omit<Tarefa, 'id' | 'feita' | 'etapas'> & { etapas: string[] },
  ): Negocio =>
    dados.texto.trim()
      ? {
          ...n,
          tarefas: [
            ...n.tarefas,
            {
              ...dados,
              id: novoId(),
              texto: dados.texto.trim().slice(0, 120),
              feita: false,
              etapas: dados.etapas.map((texto) => ({
                id: novoId(),
                texto,
                feita: false,
              })),
            },
          ],
        }
      : n,
  alternarTarefa: (n: Negocio, qual: string): Negocio => ({
    ...n,
    tarefas: troca(n.tarefas, qual, (t) => ({
      ...t,
      feita: !t.feita,
      // desfazer reabre as etapas; terminar fecha todas
      etapas: t.etapas.map((e) => ({ ...e, feita: !t.feita })),
    })),
  }),
  alternarEtapa: (n: Negocio, tarefaId: string, etapaId: string): Negocio => ({
    ...n,
    tarefas: troca(n.tarefas, tarefaId, (t) => {
      const etapas = t.etapas.map((e) =>
        e.id === etapaId ? { ...e, feita: !e.feita } : e,
      )
      return { ...t, etapas, feita: etapas.every((e) => e.feita) }
    }),
  }),
  apagarTarefa: (n: Negocio, qual: string): Negocio => ({
    ...n,
    tarefas: n.tarefas.filter((t) => t.id !== qual),
  }),
  parabens: (n: Negocio, clienteId: string, dia: string): Negocio => ({
    ...n,
    tarefas: [
      ...n.tarefas,
      {
        id: novoId(),
        texto: `Parabéns a ${porId(n.clientes, clienteId)?.nome ?? ''}`,
        feita: true,
        etapas: [],
        dia,
        hora: '',
        prioridade: 'normal',
        responsavelId: '',
        clienteId,
      },
    ],
  }),

  // catálogo
  servico: (n: Negocio, qual: string, campos: Partial<Servico>): Negocio => ({
    ...n,
    servicos: troca(n.servicos, qual, (s) => ({ ...s, ...campos })),
  }),
  novoServico: (n: Negocio, s: Omit<Servico, 'id'>): Negocio =>
    s.nome.trim()
      ? { ...n, servicos: [...n.servicos, { ...s, id: novoId() }] }
      : n,
  produto: (n: Negocio, qual: string, campos: Partial<Produto>): Negocio => ({
    ...n,
    produtos: troca(n.produtos, qual, (p) => ({
      ...p,
      ...campos,
      estoque: Math.max(0, campos.estoque ?? p.estoque),
    })),
  }),
  novoProduto: (n: Negocio, p: Omit<Produto, 'id'>): Negocio =>
    p.nome.trim()
      ? { ...n, produtos: [...n.produtos, { ...p, id: novoId() }] }
      : n,
  vender: (
    n: Negocio,
    dados: {
      produtoId: string
      quantidade: number
      forma: FormaDePagamento
      clienteId: string
      dia: string
    },
  ): Negocio => {
    const produto = porId(n.produtos, dados.produtoId)
    const quantidade = Math.max(1, Math.floor(dados.quantidade))
    if (!produto || produto.estoque < quantidade) return n
    return {
      ...n,
      produtos: troca(n.produtos, produto.id, (p) => ({
        ...p,
        estoque: p.estoque - quantidade,
      })),
      vendas: [
        ...n.vendas,
        {
          id: novoId(),
          produtoId: produto.id,
          quantidade,
          valor: precoAtual(produto, dados.dia),
          dia: dados.dia,
          hora: horaAgora(),
          forma: dados.forma,
          clienteId: dados.clienteId,
        },
      ],
    }
  },

  // caixa
  abrirCaixa: (n: Negocio, dia: string, troco: number): Negocio => ({
    ...n,
    caixas: [
      ...n.caixas.filter((c) => c.dia !== dia),
      {
        dia,
        troco: Math.max(0, troco),
        aberto: horaAgora(),
        fechado: '',
        contado: null,
      },
    ],
  }),
  fecharCaixa: (n: Negocio, dia: string, contado: number): Negocio => ({
    ...n,
    caixas: n.caixas.map((c) =>
      c.dia === dia ? { ...c, fechado: horaAgora(), contado } : c,
    ),
  }),
  reabrirCaixa: (n: Negocio, dia: string): Negocio => ({
    ...n,
    caixas: n.caixas.map((c) =>
      c.dia === dia ? { ...c, fechado: '', contado: null } : c,
    ),
  }),
  lancar: (n: Negocio, l: Omit<Lancamento, 'id' | 'hora'>): Negocio =>
    l.descricao.trim() && l.valor > 0
      ? {
          ...n,
          lancamentos: [
            ...n.lancamentos,
            {
              ...l,
              descricao: l.descricao.trim(),
              id: novoId(),
              hora: horaAgora(),
            },
          ],
        }
      : n,
  apagarLancamento: (n: Negocio, qual: string): Negocio => ({
    ...n,
    lancamentos: n.lancamentos.filter((l) => l.id !== qual),
  }),

  // clientes
  cliente: (n: Negocio, qual: string, campos: Partial<Cliente>): Negocio => ({
    ...n,
    clientes: troca(n.clientes, qual, (c) => ({ ...c, ...campos })),
  }),
  novoCliente: (
    n: Negocio,
    dados: Partial<Cliente> & { nome: string },
  ): Negocio => {
    if (!dados.nome.trim()) return n
    const [comCliente, id] = clientePeloNome(n, dados.nome)
    return mudancas.cliente(comCliente, id, {
      ...dados,
      nome: dados.nome.trim(),
    })
  },
  aprender: (
    n: Negocio,
    clienteId: string,
    texto: string,
    dia: string,
  ): Negocio =>
    texto.trim()
      ? {
          ...n,
          clientes: troca(n.clientes, clienteId, (c) => ({
            ...c,
            aprendido: [
              ...c.aprendido,
              { dia, texto: texto.trim().slice(0, 160) },
            ].slice(-20),
          })),
        }
      : n,

  // equipe
  profissional: (
    n: Negocio,
    qual: string,
    campos: Partial<Profissional>,
  ): Negocio => ({
    ...n,
    profissionais: troca(n.profissionais, qual, (p) => ({ ...p, ...campos })),
  }),
  novoProfissional: (n: Negocio, p: Omit<Profissional, 'id'>): Negocio =>
    p.nome.trim()
      ? { ...n, profissionais: [...n.profissionais, { ...p, id: novoId() }] }
      : n,
  ausencia: (
    n: Negocio,
    profissionalId: string,
    a: Omit<Ausencia, 'id'>,
  ): Negocio =>
    a.de && a.ate && a.de <= a.ate
      ? mudancas.profissional(n, profissionalId, {
          ausencias: [
            ...(porId(n.profissionais, profissionalId)?.ausencias ?? []),
            { ...a, id: novoId() },
          ],
        })
      : n,
  tirarAusencia: (n: Negocio, profissionalId: string, qual: string): Negocio =>
    mudancas.profissional(n, profissionalId, {
      ausencias: (
        porId(n.profissionais, profissionalId)?.ausencias ?? []
      ).filter((a) => a.id !== qual),
    }),
}
