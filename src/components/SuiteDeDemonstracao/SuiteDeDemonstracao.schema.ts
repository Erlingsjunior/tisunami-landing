import { z } from 'zod'

const profissionalSchema = z.object({
  id: z.string(),
  nome: z.string(),
  funcao: z.string(),
})
const servicoSchema = z.object({
  id: z.string(),
  nome: z.string(),
  preco: z.number(),
  duracao: z.number(),
  /** o que está incluído: o atendente conta ao cliente */
  descricao: z.string().optional(),
  /** aviso para a equipe e para o atendente (ex.: não atende crianças) */
  observacao: z.string().optional(),
})
const produtoSchema = z.object({
  id: z.string(),
  nome: z.string(),
  preco: z.number(),
  estoque: z.number(),
  minimo: z.number(),
})
const clienteSchema = z.object({
  id: z.string(),
  nome: z.string(),
  telefone: z.string(),
  gosto: z.string(),
})
const atendimentoSchema = z.object({
  id: z.string(),
  clienteId: z.string(),
  servicoId: z.string(),
  profissionalId: z.string(),
  inicio: z.string(),
  situacao: z.enum(['marcado', 'atendido', 'cancelado']),
  origem: z.enum(['bot', 'balcao']),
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
  etapas: z.array(etapaSchema).optional(),
})
const vendaSchema = z.object({
  id: z.string(),
  produtoId: z.string(),
  hora: z.string(),
})

/** O negócio de exemplo com que a suíte abre (fictício). */
export const negocioDeExemploSchema = z.object({
  nome: z.string(),
  profissionais: z.array(profissionalSchema),
  servicos: z.array(servicoSchema),
  produtos: z.array(produtoSchema),
  clientes: z.array(clienteSchema),
  atendimentos: z.array(atendimentoSchema),
  tarefas: z.array(tarefaSchema),
  vendas: z.array(vendaSchema),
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
  /** O atendente do próprio negócio: lê a suíte, avisa o dono e atende o cliente. */
  atendente: z.object({
    titulo: z.string(),
    abrir: z.string(),
    fechar: z.string(),
    soltar: z.string(),
    prender: z.string(),
    minimizar: z.string(),
    mover: z.string(),
    largura: z.string(),
    abas: z.object({ avisos: z.string(), cliente: z.string() }),
    apresentacao: z.string(),
    perguntas: z.object({
      resumo: z.string(),
      proximo: z.string(),
      falta: z.string(),
    }),
    clienteDica: z.string(),
    clienteCampo: z.string(),
    enviar: z.string(),
    clienteEscreveu: z.string(),
    pediuPessoa: z.string(),
    naoLidos: z.string(),
  }),
  menu: z.object({
    soIcones: z.string(),
    mostrarNomes: z.string(),
    largura: z.string(),
  }),
  textos: z.record(z.string(), z.string()),
  exemplo: negocioDeExemploSchema,
})
