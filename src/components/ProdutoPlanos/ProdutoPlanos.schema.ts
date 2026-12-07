import { z } from 'zod'
import { falarComPessoaDataSchema } from '@/components/FalarComPessoa/FalarComPessoa.schema'
import { montadorDePacoteDataSchema } from '@/components/MontadorDePacote/MontadorDePacote.schema'

const pacoteSchema = z.object({
  nome: z.string(),
  /** Para quem é o pacote, numa linha. */
  paraQuem: z.string(),
  /** Linha pequena antes do preço (ex.: "Sob consulta, a partir de"). */
  prefixo: z.string().optional(),
  preco: z.string(),
  periodo: z.string(),
  /** Preço fora do Boraí (aparece riscado nos pacotes Boraí). */
  foraDoBorai: z.string().optional(),
  /** Comissão do pacote Boraí (ex.: "7% por reserva"). */
  comissao: z.string().optional(),
  destaque: z.boolean().default(false),
  itens: z.array(z.string()).min(1),
  acao: z.object({ rotulo: z.string(), href: z.string() }),
})

/** Uma família de pacotes vira uma aba (BotAí ou Boraí). */
const familiaSchema = z.object({
  /** Vira o id da aba (aba-<id>) e do painel (painel-<id>). */
  id: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string(),
  /** Convite cheio acima dos cartões (o que todos os pacotes têm). */
  faixa: z.object({ titulo: z.string(), texto: z.string() }),
  /** Textos da comissão, só nas famílias que cobram comissão. */
  comissao: z
    .object({
      rotulo: z.string(),
      /** Ex.: "só quando o cliente chega pelo QR Code". */
      nota: z.string(),
      foraDoBorai: z.string(),
    })
    .optional(),
  pacotes: z.array(pacoteSchema).min(1),
})

/** Fonte única de verdade dos dados que ProdutoPlanos recebe. */
export const produtoPlanosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Nome do grupo de abas para leitores de tela. */
  rotuloDasAbas: z.string(),
  familias: z.array(familiaSchema).min(2),
  /** "Monte seu pacote", embaixo dos pacotes prontos. */
  montador: montadorDePacoteDataSchema,
  nota: z.string(),
  /** Para quem prefere conversar com uma pessoa antes de escolher. */
  pessoa: falarComPessoaDataSchema.optional(),
})
