import { createFileRoute } from '@tanstack/react-router'
import { cartaoGeradorConteudo } from '@/content/cartaoGerador'
import { CartaoGeradorTemplate } from '@/templates/CartaoGeradorTemplate/CartaoGeradorTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
// O gerador é uma ferramenta do time: fica fora dos buscadores.
export const Route = createFileRoute('/cartao/')({
  head: () => ({
    meta: [
      { title: cartaoGeradorConteudo.seo.titulo },
      { name: 'description', content: cartaoGeradorConteudo.seo.descricao },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: Pagina,
})

function Pagina() {
  return <CartaoGeradorTemplate {...cartaoGeradorConteudo} />
}
