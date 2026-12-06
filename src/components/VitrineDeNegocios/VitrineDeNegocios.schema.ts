import { z } from 'zod'

/**
 * Uma fala da conversa. Trechos entre [[colchetes duplos]] viram botões de
 * resposta rápida, como o chatbot mostra de verdade.
 */
const falaSchema = z.object({
  de: z.enum(['cliente', 'bot']),
  texto: z.string(),
})

/** Mudança de situação de um item da Suíte (ex.: pedido "Na cozinha" → "A caminho"). */
const estadoSchema = z.object({
  /** Aparece depois desta fala (0 = primeira fala da conversa). */
  noPasso: z.number().int().min(0),
  rotulo: z.string(),
})

const itemDaSuiteSchema = z.object({
  hora: z.string().optional(),
  texto: z.string(),
  detalhe: z.string().optional(),
  /** Sem noPasso: já estava na Suíte antes da conversa. */
  noPasso: z.number().int().min(0).optional(),
  estados: z.array(estadoSchema).default([]),
})

const cenaSchema = z.object({
  id: z.string(),
  /** Emoji que identifica o negócio no carrossel. */
  icone: z.string(),
  nome: z.string(),
  resumo: z.string(),
  /** Foto do negócio (em /public) e o que ela mostra (para leitor de tela). */
  foto: z.string(),
  legenda: z.string(),
  /** Cena em destaque no carrossel (ganha um selo). */
  destaque: z.boolean().default(false),
  /** celular: o cliente fala pelo WhatsApp; mesa: telinha em cima da mesa. */
  tela: z.enum(['celular', 'mesa']),
  /** Nome que aparece no topo da conversa (ex.: "Barbearia do Beto", "Mesa 7"). */
  rotuloTela: z.string(),
  conversa: z.array(falaSchema).min(2),
  suite: z.object({
    /** Ferramenta da Suíte que aparece (ex.: "Agenda", "Pedidos"). */
    ferramenta: z.string(),
    titulo: z.string(),
    /** Números do dia no rodapé da janela (a Suíte nunca parece vazia). */
    resumo: z.string(),
    itens: z.array(itemDaSuiteSchema).min(1),
  }),
  aviso: z.object({
    quem: z.string(),
    texto: z.string(),
    noPasso: z.number().int().min(0),
  }),
})

/** Fonte única de verdade dos dados que VitrineDeNegocios recebe. */
export const vitrineDeNegociosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  beneficios: z
    .array(
      z.object({
        icone: z.enum(['relogio', 'agenda', 'pedido', 'sino']),
        titulo: z.string(),
        texto: z.string(),
      }),
    )
    .min(3)
    .max(4),
  /** Fechamento da vitrine: painel simples (o clímax da aba é a ChamadaFinal). */
  chamada: z.object({
    titulo: z.string(),
    texto: z.string(),
    botao: z.string(),
    href: z.string(),
  }),
  rotulos: z.object({
    negocios: z.string(),
    conversa: z.string(),
    suite: z.string(),
    equipe: z.string(),
    assistente: z.string(),
    online: z.string(),
    digitando: z.string(),
    novo: z.string(),
    pausar: z.string(),
    continuar: z.string(),
    anterior: z.string(),
    proximo: z.string(),
    rodape: z.string(),
    destaque: z.string(),
    /** Prefixo do botão de cada pontinho: "Ver" + nome do negócio. */
    irPara: z.string(),
    deslize: z.string(),
    /** Aviso da equipe antes de haver novidade. */
    semAviso: z.string(),
    /** Rodapé da janela da Suíte. */
    sincronizado: z.string(),
  }),
  cenas: z.array(cenaSchema).min(1),
})
