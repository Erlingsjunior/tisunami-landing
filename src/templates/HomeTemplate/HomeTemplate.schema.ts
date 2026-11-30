import { z } from 'zod'
import { cabecalhoDataSchema } from '@/components/Cabecalho/Cabecalho.schema'
import { contatoDataSchema } from '@/components/Contato/Contato.schema'
import { heroDataSchema } from '@/components/Hero/Hero.schema'
import { iaFirstDataSchema } from '@/components/IaFirst/IaFirst.schema'
import { janelaDataSchema } from '@/components/Janela/Janela.schema'
import { numerosDeckDataSchema } from '@/components/NumerosDeck/NumerosDeck.schema'
import { projetosDataSchema } from '@/components/Projetos/Projetos.schema'
import { servicosDataSchema } from '@/components/Servicos/Servicos.schema'

/** Contrato dos dados que a tela Home recebe da rota. */
export const homeTemplateDataSchema = z.object({
  cabecalho: cabecalhoDataSchema,
  hero: heroDataSchema,
  numeros: numerosDeckDataSchema,
  servicos: servicosDataSchema,
  iaFirst: iaFirstDataSchema,
  contato: contatoDataSchema,
  projetos: projetosDataSchema,
  janelaIaFirst: janelaDataSchema,
})
