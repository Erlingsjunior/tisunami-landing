import { CartaoDeVisita } from '@/components/CartaoDeVisita/CartaoDeVisita'
import { CenaDoCartao } from '@/components/CenaDoCartao/CenaDoCartao'
import { GeradorDeCartao } from '@/components/GeradorDeCartao/GeradorDeCartao'
import { useCartaoGerador } from '@/hooks/useCartaoGerador'
import type { CartaoGeradorTemplateProps } from './CartaoGeradorTemplate.types'

// Recebe os dados, monta a página e exporta para a rota. Só JSX.
// Com um cartão pronto, mostra o cartão; sem, mostra o gerador.
export function CartaoGeradorTemplate(dados: CartaoGeradorTemplateProps) {
  const tela = useCartaoGerador(dados)

  return (
    <CenaDoCartao
      titulo={tela.titulo}
      marca={tela.marca}
      atalho={tela.atalho}
      acao={tela.acao}
      aoCriarMar={tela.registrarOceano}
    >
      {tela.cartaoPronto ? (
        <CartaoDeVisita {...tela.cartaoPronto} aoVirar={tela.pulsarOMar} />
      ) : (
        <GeradorDeCartao {...tela.gerador} />
      )}
    </CenaDoCartao>
  )
}
