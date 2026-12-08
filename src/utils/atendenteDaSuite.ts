import type {
  ModuloDaSuite,
  NegocioDeExemplo,
} from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao.types'

/**
 * O "cérebro" do atendente da suíte de exemplo, sem IA e sem servidor:
 * compara o negócio antes e depois de cada mudança e diz o que avisar ao dono,
 * e responde o cliente que escreve do outro lado com o que está na suíte
 * (horários livres, preços, produtos). Tudo em pt-BR, como a área do time.
 */

export type TomDoAviso = 'novo' | 'ok' | 'alerta' | 'cliente' | 'info'

export type AvisoNovo = {
  tom: TomDoAviso
  texto: string
  modulo?: ModuloDaSuite
}

export type Vaga = { inicio: string; profissionalId: string }

export type EtapaDoCliente =
  | { etapa: 'livre' }
  | { etapa: 'servico' }
  | { etapa: 'vaga'; servicoId: string; vagas: Vaga[] }
  | { etapa: 'nome'; servicoId: string; vaga: Vaga }

export type RespostaAoCliente = {
  fala: string
  opcoes: string[]
  etapa: EtapaDoCliente
  /** o que o atendente fez na suíte por causa da conversa */
  marcar?: { cliente: string; servicoId: string; vaga: Vaga }
  /** quando ele não sabe: chama alguém da equipe */
  chamarPessoa?: boolean
}

const reais = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const simples = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

const porId = <T extends { id: string }>(lista: T[], qual: string) =>
  lista.find((item) => item.id === qual)

const OPCOES_DO_INICIO = ['Quero marcar', 'Preços', 'Produtos']

// ── o que mudou ────────────────────────────────────────────────────────

/** O que avisar ao dono depois de uma mudança na suíte. */
export function avisosDaMudanca(
  antes: NegocioDeExemplo,
  depois: NegocioDeExemplo,
): AvisoNovo[] {
  const avisos: AvisoNovo[] = []
  const cliente = (qual: string) =>
    porId(depois.clientes, qual)?.nome ?? 'cliente'
  const servico = (qual: string) => porId(depois.servicos, qual)
  const profissional = (qual: string) =>
    porId(depois.profissionais, qual)?.nome ?? ''

  for (const a of depois.atendimentos) {
    const velho = porId(antes.atendimentos, a.id)
    const nomeDoServico = servico(a.servicoId)?.nome ?? 'atendimento'
    if (!velho) {
      avisos.push({
        tom: a.origem === 'bot' ? 'cliente' : 'novo',
        modulo: 'agenda',
        texto:
          a.origem === 'bot'
            ? `Marquei pelo WhatsApp: ${a.inicio} · ${nomeDoServico} com ${cliente(a.clienteId)}, com ${profissional(a.profissionalId)}.`
            : `Novo horário no balcão: ${a.inicio} · ${nomeDoServico} com ${cliente(a.clienteId)}, com ${profissional(a.profissionalId)}.`,
      })
      continue
    }
    if (velho.situacao === a.situacao) continue
    if (a.situacao === 'atendido')
      avisos.push({
        tom: 'ok',
        modulo: 'caixa',
        texto: `${cliente(a.clienteId)} foi atendido (${nomeDoServico}). Entrou ${reais(servico(a.servicoId)?.preco ?? 0)} no caixa.`,
      })
    else if (a.situacao === 'cancelado')
      avisos.push({
        tom: 'alerta',
        modulo: 'agenda',
        texto: `Cancelado: ${a.inicio} de ${cliente(a.clienteId)}. A vaga com ${profissional(a.profissionalId)} ficou livre e já ofereço para quem pedir.`,
      })
    else
      avisos.push({
        tom: 'info',
        modulo: 'agenda',
        texto: `${a.inicio} de ${cliente(a.clienteId)} voltou a ficar marcado.`,
      })
  }

  for (const s of depois.servicos) {
    const velho = porId(antes.servicos, s.id)
    if (velho && velho.preco !== s.preco)
      avisos.push({
        tom: 'info',
        modulo: 'catalogo',
        texto: `Preço de ${s.nome}: de ${reais(velho.preco)} para ${reais(s.preco)}. Já falo o valor novo para os clientes.`,
      })
  }

  for (const p of depois.produtos) {
    const velho = porId(antes.produtos, p.id)
    if (!velho) continue
    if (velho.preco !== p.preco)
      avisos.push({
        tom: 'info',
        modulo: 'catalogo',
        texto: `Preço de ${p.nome}: de ${reais(velho.preco)} para ${reais(p.preco)}.`,
      })
    if (velho.estoque === p.estoque) continue
    if (p.estoque === 0)
      avisos.push({
        tom: 'alerta',
        modulo: 'catalogo',
        texto: `Acabou ${p.nome}. Paro de oferecer até repor.`,
      })
    else if (p.estoque <= p.minimo && velho.estoque > velho.minimo)
      avisos.push({
        tom: 'alerta',
        modulo: 'tarefas',
        texto: `Estoque baixo: ${p.nome} (restam ${p.estoque}). Pus na lista de tarefas.`,
      })
    else if (p.estoque > p.minimo && velho.estoque <= velho.minimo)
      avisos.push({
        tom: 'ok',
        modulo: 'tarefas',
        texto: `${p.nome} reposto (${p.estoque} un.). Tirei das tarefas.`,
      })
  }

  for (const v of depois.vendas) {
    if (porId(antes.vendas, v.id)) continue
    const produto = porId(depois.produtos, v.produtoId)
    avisos.push({
      tom: 'ok',
      modulo: 'caixa',
      texto: `Venda: ${produto?.nome ?? 'produto'} por ${reais(produto?.preco ?? 0)}.`,
    })
  }

  for (const t of depois.tarefas) {
    const velha = porId(antes.tarefas, t.id)
    if (!velha)
      avisos.push({
        tom: 'novo',
        modulo: 'tarefas',
        texto: `Nova tarefa: ${t.texto}. Eu lembro você.`,
      })
    else if (!velha.feita && t.feita)
      avisos.push({ tom: 'ok', modulo: 'tarefas', texto: `Feito: ${t.texto}.` })
  }

  for (const c of depois.clientes) {
    if (!porId(antes.clientes, c.id))
      avisos.push({
        tom: 'novo',
        modulo: 'clientes',
        texto: `Cliente novo: ${c.nome}. Vou lembrar das preferências.`,
      })
  }

  for (const p of depois.profissionais) {
    if (!porId(antes.profissionais, p.id))
      avisos.push({
        tom: 'novo',
        modulo: 'equipe',
        texto: `${p.nome} entrou na equipe. Já dá para marcar com essa pessoa.`,
      })
  }

  return avisos
}

// ── o dia ──────────────────────────────────────────────────────────────

const ativos = (n: NegocioDeExemplo) =>
  n.atendimentos.filter((a) => a.situacao !== 'cancelado')

const marcados = (n: NegocioDeExemplo) =>
  n.atendimentos
    .filter((a) => a.situacao === 'marcado')
    .sort((a, b) => a.inicio.localeCompare(b.inicio))

export function resumoDoDia(n: NegocioDeExemplo) {
  const baixo = n.produtos.filter((p) => p.estoque <= p.minimo)
  const abertas = n.tarefas.filter((t) => !t.feita).length
  const proximo = marcados(n)[0]
  const partes = [
    `Hoje são ${ativos(n).length} atendimentos na agenda`,
    proximo
      ? `o próximo é às ${proximo.inicio} (${porId(n.clientes, proximo.clienteId)?.nome ?? 'cliente'})`
      : 'nenhum por atender',
  ]
  const fim = [
    abertas ? `${abertas} tarefa${abertas > 1 ? 's' : ''} em aberto` : '',
    baixo.length
      ? `estoque baixo de ${baixo.map((p) => p.nome).join(', ')}`
      : '',
  ].filter(Boolean)
  return `${partes.join('; ')}.${fim.length ? ` Atenção: ${fim.join(' e ')}.` : ' Tudo em dia.'}`
}

export function proximoAtendimento(n: NegocioDeExemplo) {
  const a = marcados(n)[0]
  if (!a) return 'Ninguém mais para atender hoje.'
  return `Às ${a.inicio}: ${porId(n.servicos, a.servicoId)?.nome ?? 'atendimento'} com ${porId(n.clientes, a.clienteId)?.nome ?? 'cliente'}, com ${porId(n.profissionais, a.profissionalId)?.nome ?? ''}.`
}

export function oQueFalta(n: NegocioDeExemplo) {
  const itens = [
    ...n.tarefas.filter((t) => !t.feita).map((t) => t.texto),
    ...n.produtos
      .filter((p) => p.estoque <= p.minimo)
      .map((p) => `repor ${p.nome}`),
    ...marcados(n).map(
      (a) =>
        `atender ${porId(n.clientes, a.clienteId)?.nome ?? 'cliente'} às ${a.inicio}`,
    ),
  ]
  return itens.length
    ? `Falta: ${itens.join('; ')}.`
    : 'Nada pendente. Bom trabalho!'
}

/** Horários livres, do mais cedo para o mais tarde, um por horário. */
export function vagasLivres(
  n: NegocioDeExemplo,
  horarios: string[],
  quantas = 4,
): Vaga[] {
  const ocupado = new Set(
    ativos(n).map((a) => `${a.inicio}|${a.profissionalId}`),
  )
  const vagas: Vaga[] = []
  for (const inicio of horarios) {
    const livre = n.profissionais.find((p) => !ocupado.has(`${inicio}|${p.id}`))
    if (livre) vagas.push({ inicio, profissionalId: livre.id })
    if (vagas.length >= quantas) break
  }
  return vagas
}

const nomeDaVaga = (n: NegocioDeExemplo, v: Vaga) =>
  `${v.inicio} com ${porId(n.profissionais, v.profissionalId)?.nome ?? ''}`

// ── o cliente do outro lado ────────────────────────────────────────────

export function saudacaoAoCliente(n: NegocioDeExemplo): RespostaAoCliente {
  return {
    fala: `Oi! Aqui é o atendimento da ${n.nome}. Posso marcar seu horário, passar preços ou ver um produto. Como posso ajudar?`,
    opcoes: OPCOES_DO_INICIO,
    etapa: { etapa: 'livre' },
  }
}

/** Responde o cliente com o que está na suíte agora. */
export function respostaAoCliente(
  n: NegocioDeExemplo,
  horarios: string[],
  etapa: EtapaDoCliente,
  texto: string,
): RespostaAoCliente {
  const t = simples(texto)
  const livre: EtapaDoCliente = { etapa: 'livre' }
  const oferecerServicos = (): RespostaAoCliente => ({
    fala: 'Claro! Qual serviço?',
    opcoes: n.servicos.map((s) => s.nome),
    etapa: { etapa: 'servico' },
  })

  if (/\b(desist|deixa|nao quero|cancela)/.test(t) && etapa.etapa !== 'livre')
    return {
      fala: 'Sem problema, deixei pra lá. Posso ajudar em outra coisa?',
      opcoes: OPCOES_DO_INICIO,
      etapa: livre,
    }

  if (etapa.etapa === 'servico' || etapa.etapa === 'livre') {
    const servico = [...n.servicos]
      .sort((a, b) => b.nome.length - a.nome.length)
      .find((s) => t.includes(simples(s.nome)))
    if (servico && (etapa.etapa === 'servico' || /marc|agend/.test(t))) {
      const vagas = vagasLivres(n, horarios)
      if (!vagas.length)
        return {
          fala: 'Hoje a agenda está cheia. Vou pedir para alguém da equipe ver um encaixe para você.',
          opcoes: [],
          etapa: livre,
          chamarPessoa: true,
        }
      return {
        fala: [
          `${servico.nome} fica ${reais(servico.preco)}.`,
          servico.descricao,
          servico.observacao,
          'Tenho estes horários hoje:',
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
      etapa.vagas.find((v) => t.includes(simples(nomeDaVaga(n, v)))) ??
      etapa.vagas.find((v) => t.includes(v.inicio))
    if (!vaga)
      return {
        fala: 'Qual destes horários fica bom?',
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
      fala: `Prontinho, ${nome.split(/\s+/)[0]}! Marquei ${porId(n.servicos, etapa.servicoId)?.nome ?? 'seu horário'} às ${nomeDaVaga(n, etapa.vaga)}. Até já!`,
      opcoes: ['Preços', 'Produtos'],
      etapa: livre,
      marcar: { cliente: nome, servicoId: etapa.servicoId, vaga: etapa.vaga },
    }
  }

  if (/marc|agend|horario|vaga|hoje|amanha/.test(t)) return oferecerServicos()

  if (/preco|valor|quanto|custa|tabela/.test(t))
    return {
      fala: n.servicos
        .map(
          (s) =>
            `${s.nome}: ${reais(s.preco)}${s.descricao ? ` (${s.descricao.replace(/.$/, '')})` : ''}`,
        )
        .join(' · '),
      opcoes: ['Quero marcar', 'Produtos'],
      etapa: livre,
    }

  const produto = n.produtos.find((p) =>
    simples(p.nome)
      .split(' ')
      .some((palavra) => palavra.length > 3 && t.includes(palavra)),
  )
  if (produto)
    return {
      fala:
        produto.estoque > 0
          ? `${produto.nome} sai ${reais(produto.preco)} e tem aqui. Separo um para quando você vier?`
          : `${produto.nome} acabou, mas já está na lista de reposição. Aviso quando chegar!`,
      opcoes: ['Quero marcar', 'Preços'],
      etapa: livre,
    }

  if (/produto|vende|comprar|loja/.test(t)) {
    const tem = n.produtos.filter((p) => p.estoque > 0)
    return {
      fala: tem.length
        ? `Temos: ${tem.map((p) => `${p.nome} (${reais(p.preco)})`).join(' · ')}.`
        : 'Os produtos acabaram, mas já estão na lista de reposição.',
      opcoes: ['Quero marcar', 'Preços'],
      etapa: livre,
    }
  }

  if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(t))
    return saudacaoAoCliente(n)

  return {
    fala: 'Essa eu não sei responder sozinho. Já chamei alguém da equipe, só um instante!',
    opcoes: OPCOES_DO_INICIO,
    etapa: livre,
    chamarPessoa: true,
  }
}
