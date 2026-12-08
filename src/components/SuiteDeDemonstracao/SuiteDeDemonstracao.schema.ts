import { z } from 'zod'

/** "09:30" */
const hora = z.string().regex(/^\d{2}:\d{2}$/)
/** "2026-12-08" */
const dia = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
const turno = z.object({ inicio: hora, fim: hora })
export const formaDePagamentoSchema = z.enum(['pix', 'cartao', 'dinheiro'])

const ausenciaSchema = z.object({
  id: z.string(),
  tipo: z.enum(['folga', 'ferias', 'atestado']),
  de: dia,
  ate: dia,
  motivo: z.string(),
})
const profissionalSchema = z.object({
  id: z.string(),
  nome: z.string(),
  funcao: z.string(),
  telefone: z.string(),
  email: z.string(),
  /** cor na agenda */
  cor: z.string(),
  /** % do serviço que fica com a pessoa */
  comissao: z.number(),
  ativo: z.boolean(),
  /** domingo (0) a sábado (6); null = não trabalha nesse dia */
  jornada: z.array(turno.nullable()).length(7),
  almoco: turno.nullable(),
  ausencias: z.array(ausenciaSchema),
})
const servicoSchema = z.object({
  id: z.string(),
  nome: z.string(),
  categoria: z.string(),
  preco: z.number(),
  duracao: z.number(),
  /** o que está incluído: o atendente conta ao cliente */
  descricao: z.string(),
  /** aviso para a equipe e para o atendente (ex.: não atende crianças) */
  observacao: z.string(),
  ativo: z.boolean(),
  /** preço de promoção (0 = sem promoção) e até quando vale ("" = sem prazo) */
  promocao: z.number(),
  promocaoAte: z.string(),
  /** quem faz este serviço; vazio = toda a equipe */
  profissionais: z.array(z.string()),
})
const produtoSchema = z.object({
  id: z.string(),
  nome: z.string(),
  preco: z.number(),
  custo: z.number(),
  estoque: z.number(),
  minimo: z.number(),
  ativo: z.boolean(),
  promocao: z.number(),
  promocaoAte: z.string(),
})
const clienteSchema = z.object({
  id: z.string(),
  nome: z.string(),
  /** endereço de uma foto ("" = mostra as iniciais) */
  foto: z.string(),
  telefone: z.string(),
  email: z.string(),
  /** "12-25" (mês-dia) ou vazio */
  aniversario: z.string(),
  /** como gosta de ser atendido: corte preferido, com quem, bebida */
  preferencias: z.string(),
  /** do que gosta (time, hobby, música): vira assunto e ideia de presente */
  gostos: z.array(z.string()),
  /** ideia de presente no aniversário */
  presente: z.string(),
  notas: z.string(),
  /** o que o atendente aprendeu nas conversas, com o dia (a IA preenche com o tempo) */
  aprendido: z.array(z.object({ dia, texto: z.string() })),
  desde: dia,
})
const pagamentoSchema = z.object({
  forma: formaDePagamentoSchema,
  valor: z.number(),
  desconto: z.number(),
  hora,
})
/** o que se reserva além das pessoas: quarto, mesa, carro, sala, prancha */
const lugarSchema = z.object({
  id: z.string(),
  nome: z.string(),
  /** quantas pessoas cabem */
  capacidade: z.number(),
  /** diária ou preço base (0 = sem preço próprio) */
  preco: z.number(),
  descricao: z.string(),
  ativo: z.boolean(),
  /** turma ou aula: várias reservas dividem o lugar até a lotação */
  compartilhado: z.boolean(),
})
const atendimentoSchema = z.object({
  id: z.string(),
  clienteId: z.string(),
  servicoId: z.string(),
  /** a pessoa da equipe ou o lugar reservado (depende de o que a agenda reserva) */
  recursoId: z.string(),
  dia,
  inicio: hora,
  /** nas diárias: o dia da saída (check-out); nas horas, o próprio dia */
  ate: dia,
  pessoas: z.number(),
  situacao: z.enum([
    'marcado',
    'confirmado',
    'atendido',
    'faltou',
    'cancelado',
  ]),
  origem: z.enum(['bot', 'balcao']),
  observacao: z.string(),
  pagamento: pagamentoSchema.nullable(),
  /** o atendente já mandou o lembrete */
  lembrado: z.boolean(),
  /** sinal pago para segurar a reserva */
  sinal: z.number(),
})
const bloqueioSchema = z.object({
  id: z.string(),
  /** null = a agenda toda (ex.: feriado) */
  recursoId: z.string().nullable(),
  dia,
  inicio: hora,
  fim: hora,
  motivo: z.string(),
})
const etapaSchema = z.object({
  id: z.string(),
  texto: z.string(),
  feita: z.boolean(),
})
const tarefaSchema = z.object({
  id: z.string(),
  texto: z.string(),
  feita: z.boolean(),
  /** os passos dentro da tarefa (ex.: barba, cabelo, entregar o produto) */
  etapas: z.array(etapaSchema),
  dia,
  hora: z.string(),
  prioridade: z.enum(['alta', 'normal']),
  responsavelId: z.string(),
  clienteId: z.string(),
})
const vendaSchema = z.object({
  id: z.string(),
  produtoId: z.string(),
  quantidade: z.number(),
  /** preço de cada um na hora da venda */
  valor: z.number(),
  dia,
  hora,
  forma: formaDePagamentoSchema,
  clienteId: z.string(),
})
const lancamentoSchema = z.object({
  id: z.string(),
  tipo: z.enum(['entrada', 'saida']),
  descricao: z.string(),
  valor: z.number(),
  forma: formaDePagamentoSchema,
  dia,
  hora,
})
const caixaSchema = z.object({
  dia,
  /** dinheiro na gaveta ao abrir */
  troco: z.number(),
  aberto: hora,
  fechado: z.string(),
  /** quanto havia em dinheiro ao fechar */
  contado: z.number().nullable(),
})

/** Quem quer um horário que não tinha: a vaga que abrir, o atendente oferece. */
const esperaSchema = z.object({
  id: z.string(),
  clienteId: z.string(),
  servicoId: z.string(),
  dia,
  /** faixa de horas que serve ("" = qualquer) */
  deHora: z.string(),
  ateHora: z.string(),
  /** com alguém em especial ("" = tanto faz) */
  recursoId: z.string(),
  avisado: z.boolean(),
})
/** As regras que o atendente segue sozinho. */
const regrasSchema = z.object({
  /** marcar com pelo menos tantos minutos de antecedência */
  antecedencia: z.number(),
  /** cancelar sem custo até tantas horas antes */
  cancelamento: z.number(),
  /** sinal pedido para segurar a reserva, em % (0 = sem sinal) */
  sinal: z.number(),
  /** lembrete ao cliente tantas horas antes */
  lembrete: z.number(),
  /** chamar de volta quem sumiu há mais de tantos dias */
  retorno: z.number(),
  /** sinal obrigatório para quem já faltou tantas vezes (0 = nunca) */
  faltasParaSinal: z.number(),
})

/** As palavras de cada ramo: hóspede, aluno, mesa, quarto, corrida... */
export const rotulosSchema = z.object({
  cliente: z.string(),
  clientes: z.string(),
  membro: z.string(),
  equipe: z.string(),
  servico: z.string(),
  servicos: z.string(),
  produto: z.string(),
  produtos: z.string(),
  lugar: z.string(),
  lugares: z.string(),
  atendimento: z.string(),
  atendimentos: z.string(),
  agenda: z.string(),
})
/** Como a agenda funciona: por hora (com gente ou lugar) ou por diária (quartos). */
export const jeitoDaAgendaSchema = z.object({
  reserva: z.enum(['equipe', 'lugares']),
  modo: z.enum(['horario', 'diaria']),
})

/** O negócio de exemplo com que a suíte abre (fictício). */
export const negocioDeExemploSchema = z.object({
  nome: z.string(),
  /** o modelo de onde veio (barbearia, pousada...) ou "dave" */
  modelo: z.string(),
  rotulos: rotulosSchema,
  agenda: jeitoDaAgendaSchema,
  /** o dia em que o exemplo foi montado: ao abrir noutro dia, tudo anda junto */
  base: dia,
  abre: hora,
  fecha: hora,
  profissionais: z.array(profissionalSchema),
  lugares: z.array(lugarSchema),
  servicos: z.array(servicoSchema),
  produtos: z.array(produtoSchema),
  clientes: z.array(clienteSchema),
  atendimentos: z.array(atendimentoSchema),
  bloqueios: z.array(bloqueioSchema),
  tarefas: z.array(tarefaSchema),
  vendas: z.array(vendaSchema),
  lancamentos: z.array(lancamentoSchema),
  caixas: z.array(caixaSchema),
  espera: z.array(esperaSchema),
  regras: regrasSchema,
  formas: z.array(formaDePagamentoSchema),
})

const moduloSchema = z.object({
  id: z.enum([
    'inicio',
    'agenda',
    'tarefas',
    'catalogo',
    'caixa',
    'clientes',
    'equipe',
  ]),
  nome: z.string(),
  descricao: z.string(),
})

/** Fonte única de verdade dos textos e do exemplo que a suíte recebe. */
export const suiteDeDemonstracaoDataSchema = z.object({
  selo: z.string(),
  titulo: z.string(),
  aviso: z.string(),
  recomecar: z.string(),
  modulos: z.array(moduloSchema).length(7),
  /** a suíte em branco (liberada) e as montadas com o Dave no perfil */
  escolha: z.object({
    rotulo: z.string(),
    livreNome: z.string(),
    livreDescricao: z.string(),
    dono: z.string(),
    doDave: z.string(),
    dicaDoDave: z.string(),
    atualizar: z.string(),
  }),
  /** O atendente do próprio negócio: lê a suíte, avisa o dono e fala com os clientes. */
  atendente: z.object({
    titulo: z.string(),
    abrir: z.string(),
    fechar: z.string(),
    naoLidos: z.string(),
    para: z.string(),
    apresentacao: z.string(),
    sugestoes: z.array(z.string()),
    /** com um cliente em foco: "{nome}" vira o primeiro nome */
    sugestoesDoCliente: z.array(z.string()),
    campo: z.string(),
    campoFoco: z.string(),
    tirarFoco: z.string(),
    enviar: z.string(),
    largura: z.string(),
    mover: z.string(),
    prender: z.string(),
    soltar: z.string(),
    minimizar: z.string(),
    abas: z.object({ conversa: z.string(), celular: z.string() }),
    clienteDica: z.string(),
    clienteCampo: z.string(),
    direto: z.object({
      titulo: z.string(),
      atender: z.string(),
      atendendo: z.string(),
      devolver: z.string(),
      devolverDica: z.string(),
      campo: z.string(),
    }),
  }),
  menu: z.object({
    soIcones: z.string(),
    mostrarNomes: z.string(),
    largura: z.string(),
  }),
  textos: z.record(z.string(), z.string()),
})
