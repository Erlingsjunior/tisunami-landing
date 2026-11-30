import { cartaoGeradorTemplateDataSchema } from '@/templates/CartaoGeradorTemplate/CartaoGeradorTemplate.schema'
import { paginaDoCartao } from './cartao'
import {
  cargosDaEquipe,
  cartaoDaEquipeConteudo,
  timesDaEquipe,
} from './cartaoDaEquipe'

/** Conteúdo da tela do gerador, em /cartao. O parse valida no build. */
export const cartaoGeradorConteudo = cartaoGeradorTemplateDataSchema.parse({
  seo: cartaoDaEquipeConteudo.seo,
  titulo: cartaoDaEquipeConteudo.titulo,
  ...paginaDoCartao,
  gerarOutro: cartaoDaEquipeConteudo.gerarOutro,
  gerador: {
    ...cartaoDaEquipeConteudo.gerador,
    cargos: [...cargosDaEquipe],
    times: [...timesDaEquipe],
  },
})
