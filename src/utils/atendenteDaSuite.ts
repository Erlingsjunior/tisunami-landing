import type { ModuloDaSuite } from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao.types'
import {
  atendimentosDoDia,
  type Cliente,
  contem,
  diaCurto,
  diaFalado,
  diasParaAniversario,
  escalaDoDia,
  fichaDoCliente,
  hojeISO,
  horaAgora,
  minutos,
  type Negocio,
  nomeDoRecurso,
  porId,
  precoAtual,
  precoDoAtendimento,
  primeiroNome,
  promocoesDoDia,
  reais,
  type Servico,
  somaDias,
  sumido,
  tarefasDoDia,
  type Vaga,
  vagasLivres,
} from './suite'

/**
 * O "cérebro" do atendente da suíte de exemplo, sem IA e sem servidor:
 * - compara o negócio antes e depois de cada mudança e diz o que avisar ao dono;
 * - entende os pedidos do dono ("avisa todo mundo da promoção");
 * - escreve para cada cliente do jeito dele (nome, o que costuma levar, gostos);
 * - simula as respostas do outro lado e responde quem escreve no WhatsApp.
 * Tudo com o que está na suíte agora: o que a pessoa vê é o que ele sabe.
 */

export type TomDoAviso = 'novo' | 'ok' | 'alerta' | 'cliente' | 'info'

export type AvisoNovo = {
  tom: TomDoAviso
  texto: string
  modulo?: ModuloDaSuite
}

const nomeDe = (n: Negocio, qual: string) =>
  porId(n.clientes, qual)?.nome ?? n.rotulos.cliente
const quando = (n: Negocio, dia: string, inicio: string) =>
  n.agenda.modo === 'diaria' ? diaFalado(dia) : `${diaFalado(dia)} às ${inicio}`
const maiuscula = (texto: string) =>
  `${texto.charAt(0).toUpperCase()}${texto.slice(1)}`

/** Um número que muda com o cliente e a vez: as mensagens não saem iguais. */
const sorteio = (semente: string) => {
  let s = 0
  for (const letra of semente) s = (s * 31 + letra.charCodeAt(0)) >>> 0
  return s
}
const umDe = <T>(lista: T[], semente: string): T =>
  lista[sorteio(semente) % lista.length] as T

const semAcento = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

// ── o que mudou ────────────────────────────────────────────────────────

const dinheiroDoDia = (n: Negocio, dia: string) =>
  n.atendimentos
    .filter((a) => a.dia === dia && a.pagamento?.forma === 'dinheiro')
    .reduce((s, a) => s + (a.pagamento?.valor ?? 0), 0) +
  n.vendas
    .filter((v) => v.dia === dia && v.forma === 'dinheiro')
    .reduce((s, v) => s + v.valor * v.quantidade, 0) +
  n.lancamentos
    .filter((l) => l.dia === dia && l.forma === 'dinheiro')
    .reduce((s, l) => s + (l.tipo === 'saida' ? -l.valor : l.valor), 0)

/** O que avisar ao dono depois de uma mudança na suíte. */
export function avisosDaMudanca(antes: Negocio, depois: Negocio): AvisoNovo[] {
  // trocou de ramo: não é mudança, é outro negócio
  if (antes.modelo !== depois.modelo) return []
  const avisos: AvisoNovo[] = []
  const r = depois.rotulos
  const avisa = (tom: TomDoAviso, modulo: ModuloDaSuite, texto: string) =>
    avisos.push({ tom, modulo, texto })

  for (const a of depois.atendimentos) {
    const velho = porId(antes.atendimentos, a.id)
    const servico = porId(depois.servicos, a.servicoId)?.nome ?? r.atendimento
    const quem = nomeDe(depois, a.clienteId)
    const com = nomeDoRecurso(depois, a.recursoId)
    if (!velho) {
      avisa(
        a.origem === 'bot' ? 'cliente' : 'novo',
        'agenda',
        a.origem === 'bot'
          ? `Marquei pelo WhatsApp: ${servico} de ${quem}, ${quando(depois, a.dia, a.inicio)} (${com}).`
          : `Novo na ${r.agenda}: ${servico} de ${quem}, ${quando(depois, a.dia, a.inicio)} (${com}).`,
      )
      continue
    }
    if (
      velho.dia !== a.dia ||
      velho.inicio !== a.inicio ||
      velho.recursoId !== a.recursoId
    )
      avisa(
        'info',
        'agenda',
        `Remarcado: ${quem} agora ${quando(depois, a.dia, a.inicio)} (${com}). Mando a nova data para ${primeiroNome(quem)}.`,
      )
    if (velho.situacao === a.situacao) continue
    if (a.situacao === 'atendido')
      avisa(
        'ok',
        'caixa',
        `${quem}: ${servico} concluído. Entrou ${reais(a.pagamento?.valor ?? precoDoAtendimento(depois, a))} no caixa${a.pagamento ? ` (${a.pagamento.forma === 'cartao' ? 'cartão' : a.pagamento.forma})` : ''}.`,
      )
    else if (a.situacao === 'confirmado')
      avisa(
        'ok',
        'agenda',
        `${quem} confirmou ${quando(depois, a.dia, a.inicio)}.`,
      )
    else if (a.situacao === 'faltou') {
      const faltas = fichaDoCliente(depois, a.clienteId).faltas
      avisa(
        'alerta',
        'clientes',
        depois.regras.faltasParaSinal && faltas >= depois.regras.faltasParaSinal
          ? `${quem} faltou (${faltas}ª vez). Pela regra, da próxima vez peço sinal.`
          : `${quem} faltou. Mando uma mensagem perguntando se quer remarcar.`,
      )
    } else if (a.situacao === 'cancelado') {
      const espera = depois.espera.find(
        (e) => !e.avisado && e.dia === a.dia && e.servicoId === a.servicoId,
      )
      avisa(
        'alerta',
        'agenda',
        espera
          ? `Cancelado: ${quem}, ${quando(depois, a.dia, a.inicio)}. ${nomeDe(depois, espera.clienteId)} esperava essa vaga: já ofereci.`
          : `Cancelado: ${quem}, ${quando(depois, a.dia, a.inicio)}. A vaga ficou livre e já ofereço para quem pedir.`,
      )
    } else
      avisa(
        'info',
        'agenda',
        `${quem} voltou a ficar marcado ${quando(depois, a.dia, a.inicio)}.`,
      )
  }

  for (const s of depois.servicos) {
    const velho = porId(antes.servicos, s.id)
    if (!velho) {
      avisa(
        'novo',
        'catalogo',
        `Novo ${r.servico}: ${s.nome} por ${reais(s.preco)}. Já ofereço.`,
      )
      continue
    }
    if (velho.preco !== s.preco)
      avisa(
        'info',
        'catalogo',
        `Preço de ${s.nome}: de ${reais(velho.preco)} para ${reais(s.preco)}. Já falo o valor novo.`,
      )
    if (velho.promocao !== s.promocao && s.promocao > 0)
      avisa(
        'novo',
        'catalogo',
        `Promoção em ${s.nome}: ${reais(s.promocao)}. Quer que eu avise os ${r.clientes}? É só pedir aqui embaixo.`,
      )
    if (velho.ativo !== s.ativo)
      avisa(
        'info',
        'catalogo',
        s.ativo
          ? `${s.nome} voltou a ser oferecido.`
          : `Parei de oferecer ${s.nome}.`,
      )
  }

  for (const p of depois.produtos) {
    const velho = porId(antes.produtos, p.id)
    if (!velho) {
      avisa(
        'novo',
        'catalogo',
        `Novo no ${r.produtos}: ${p.nome} por ${reais(p.preco)}.`,
      )
      continue
    }
    if (velho.preco !== p.preco)
      avisa(
        'info',
        'catalogo',
        `Preço de ${p.nome}: de ${reais(velho.preco)} para ${reais(p.preco)}.`,
      )
    if (velho.promocao !== p.promocao && p.promocao > 0)
      avisa(
        'novo',
        'catalogo',
        `Promoção em ${p.nome}: ${reais(p.promocao)}. Posso avisar quem costuma levar.`,
      )
    if (velho.estoque === p.estoque) continue
    if (p.estoque === 0)
      avisa(
        'alerta',
        'catalogo',
        `Acabou ${p.nome}. Paro de oferecer até repor.`,
      )
    else if (
      p.minimo > 0 &&
      p.estoque <= p.minimo &&
      velho.estoque > velho.minimo
    )
      avisa(
        'alerta',
        'tarefas',
        `Estoque baixo: ${p.nome} (restam ${p.estoque}). Pus na lista de tarefas.`,
      )
    else if (
      p.minimo > 0 &&
      p.estoque > p.minimo &&
      velho.estoque <= velho.minimo
    )
      avisa(
        'ok',
        'tarefas',
        `${p.nome} reposto (${p.estoque}). Tirei das tarefas.`,
      )
  }

  for (const v of depois.vendas) {
    if (porId(antes.vendas, v.id)) continue
    const produto = porId(depois.produtos, v.produtoId)
    avisa(
      'ok',
      'caixa',
      `Venda: ${v.quantidade}× ${produto?.nome ?? r.produto} (${reais(v.valor * v.quantidade)}${v.clienteId ? `, ${nomeDe(depois, v.clienteId)}` : ''}).`,
    )
  }

  for (const l of depois.lancamentos)
    if (!porId(antes.lancamentos, l.id))
      avisa(
        l.tipo === 'saida' ? 'alerta' : 'ok',
        'caixa',
        `${l.tipo === 'saida' ? 'Saída' : 'Entrada'} no caixa: ${l.descricao}, ${reais(l.valor)}.`,
      )

  for (const c of depois.caixas) {
    const velho = antes.caixas.find((x) => x.dia === c.dia)
    if (!velho)
      avisa('ok', 'caixa', `Caixa aberto com ${reais(c.troco)} de troco.`)
    else if (!velho.fechado && c.fechado && c.contado !== null) {
      const esperado = c.troco + dinheiroDoDia(depois, c.dia)
      const diferenca = c.contado - esperado
      avisa(
        diferenca ? 'alerta' : 'ok',
        'caixa',
        diferenca
          ? `Caixa fechado com diferença de ${reais(diferenca)} (esperava ${reais(esperado)} em dinheiro).`
          : 'Caixa fechado e batendo certinho.',
      )
    }
  }

  for (const t of depois.tarefas) {
    const velha = porId(antes.tarefas, t.id)
    if (!velha)
      avisa(
        'novo',
        'tarefas',
        `Nova tarefa: ${t.texto}${t.etapas.length ? ` (${t.etapas.length} etapas)` : ''}. Eu lembro você.`,
      )
    else if (!velha.feita && t.feita)
      avisa('ok', 'tarefas', `Feito: ${t.texto}. 🎉`)
  }

  for (const c of depois.clientes) {
    const velho = porId(antes.clientes, c.id)
    if (!velho)
      avisa(
        'novo',
        'clientes',
        `${maiuscula(r.cliente)} novo: ${c.nome}. Vou lembrar das preferências.`,
      )
    else if (velho.aniversario !== c.aniversario && c.aniversario)
      avisa(
        'info',
        'clientes',
        `Anotei o aniversário de ${c.nome} (${c.aniversario.split('-').reverse().join('/')}). Mando parabéns no dia.`,
      )
  }

  for (const p of depois.profissionais) {
    const velho = porId(antes.profissionais, p.id)
    if (!velho) {
      avisa(
        'novo',
        'equipe',
        `${p.nome} entrou na ${r.equipe}. Já dá para marcar com essa pessoa.`,
      )
      continue
    }
    for (const a of p.ausencias)
      if (!velho.ausencias.some((x) => x.id === a.id)) {
        const afetados = depois.atendimentos.filter(
          (x) =>
            x.recursoId === p.id &&
            x.dia >= a.de &&
            x.dia <= a.ate &&
            (x.situacao === 'marcado' || x.situacao === 'confirmado'),
        ).length
        avisa(
          afetados ? 'alerta' : 'info',
          'equipe',
          `${p.nome}: ${a.tipo === 'ferias' ? 'férias' : a.tipo} de ${diaCurto(a.de)} a ${diaCurto(a.ate)}.${afetados ? ` Tem ${afetados} ${afetados > 1 ? r.atendimentos : r.atendimento} nesses dias: ofereço outra pessoa ou outra data.` : ' Não ofereço essa pessoa nesses dias.'}`,
        )
      }
  }

  return avisos
}

// ── o dia ──────────────────────────────────────────────────────────────

const aindaHoje = (n: Negocio, hoje = hojeISO()) =>
  atendimentosDoDia(n, hoje).filter(
    (a) =>
      (a.situacao === 'marcado' || a.situacao === 'confirmado') &&
      (n.agenda.modo === 'diaria' ||
        minutos(a.inicio) >= minutos(horaAgora()) - 30),
  )

export function resumoDoDia(n: Negocio, hoje = hojeISO()) {
  const r = n.rotulos
  const doDia = atendimentosDoDia(n, hoje).filter(
    (a) => a.situacao !== 'cancelado',
  )
  const saem = n.atendimentos.filter(
    (a) => a.ate === hoje && a.dia !== hoje && a.situacao !== 'cancelado',
  ).length
  const tarefas = tarefasDoDia(n, hoje).filter(
    (t) => !t.feita && t.origem !== 'agenda',
  )
  const niver = n.clientes.filter((c) => diasParaAniversario(c, hoje) === 0)
  const proximo = aindaHoje(n, hoje)[0]
  const promocoes = promocoesDoDia(n, hoje).length
  return [
    n.agenda.modo === 'diaria'
      ? `Hoje: ${doDia.length} ${doDia.length === 1 ? 'chegada' : 'chegadas'} e ${saem} ${saem === 1 ? 'saída' : 'saídas'}.`
      : `Hoje são ${doDia.length} ${r.atendimentos} na ${r.agenda}${proximo ? `; o próximo é às ${proximo.inicio} (${nomeDe(n, proximo.clienteId)})` : ''}.`,
    tarefas.length
      ? `${tarefas.length} tarefa${tarefas.length > 1 ? 's' : ''} em aberto.`
      : 'Tarefas em dia.',
    niver.length
      ? `Aniversário hoje: ${niver.map((c) => c.nome).join(', ')} 🎂`
      : '',
    promocoes
      ? `${promocoes} promoções valendo: posso avisar os ${r.clientes}.`
      : '',
  ]
    .filter(Boolean)
    .join(' ')
}

export function proximoAtendimento(n: Negocio, hoje = hojeISO()) {
  const a =
    aindaHoje(n, hoje)[0] ??
    n.atendimentos
      .filter(
        (x) =>
          x.dia > hoje &&
          (x.situacao === 'marcado' || x.situacao === 'confirmado'),
      )
      .sort((x, y) => (x.dia + x.inicio).localeCompare(y.dia + y.inicio))[0]
  if (!a) return `Nenhum ${n.rotulos.atendimento} pela frente.`
  const c = porId(n.clientes, a.clienteId)
  const faltas = c ? fichaDoCliente(n, c.id, hoje).faltas : 0
  return [
    `${maiuscula(quando(n, a.dia, a.inicio))}: ${porId(n.servicos, a.servicoId)?.nome ?? ''} de ${c?.nome ?? ''} (${nomeDoRecurso(n, a.recursoId)}).`,
    c?.preferencias ? `Gosta assim: ${c.preferencias}` : '',
    faltas ? `Atenção: já faltou ${faltas}×.` : '',
    a.situacao === 'confirmado'
      ? 'Já confirmou.'
      : 'Ainda não confirmou: peça "manda os lembretes".',
  ]
    .filter(Boolean)
    .join(' ')
}

export function oQueFalta(n: Negocio, hoje = hojeISO()) {
  const itens = tarefasDoDia(n, hoje)
    .filter((t) => !t.feita)
    .slice(0, 8)
    .map((t) => t.texto)
  return itens.length
    ? `Falta: ${itens.join('; ')}.`
    : 'Nada pendente. Bom trabalho!'
}

// ── mensagens para o cliente, do jeito de cada um ──────────────────────

export type TipoDeMensagem =
  | 'promocao'
  | 'lembrete'
  | 'volta'
  | 'parabens'
  | 'livre'

/** O que esta pessoa costuma comprar ou fazer e está em promoção hoje. */
function promocaoParaQuem(n: Negocio, c: Cliente, hoje: string) {
  const promocoes = promocoesDoDia(n, hoje)
  const ficha = fichaDoCliente(n, c.id, hoje)
  const comprados = new Set(ficha.maisComprados.map((p) => p.produto?.id))
  const dela =
    promocoes.find((p) => p.tipo === 'produto' && comprados.has(p.item.id)) ??
    promocoes.find(
      (p) => p.tipo === 'servico' && p.item.id === ficha.servicoPreferido?.id,
    )
  return { promocoes, dela, ficha }
}

const deAte = (
  item: { preco: number; promocao: number; promocaoAte: string },
  hoje: string,
) => `${reais(precoAtual(item, hoje))} (era ${reais(item.preco)})`

export function mensagemPara(
  n: Negocio,
  clienteId: string,
  tipo: TipoDeMensagem,
  texto = '',
  hoje = hojeISO(),
): string {
  const c = porId(n.clientes, clienteId)
  if (!c) return ''
  const nome = primeiroNome(c.nome)
  const vez = `${c.id}${tipo}${Math.floor(Date.now() / 60000)}`
  const oi = umDe(
    [
      `Oi, ${nome}!`,
      `Olá, ${nome}, tudo bem?`,
      `E aí, ${nome}!`,
      `${nome}, tudo certo?`,
    ],
    vez,
  )
  const gosto = c.gostos[0]

  if (tipo === 'promocao') {
    const { promocoes, dela, ficha } = promocaoParaQuem(n, c, hoje)
    if (!promocoes.length) return ''
    const ate = (dela ?? promocoes[0])?.item.promocaoAte
    const principal = dela
      ? dela.tipo === 'produto'
        ? `Lembrei de você: ${dela.item.nome}, que você sempre leva, está por ${deAte(dela.item, hoje)}.`
        : `O seu ${dela.item.nome} de sempre está por ${deAte(dela.item, hoje)}.`
      : 'Separei as promoções desta semana para você:'
    const outras = promocoes
      .filter((p) => p !== dela)
      .slice(0, dela ? 2 : 3)
      .map((p) => `• ${p.item.nome}: ${deAte(p.item, hoje)}`)
    const fecho =
      dela?.tipo === 'produto'
        ? 'Quer que eu separe um para você?'
        : n.agenda.modo === 'diaria'
          ? 'Quer que eu veja as datas livres?'
          : `Quer que eu já guarde um horário${ficha.servicoPreferido ? ` para o ${ficha.servicoPreferido.nome}` : ''}?`
    return [
      oi,
      principal,
      outras.length
        ? `${dela ? 'E tem mais:' : ''}\n${outras.join('\n')}\n`
        : '',
      ate ? `Vale até ${diaCurto(ate)}.` : '',
      fecho,
      gosto && sorteio(vez) % 2 ? `(E depois me conta do ${gosto} 😉)` : '',
    ]
      .filter(Boolean)
      .join(' ')
  }

  if (tipo === 'lembrete') {
    const a = fichaDoCliente(n, c.id, hoje).proximo
    if (!a) return ''
    return `${oi} Passando para lembrar: ${porId(n.servicos, a.servicoId)?.nome ?? ''} ${quando(n, a.dia, a.inicio)} (${nomeDoRecurso(n, a.recursoId)}). Posso confirmar? Se precisar mudar, me avisa por aqui.`
  }

  if (tipo === 'volta') {
    const ficha = fichaDoCliente(n, c.id, hoje)
    const preferido = ficha.servicoPreferido
    const vagas = preferido
      ? vagasLivres(n, preferido.id, { aPartirDe: hoje, quantas: 2, noites: 2 })
      : []
    return [
      `${oi} Faz ${ficha.diasSemVir ?? 'muitos'} dias que você não aparece por aqui, sentimos sua falta!`,
      preferido
        ? `${preferido.nome} está ${reais(precoAtual(preferido, hoje))}${vagas.length ? ` e tenho ${vagas.map((v) => quando(n, v.dia, v.inicio)).join(' ou ')}` : ''}.`
        : '',
      'Quer que eu reserve?',
    ]
      .filter(Boolean)
      .join(' ')
  }

  if (tipo === 'parabens')
    return [
      `Feliz aniversário, ${nome}! 🎂 Toda a ${n.nome} deseja um ano incrível.`,
      c.presente
        ? 'Separamos um presentinho para você: é só passar aqui para buscar.'
        : '',
      gosto ? `Que não falte ${gosto} nesse novo ano!` : '',
    ]
      .filter(Boolean)
      .join(' ')

  // texto livre do dono: o atendente tira o "avisa o fulano que" e põe no tom da conversa
  const limpo = texto
    .trim()
    .replace(
      /^(fala|diz|avisa|manda|pergunta|conta|lembra)( (pra|para|a|ao|à|o))? \S+( que| de| do| da)? /i,
      '',
    )
  return `${oi} ${maiuscula(limpo)}${/[.!?]$/.test(limpo) ? '' : '.'} Qualquer coisa, é só responder aqui.`
}

/** Para quem mandar, conforme o tipo: todo mundo, quem tem horário, quem sumiu... */
export function publicoDe(n: Negocio, tipo: TipoDeMensagem, hoje = hojeISO()) {
  const comTelefone = n.clientes.filter((c) => c.telefone)
  if (tipo === 'lembrete') {
    const ids = new Set(
      n.atendimentos
        .filter(
          (a) =>
            (a.dia === somaDias(hoje, 1) || a.dia === hoje) &&
            a.situacao === 'marcado' &&
            !a.lembrado,
        )
        .map((a) => a.clienteId),
    )
    return comTelefone.filter((c) => ids.has(c.id))
  }
  if (tipo === 'volta') return comTelefone.filter((c) => sumido(n, c.id, hoje))
  if (tipo === 'parabens')
    return comTelefone.filter((c) => diasParaAniversario(c, hoje) === 0)
  return comTelefone
}

// ── o que o dono pede ──────────────────────────────────────────────────

export type PerguntaDoDono =
  | 'resumo'
  | 'proximo'
  | 'falta'
  | 'promocoes'
  | 'caixa'
  | 'equipe'

export type PedidoDoDono =
  | {
      tipo: 'mensagem'
      mensagem: TipoDeMensagem
      para: 'todos' | string[]
      texto?: string
    }
  | { tipo: 'pergunta'; qual: PerguntaDoDono }
  | { tipo: 'naoEntendi' }

/** Entende o pedido do dono em português do dia a dia. */
export function entenderPedido(
  n: Negocio,
  texto: string,
  foco: string | null,
): PedidoDoDono {
  const t = semAcento(texto)
  const citados = n.clientes
    .filter((c) => {
      const primeiro = semAcento(primeiroNome(c.nome))
      return primeiro.length > 2 && new RegExp(`\\b${primeiro}\\b`).test(t)
    })
    .map((c) => c.id)
  const todos =
    /\b(todos|todo mundo|toda a lista|da lista|a lista|geral|cada um|cada cliente|todas)\b/.test(
      t,
    )
  const alvo = (padrao: 'todos' | 'foco'): 'todos' | string[] =>
    todos
      ? 'todos'
      : citados.length
        ? citados
        : padrao === 'foco' && foco
          ? [foco]
          : 'todos'
  const mandar =
    /(avis|mand|fal|envi|convid|divulg|cont|cham|lembr|todo|lista|\bpra\b|\bpara\b)/

  if (/promo|desconto|oferta|liquida/.test(t) && mandar.test(t))
    return { tipo: 'mensagem', mensagem: 'promocao', para: alvo('foco') }
  if (/lembr|confirm/.test(t))
    return { tipo: 'mensagem', mensagem: 'lembrete', para: alvo('todos') }
  if (/sumid|volta|faz tempo|saudade|nao aparece/.test(t))
    return { tipo: 'mensagem', mensagem: 'volta', para: alvo('todos') }
  if (/parab|aniver/.test(t) && mandar.test(t))
    return { tipo: 'mensagem', mensagem: 'parabens', para: alvo('todos') }
  if (/promo|desconto|oferta/.test(t))
    return { tipo: 'pergunta', qual: 'promocoes' }
  if (/resumo|como (esta|ta) o dia/.test(t))
    return { tipo: 'pergunta', qual: 'resumo' }
  if (/proxim/.test(t)) return { tipo: 'pergunta', qual: 'proximo' }
  if (/falta|pendent|tarefa/.test(t)) return { tipo: 'pergunta', qual: 'falta' }
  if (/caixa|fatur|vend|dinheiro/.test(t))
    return { tipo: 'pergunta', qual: 'caixa' }
  if (/equipe|quem trabalha|folga|ferias/.test(t))
    return { tipo: 'pergunta', qual: 'equipe' }
  if (citados.length || foco || todos)
    return { tipo: 'mensagem', mensagem: 'livre', para: alvo('foco'), texto }
  return { tipo: 'naoEntendi' }
}

export function respostaDaPergunta(
  n: Negocio,
  qual: PerguntaDoDono,
  hoje = hojeISO(),
) {
  if (qual === 'resumo') return resumoDoDia(n, hoje)
  if (qual === 'proximo') return proximoAtendimento(n, hoje)
  if (qual === 'falta') return oQueFalta(n, hoje)
  if (qual === 'promocoes') {
    const p = promocoesDoDia(n, hoje)
    return p.length
      ? `Valendo agora: ${p.map((x) => `${x.item.nome} por ${reais(precoAtual(x.item, hoje))}`).join('; ')}. Diga "avisa todo mundo da promoção" e eu mando para cada um do jeito dele.`
      : 'Nenhuma promoção valendo. Ponha um preço de promoção no Catálogo e eu aviso os clientes.'
  }
  if (qual === 'caixa') {
    const entrou =
      n.atendimentos
        .filter((a) => a.dia === hoje && a.pagamento)
        .reduce((s, a) => s + (a.pagamento?.valor ?? 0), 0) +
      n.vendas
        .filter((v) => v.dia === hoje)
        .reduce((s, v) => s + v.valor * v.quantidade, 0)
    const aReceber = n.atendimentos
      .filter(
        (a) =>
          a.dia === hoje &&
          (a.situacao === 'marcado' || a.situacao === 'confirmado'),
      )
      .reduce((s, a) => s + precoDoAtendimento(n, a), 0)
    return `Hoje entrou ${reais(entrou)}. Ainda pode entrar ${reais(aReceber)} com o que está marcado.`
  }
  const trabalham = n.profissionais.filter((p) => escalaDoDia(p, hoje).trabalha)
  const fora = n.profissionais.filter((p) => {
    const e = escalaDoDia(p, hoje)
    return !e.trabalha && e.motivo !== 'naoTrabalha' && e.motivo !== 'inativo'
  })
  return `Hoje trabalham: ${trabalham.map((p) => p.nome).join(', ') || 'ninguém'}.${fora.length ? ` Fora: ${fora.map((p) => p.nome).join(', ')}.` : ''}`
}

// ── o outro lado: como cada cliente responde (simulação) ───────────────

export type JeitoDeResponder =
  | 'quer'
  | 'pergunta'
  | 'depois'
  | 'humano'
  | 'calado'
  | 'confirma'
  | 'agradece'

/** Como este cliente reage a esta mensagem (o mesmo cliente nem sempre reage igual). */
export function comoResponde(
  c: Cliente,
  tipo: TipoDeMensagem,
  vez: number,
): JeitoDeResponder {
  const s = sorteio(`${c.id}${tipo}${vez}`) % 100
  if (tipo === 'lembrete')
    return s < 75 ? 'confirma' : s < 88 ? 'humano' : 'calado'
  if (tipo === 'parabens') return s < 85 ? 'agradece' : 'calado'
  if (tipo === 'livre')
    return s < 50
      ? 'agradece'
      : s < 70
        ? 'pergunta'
        : s < 88
          ? 'humano'
          : 'calado'
  if (s < 38) return 'quer'
  if (s < 55) return 'pergunta'
  if (s < 72) return 'depois'
  if (s < 87) return 'humano'
  return 'calado'
}

export function falaDoCliente(
  c: Cliente,
  jeito: JeitoDeResponder,
  tipo: TipoDeMensagem,
) {
  const falas: Record<JeitoDeResponder, string[]> = {
    quer:
      tipo === 'volta'
        ? [
            'Opa, bora! Tem vaga essa semana?',
            'Verdade, sumi! Quero sim, quando tem?',
          ]
        : [
            'Quero sim! 😍',
            'Opa, me interessa! Como faço?',
            'Boa! Separa pra mim?',
            'Fechou, quero!',
          ],
    pergunta:
      tipo === 'livre'
        ? [
            'Que horas mesmo?',
            'Entendi, mas como funciona?',
            'Pode me explicar melhor?',
          ]
        : [
            'Até quando vale?',
            'Vale pra qualquer dia?',
            'Dá pra pagar no pix?',
          ],
    depois: [
      'Agora não dá, mas obrigado por lembrar!',
      'Esse mês tá apertado, fica pra próxima 🙏',
      'Valeu! Depois eu vejo.',
    ],
    humano: [
      'Posso falar com alguém daí?',
      'Queria falar com uma pessoa, pode ser?',
      'Tem alguém pra me atender? É sobre outra coisa.',
    ],
    calado: [''],
    confirma: [
      'Confirmado! 👍',
      'Tô confirmado, obrigado!',
      'Pode confirmar sim.',
    ],
    agradece: [
      'Que lindo, obrigado!! ❤️',
      'Valeu demais!',
      'Obrigado pelo carinho 🥰',
      'Combinado, obrigado!',
    ],
  }
  return umDe(falas[jeito], `${c.id}${jeito}${tipo}`)
}

export type AcaoDoAtendente = {
  fala: string
  marcar?: { servicoId: string; vaga: Vaga }
  separar?: string
  confirmar?: string
  esperar?: string
  aprender?: string
}

/** A resposta do atendente ao que o cliente disse, e o que fazer na suíte. */
export function respostaDoAtendente(
  n: Negocio,
  c: Cliente,
  jeito: JeitoDeResponder,
  tipo: TipoDeMensagem,
  hoje = hojeISO(),
): AcaoDoAtendente {
  const nome = primeiroNome(c.nome)
  if (jeito === 'confirma')
    return {
      fala: `Perfeito, ${nome}! Te esperamos. ✅`,
      confirmar: fichaDoCliente(n, c.id, hoje).proximo?.id,
    }
  if (jeito === 'agradece') return { fala: '🥰' }
  if (jeito === 'depois')
    return {
      fala: `Imagina, ${nome}! Quando quiser, é só chamar.`,
      aprender: `Disse "agora não" para a ${tipo === 'volta' ? 'chamada para voltar' : 'promoção'} de ${diaCurto(hoje)}.`,
    }
  if (jeito === 'pergunta') {
    if (tipo === 'livre')
      return {
        fala: `Já te explico melhor, ${nome}: vou pedir para alguém da equipe te chamar.`,
      }
    const { dela, promocoes } = promocaoParaQuem(n, c, hoje)
    const item = (dela ?? promocoes[0])?.item
    return {
      fala: `Vale ${item?.promocaoAte ? `até ${diaCurto(item.promocaoAte)}` : 'enquanto durar'}, no ${n.formas.map((f) => (f === 'cartao' ? 'cartão' : f)).join(', ')}. Quer que eu reserve?`,
    }
  }
  if (jeito === 'humano')
    return {
      fala: `Claro, ${nome}! Já chamei alguém da equipe, só um instante. 🙋`,
    }
  // quer: produto em promoção vira tarefa de separar; serviço vira horário marcado
  const { dela, promocoes, ficha } = promocaoParaQuem(n, c, hoje)
  const alvo = tipo === 'promocao' ? (dela ?? promocoes[0]) : undefined
  if (alvo?.tipo === 'produto')
    return {
      fala: `Separei ${alvo.item.nome} para você, ${nome}, pelo preço da promoção. É só passar aqui! 🛍️`,
      separar: alvo.item.id,
      aprender: `Pediu ${alvo.item.nome} na promoção de ${diaCurto(hoje)}.`,
    }
  const servico: Servico | undefined =
    (alvo?.tipo === 'servico' ? alvo.item : undefined) ??
    ficha.servicoPreferido ??
    n.servicos.find((s) => s.ativo)
  if (!servico) return { fala: `Anotado, ${nome}! Já te respondo.` }
  const vaga = vagasLivres(n, servico.id, {
    aPartirDe: hoje,
    quantas: 1,
    noites: 2,
  })[0]
  if (!vaga)
    return {
      fala: `A ${n.rotulos.agenda} está cheia nos próximos dias, ${nome}. Pus você na lista de espera e aviso assim que abrir.`,
      esperar: servico.id,
    }
  return {
    fala: `Prontinho, ${nome}! Marquei ${servico.nome} ${quando(n, vaga.dia, vaga.inicio)}${n.agenda.modo === 'diaria' ? ` até ${diaCurto(vaga.ate)}` : ''} (${nomeDoRecurso(n, vaga.recursoId)}). Se precisar mudar, é só falar. ✅`,
    marcar: { servicoId: servico.id, vaga },
    aprender: `Respondeu à mensagem de ${diaCurto(hoje)} e marcou ${servico.nome}.`,
  }
}

/** Quando o dono assume a conversa: o cliente responde ao que ele escreveu. */
export const respostaAoDono = (c: Cliente, vez: number) =>
  umDe(
    [
      'Ah, entendi! Obrigado 🙏',
      'Perfeito, combinado então.',
      'Show, valeu pela atenção!',
      'Pode ser, me avisa então.',
      'Beleza! 👍',
    ],
    `${c.id}${vez}`,
  )

// ── o cliente do outro lado (o celular de quem testa) ──────────────────

export type EtapaDoCliente =
  | { etapa: 'livre' }
  | { etapa: 'servico' }
  | { etapa: 'vaga'; servicoId: string; vagas: Vaga[] }
  | { etapa: 'nome'; servicoId: string; vaga: Vaga }

export type RespostaAoCliente = {
  fala: string
  opcoes: string[]
  etapa: EtapaDoCliente
  marcar?: { cliente: string; servicoId: string; vaga: Vaga }
  chamarPessoa?: boolean
}

const nomeDaVaga = (n: Negocio, v: Vaga) =>
  n.agenda.modo === 'diaria'
    ? `${diaCurto(v.dia)} a ${diaCurto(v.ate)} · ${nomeDoRecurso(n, v.recursoId)}`
    : `${diaFalado(v.dia)} ${v.inicio} · ${nomeDoRecurso(n, v.recursoId)}`

const opcoesDoInicio = (n: Negocio) => [
  n.agenda.modo === 'diaria' ? 'Quero reservar' : 'Quero marcar',
  'Preços',
  ...(promocoesDoDia(n).length ? ['Promoções'] : []),
  ...(n.produtos.length ? [maiuscula(n.rotulos.produtos)] : []),
]

export function saudacaoAoCliente(n: Negocio): RespostaAoCliente {
  return {
    fala: `Oi! Aqui é o atendimento da ${n.nome}. Posso ${n.agenda.modo === 'diaria' ? 'ver datas e reservar' : `marcar seu ${n.rotulos.atendimento}`}, passar preços e promoções. Como posso ajudar?`,
    opcoes: opcoesDoInicio(n),
    etapa: { etapa: 'livre' },
  }
}

/** Responde o cliente com o que está na suíte agora. */
export function respostaAoCliente(
  n: Negocio,
  etapa: EtapaDoCliente,
  texto: string,
  hoje = hojeISO(),
): RespostaAoCliente {
  const t = semAcento(texto)
  const livre: EtapaDoCliente = { etapa: 'livre' }
  const ativos = n.servicos.filter((s) => s.ativo)
  const oferecerServicos = (): RespostaAoCliente => ({
    fala: `Claro! Qual ${n.rotulos.servico}?`,
    opcoes: ativos.map((s) => s.nome),
    etapa: { etapa: 'servico' },
  })

  if (/\b(desist|deixa|nao quero|cancela)/.test(t) && etapa.etapa !== 'livre')
    return {
      fala: 'Sem problema, deixei pra lá. Posso ajudar em outra coisa?',
      opcoes: opcoesDoInicio(n),
      etapa: livre,
    }

  if (etapa.etapa === 'servico' || etapa.etapa === 'livre') {
    const servico = [...ativos]
      .sort((a, b) => b.nome.length - a.nome.length)
      .find((s) => t.includes(semAcento(s.nome)))
    if (servico && (etapa.etapa === 'servico' || /marc|agend|reserv/.test(t))) {
      const vagas = vagasLivres(n, servico.id, {
        aPartirDe: hoje,
        quantas: 4,
        noites: 2,
      })
      if (!vagas.length)
        return {
          fala: 'Os próximos dias estão cheios. Vou pedir para alguém da equipe ver um encaixe para você.',
          opcoes: [],
          etapa: livre,
          chamarPessoa: true,
        }
      const preco = precoAtual(servico, hoje)
      return {
        fala: [
          `${servico.nome} fica ${reais(preco)}${n.agenda.modo === 'diaria' ? ' a diária' : ''}${preco < servico.preco ? ` (promoção, era ${reais(servico.preco)})` : ''}.`,
          servico.descricao,
          servico.observacao,
          'Tenho estes:',
        ]
          .filter(Boolean)
          .join(' '),
        opcoes: vagas.map((v) => nomeDaVaga(n, v)),
        etapa: { etapa: 'vaga', servicoId: servico.id, vagas },
      }
    }
    if (etapa.etapa === 'servico') return oferecerServicos()
  }

  if (etapa.etapa === 'vaga') {
    const vaga =
      etapa.vagas.find((v) => t === semAcento(nomeDaVaga(n, v))) ??
      etapa.vagas.find((v) => t.includes(v.inicio))
    if (!vaga)
      return {
        fala: 'Qual destes fica bom?',
        opcoes: etapa.vagas.map((v) => nomeDaVaga(n, v)),
        etapa,
      }
    return {
      fala: `Fechado: ${nomeDaVaga(n, vaga)}. Qual o seu nome?`,
      opcoes: [],
      etapa: { etapa: 'nome', servicoId: etapa.servicoId, vaga },
    }
  }

  if (etapa.etapa === 'nome') {
    const nome = texto.trim().slice(0, 40)
    if (nome.length < 2)
      return { fala: 'Me diz seu nome, por favor.', opcoes: [], etapa }
    return {
      fala: `Prontinho, ${primeiroNome(nome)}! ${porId(n.servicos, etapa.servicoId)?.nome ?? ''}: ${nomeDaVaga(n, etapa.vaga)}. ${n.regras.sinal ? `Para garantir, o sinal é de ${n.regras.sinal}%: mando o pix em seguida. ` : ''}Até lá!`,
      opcoes: ['Preços'],
      etapa: livre,
      marcar: { cliente: nome, servicoId: etapa.servicoId, vaga: etapa.vaga },
    }
  }

  if (/marc|agend|horario|vaga|reserv|data|amanha/.test(t))
    return oferecerServicos()

  if (/promo|desconto|oferta/.test(t)) {
    const p = promocoesDoDia(n, hoje)
    return {
      fala: p.length
        ? `Valendo agora: ${p.map((x) => `${x.item.nome} por ${reais(precoAtual(x.item, hoje))} (era ${reais(x.item.preco)})`).join(' · ')}.`
        : 'No momento não temos promoção, mas posso te avisar quando tiver!',
      opcoes: opcoesDoInicio(n).filter((o) => o !== 'Promoções'),
      etapa: livre,
    }
  }

  if (/preco|valor|quanto|custa|tabela|diaria/.test(t))
    return {
      fala: ativos
        .map((s) => `${s.nome}: ${reais(precoAtual(s, hoje))}`)
        .join(' · '),
      opcoes: opcoesDoInicio(n).filter((o) => o !== 'Preços'),
      etapa: livre,
    }

  const produto = n.produtos.find(
    (p) =>
      p.ativo &&
      semAcento(p.nome)
        .split(' ')
        .some((palavra) => palavra.length > 3 && t.includes(palavra)),
  )
  if (produto)
    return {
      fala:
        produto.estoque > 0
          ? `${produto.nome} sai ${reais(precoAtual(produto, hoje))}. Separo para você?`
          : `${produto.nome} acabou, mas já está na lista de reposição. Aviso quando chegar!`,
      opcoes: opcoesDoInicio(n),
      etapa: livre,
    }

  if (
    contem(t, n.rotulos.produtos) ||
    /produto|vende|comprar|loja|cardapio|extra/.test(t)
  ) {
    const tem = n.produtos.filter((p) => p.ativo && p.estoque > 0)
    return {
      fala: tem.length
        ? `Temos: ${tem.map((p) => `${p.nome} (${reais(precoAtual(p, hoje))})`).join(' · ')}.`
        : 'Acabou tudo, mas já está na lista de reposição.',
      opcoes: opcoesDoInicio(n),
      etapa: livre,
    }
  }

  if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(t))
    return saudacaoAoCliente(n)

  return {
    fala: 'Essa eu não sei responder sozinho. Já chamei alguém da equipe, só um instante!',
    opcoes: opcoesDoInicio(n),
    etapa: livre,
    chamarPessoa: true,
  }
}
