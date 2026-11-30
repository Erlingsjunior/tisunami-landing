import { z } from 'zod'
import { cabecalhoDataSchema } from '@/components/Cabecalho/Cabecalho.schema'
import { contatoDataSchema } from '@/components/Contato/Contato.schema'
import { faixaDataSchema } from '@/components/Faixa/Faixa.schema'
import { faqDataSchema } from '@/components/Faq/Faq.schema'
import { heroDataSchema } from '@/components/Hero/Hero.schema'
import { iaFirstDataSchema } from '@/components/IaFirst/IaFirst.schema'
import { janelaDataSchema } from '@/components/Janela/Janela.schema'
import { numerosDeckDataSchema } from '@/components/NumerosDeck/NumerosDeck.schema'
import { projetosDataSchema } from '@/components/Projetos/Projetos.schema'
import { rodapeDataSchema } from '@/components/Rodape/Rodape.schema'
import { servicosDataSchema } from '@/components/Servicos/Servicos.schema'
import { IDIOMAS } from '@/content/idiomas'

/** Contrato dos dados que a tela Home recebe da rota. */
export const homeTemplateDataSchema = z.object({
  /** Idioma desta versão da página. */
  idioma: z.enum(IDIOMAS),
  /** Título e descrição da aba, da busca e da prévia do link. */
  seo: z.object({ titulo: z.string(), descricao: z.string() }),
  cabecalho: cabecalhoDataSchema,
  hero: heroDataSchema,
  numeros: numerosDeckDataSchema,
  servicos: servicosDataSchema,
  iaFirst: iaFirstDataSchema,
  faixa: faixaDataSchema,
  faq: faqDataSchema,
  contato: contatoDataSchema,
  rodape: rodapeDataSchema,
  projetos: projetosDataSchema,
  janelaIaFirst: janelaDataSchema,
})
