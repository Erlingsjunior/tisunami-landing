import { z } from 'zod'
import { cabecalhoDataSchema } from '@/components/Cabecalho/Cabecalho.schema'
import { criadorDeAssistenteDataSchema } from '@/components/CriadorDeAssistente/CriadorDeAssistente.schema'
import { produtoHeroDataSchema } from '@/components/ProdutoHero/ProdutoHero.schema'
import { produtoPerguntasDataSchema } from '@/components/ProdutoPerguntas/ProdutoPerguntas.schema'
import { produtoPlanosDataSchema } from '@/components/ProdutoPlanos/ProdutoPlanos.schema'
import { produtoSecaoDataSchema } from '@/components/ProdutoSecao/ProdutoSecao.schema'

/** Contrato dos dados que a página do BotAí recebe da rota. */
export const botaiTemplateDataSchema = z.object({
  cabecalho: cabecalhoDataSchema,
  hero: produtoHeroDataSchema,
  passos: produtoSecaoDataSchema,
  criador: criadorDeAssistenteDataSchema,
  recursos: produtoSecaoDataSchema,
  planos: produtoPlanosDataSchema,
  perguntas: produtoPerguntasDataSchema,
})
