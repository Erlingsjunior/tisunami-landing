import { z } from 'zod'
import {
  type CartaoGerado,
  cartaoDaEquipeSchema,
} from '@/services/cartaoDaEquipe.schema'

const CHAVE = 'tisunami:cartao'
const cartaoSalvoSchema = cartaoDaEquipeSchema.extend({ codigo: z.string() })

/** O cartão que a pessoa gerou neste navegador, se houver. */
export function lerCartaoSalvo(): CartaoGerado | null {
  try {
    const texto = window.localStorage.getItem(CHAVE)
    const lido = cartaoSalvoSchema.safeParse(texto ? JSON.parse(texto) : null)
    return lido.success ? lido.data : null
  } catch {
    // Navegador sem armazenamento (modo privado, por exemplo): segue sem cartão salvo.
    return null
  }
}

/** Guarda o cartão neste navegador: na próxima visita a /cartao ele já aparece. */
export function salvarCartao(cartao: CartaoGerado) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(cartao))
  } catch {
    // Sem armazenamento, o cartão vale só enquanto a página estiver aberta.
  }
}
