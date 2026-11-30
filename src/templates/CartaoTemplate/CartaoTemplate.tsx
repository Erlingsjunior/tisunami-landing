import { CartaoDeVisita } from '@/components/CartaoDeVisita/CartaoDeVisita'
import { CenaDoCartao } from '@/components/CenaDoCartao/CenaDoCartao'
import { useCartao } from '@/hooks/useCartao'
import type { CartaoTemplateProps } from './CartaoTemplate.types'

// Recebe os dados, monta a página e exporta para a rota. Só JSX.
// Serve ao cartão do diretor e ao cartão de cada pessoa do time.
export function CartaoTemplate(dados: CartaoTemplateProps) {
  const tela = useCartao(dados)

  return (
    <CenaDoCartao
      titulo={tela.titulo}
      marca={tela.marca}
      atalho={tela.atalho}
      aoCriarMar={tela.registrarOceano}
    >
      <CartaoDeVisita {...tela.cartao} aoVirar={tela.pulsarOMar} />
    </CenaDoCartao>
  )
}
