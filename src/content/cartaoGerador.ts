import { TAMANHO_DO_CODIGO } from '@/services/cartaoDaEquipe'
import { cartaoGeradorTemplateDataSchema } from '@/templates/CartaoGeradorTemplate/CartaoGeradorTemplate.schema'
import { paginaDoCartao } from './cartao'
import { cartaoDaEquipeConteudo } from './cartaoDaEquipe'

/** Conteúdo da tela /cartao. O parse valida no build. */
export const cartaoGeradorConteudo = cartaoGeradorTemplateDataSchema.parse({
  seo: cartaoDaEquipeConteudo.seo,
  titulo: cartaoDaEquipeConteudo.titulo,
  ...paginaDoCartao,
  gerarOutro: cartaoDaEquipeConteudo.gerarOutro,
  gerador: { ...cartaoDaEquipeConteudo.gerador, tamanho: TAMANHO_DO_CODIGO },
})
