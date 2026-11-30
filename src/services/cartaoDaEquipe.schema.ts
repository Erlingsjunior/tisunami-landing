import { z } from 'zod'
import { cargosDaEquipe, timesDaEquipe } from '@/content/cartaoDaEquipe'
import { normalizarTelefone } from '@/utils/telefone'

const ids = <Item extends { id: string }>(lista: readonly Item[]) =>
  lista.map((item) => item.id) as [Item['id'], ...Item['id'][]]

/**
 * O que a pessoa preenche para gerar o cartão. O mesmo schema vale no
 * navegador e no servidor. As mensagens são códigos: o texto de cada erro
 * mora no conteúdo.
 */
export const cartaoDaEquipeSchema = z.object({
  nome: z
    .string()
    .trim()
    .regex(/\S{2,}\s+\S{2,}/, 'nomeCurto')
    .max(48, 'nomeLongo'),
  telefone: z
    .string()
    .transform(normalizarTelefone)
    .pipe(z.string().regex(/^\d{12,13}$/, 'telefoneInvalido')),
  cargo: z.enum(ids(cargosDaEquipe), 'cargoInvalido'),
  time: z.enum(ids(timesDaEquipe), 'timeInvalido'),
})

export type CartaoDaEquipe = z.infer<typeof cartaoDaEquipeSchema>
export type CartaoDaEquipeCampo = keyof CartaoDaEquipe

/** Um cartão gerado: os dados e o código assinado que vai no link dele. */
export type CartaoGerado = CartaoDaEquipe & { codigo: string }
