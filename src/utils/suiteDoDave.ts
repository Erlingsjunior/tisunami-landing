import type { SuiteDoTime } from '@/services/botai'
import { corDe, type FormaDePagamento, hojeISO, type Negocio } from './suite'

/**
 * A suíte não traz negócio de exemplo pronto: abre em branco (liberada para
 * montar do zero) e, ao lado, cada negócio que o Dave montou DENTRO do perfil
 * vira um modelo para escolher. Só a ficha vem do motor (equipe, serviços,
 * horário, pagamento); clientes e agenda começam vazios, como num negócio novo.
 */

const ROTULOS_GERAIS: Negocio['rotulos'] = {
  cliente: 'cliente',
  clientes: 'clientes',
  membro: 'pessoa da equipe',
  equipe: 'equipe',
  servico: 'serviço',
  servicos: 'serviços',
  produto: 'produto',
  produtos: 'produtos',
  lugar: 'lugar',
  lugares: 'lugares',
  atendimento: 'atendimento',
  atendimentos: 'atendimentos',
  agenda: 'agenda',
}

const ROTULOS_DE_DIARIA: Negocio['rotulos'] = {
  ...ROTULOS_GERAIS,
  cliente: 'hóspede',
  clientes: 'hóspedes',
  servico: 'tipo de estadia',
  servicos: 'tipos de estadia',
  lugar: 'quarto',
  lugares: 'quartos',
  atendimento: 'reserva',
  atendimentos: 'reservas',
  agenda: 'reservas',
}

const REGRAS_INICIAIS: Negocio['regras'] = {
  antecedencia: 30,
  cancelamento: 3,
  sinal: 0,
  lembrete: 3,
  retorno: 30,
  faltasParaSinal: 2,
}

const SEG_A_SAB = [1, 2, 3, 4, 5, 6]

const semana = (dias: number[], inicio: string, fim: string) =>
  [0, 1, 2, 3, 4, 5, 6].map((d) => (dias.includes(d) ? { inicio, fim } : null))

/** "9h", "09:00", "9" → "09:00" (ou o padrão se não der para ler). */
const horaLida = (texto: string | null, padrao: string) => {
  const m = String(texto ?? '').match(/(\d{1,2})(?:[:h](\d{2}))?/)
  if (!m) return padrao
  const h = Number(m[1])
  const min = Number(m[2] ?? 0)
  if (h > 23 || min > 59) return padrao
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`
}

const ehDiaria = (ramo: string | null) =>
  /pousada|hotel|hostel|chal[eé]|resort|camping|hospedag/i.test(ramo ?? '')

/** "PIX", "cartão de crédito", "dinheiro" → as formas que o caixa conhece. */
function formasDe(pagamentos: string[]): FormaDePagamento[] {
  const texto = pagamentos.join(' ').toLowerCase()
  const formas: FormaDePagamento[] = []
  if (/pix/.test(texto)) formas.push('pix')
  if (/cart[aã]o|cr[eé]dito|d[eé]bito/.test(texto)) formas.push('cartao')
  if (/dinheiro|esp[eé]cie/.test(texto)) formas.push('dinheiro')
  return formas.length ? formas : ['pix', 'cartao', 'dinheiro']
}

const minimo = (base: string): Omit<Negocio, 'nome' | 'modelo'> => ({
  rotulos: ROTULOS_GERAIS,
  agenda: { reserva: 'equipe', modo: 'horario' },
  base,
  abre: '09:00',
  fecha: '18:00',
  profissionais: [],
  lugares: [],
  servicos: [],
  produtos: [],
  clientes: [],
  atendimentos: [],
  bloqueios: [],
  tarefas: [],
  vendas: [],
  lancamentos: [],
  caixas: [],
  espera: [],
  regras: REGRAS_INICIAIS,
  formas: ['pix', 'cartao', 'dinheiro'],
})

/** A suíte liberada: em branco, com uma pessoa na equipe para a agenda abrir. */
export function negocioEmBranco(
  nome: string,
  dono: string,
  hoje = hojeISO(),
): Negocio {
  return {
    ...minimo(hoje),
    nome,
    modelo: 'livre',
    profissionais: [
      {
        id: 'p1',
        nome: dono,
        funcao: 'Dono',
        telefone: '',
        email: '',
        cor: corDe('p1'),
        comissao: 0,
        ativo: true,
        jornada: semana(SEG_A_SAB, '09:00', '18:00'),
        almoco: null,
        ausencias: [],
      },
    ],
  }
}

/** O que o Dave montou no perfil, como um negócio para usar na suíte. */
export function negocioDaFicha(s: SuiteDoTime, hoje = hojeISO()): Negocio {
  const f = s.ficha
  const abre = horaLida(f.abre, '09:00')
  const fecha = horaLida(f.fecha, '18:00')
  const dias = f.dias.map(Number).filter((d) => d >= 0 && d <= 6)
  const diasDeTrabalho = dias.length ? dias : SEG_A_SAB
  const diaria = ehDiaria(f.ramo ?? s.ramo)
  const jornada = [0, 1, 2, 3, 4, 5, 6].map((d) => {
    if (!diasDeTrabalho.includes(d)) return null
    const excecao = f.horario_excecoes?.[String(d)]
    return {
      inicio: horaLida(excecao?.abre ?? null, abre),
      fim: horaLida(excecao?.fecha ?? null, fecha),
    }
  })
  const equipe = f.profissionais.length
    ? f.profissionais
    : [{ nome: s.autor ?? 'Dono', faz: [], horario: null }]
  const profissionais = equipe.map((p, i) => ({
    id: `p${i + 1}`,
    nome: p.nome || `Pessoa ${i + 1}`,
    funcao: i === 0 && !f.profissionais.length ? 'Dono' : 'Equipe',
    telefone: '',
    email: '',
    cor: corDe(`p${i + 1}`),
    comissao: 0,
    ativo: true,
    jornada,
    almoco: null,
    ausencias: [],
  }))
  const idDoServico = (nome: string) =>
    f.servicos.findIndex((x) => x.nome.toLowerCase() === nome.toLowerCase())

  const servicos = f.servicos.map((sv, i) => ({
    id: `s${i + 1}`,
    nome: sv.nome || `Serviço ${i + 1}`,
    categoria: '',
    preco: sv.preco ?? 0,
    duracao: diaria
      ? 1440
      : sv.duracao_min && sv.duracao_min > 0
        ? sv.duracao_min
        : 30,
    descricao: sv.descricao,
    observacao: '',
    ativo: true,
    promocao: 0,
    promocaoAte: '',
    // quem faz: os profissionais que citaram este serviço (vazio = todos)
    profissionais: equipe
      .map((p, j) =>
        p.faz.some((nome) => idDoServico(nome) === i) ? `p${j + 1}` : '',
      )
      .filter(Boolean),
  }))

  return {
    ...minimo(hoje),
    nome: s.nome,
    modelo: `dave-${s.id}`,
    rotulos: diaria ? ROTULOS_DE_DIARIA : ROTULOS_GERAIS,
    agenda: diaria
      ? { reserva: 'lugares', modo: 'diaria' }
      : { reserva: 'equipe', modo: 'horario' },
    abre,
    fecha,
    profissionais,
    // na pousada, cada estadia vira um quarto para a agenda abrir com algo
    lugares: diaria
      ? servicos.map((sv, i) => ({
          id: `l${i + 1}`,
          nome: sv.nome,
          capacidade: 2,
          preco: sv.preco,
          descricao: sv.descricao,
          ativo: true,
          compartilhado: false,
        }))
      : [],
    servicos,
    produtos: f.produtos.map((p, i) => ({
      id: `d${i + 1}`,
      nome: p.nome || `Produto ${i + 1}`,
      preco: p.preco ?? 0,
      custo: 0,
      estoque: 0,
      minimo: 0,
      ativo: true,
      promocao: 0,
      promocaoAte: '',
    })),
    regras: {
      ...REGRAS_INICIAIS,
      sinal: f.exige_sinal ? 30 : 0,
    },
    formas: formasDe(f.pagamentos),
  }
}
