import {
  type CartaoDoTime,
  cartaoDoTimeSchema,
} from '@/services/cartaoDaEquipe'

const CHAVE = 'tisunami:cartao'

/** O cartão que a pessoa abriu neste navegador, se houver. */
export function lerCartaoSalvo(): CartaoDoTime | null {
  try {
    const texto = window.localStorage.getItem(CHAVE)
    const lido = cartaoDoTimeSchema.safeParse(texto ? JSON.parse(texto) : null)
    return lido.success ? lido.data : null
  } catch {
    // Navegador sem armazenamento (modo privado, por exemplo): segue sem cartão salvo.
    return null
  }
}

/** Guarda o cartão neste navegador: na próxima visita a /cartao ele já aparece. */
export function salvarCartao(cartao: CartaoDoTime) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(cartao))
  } catch {
    // Sem armazenamento, o cartão vale só enquanto a página estiver aberta.
  }
}
