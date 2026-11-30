import { createFileRoute } from '@tanstack/react-router'
import { cartaoConteudo } from '@/content/cartao'
import { CartaoTemplate } from '@/templates/CartaoTemplate/CartaoTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
export const Route = createFileRoute('/cartao')({
  head: () => ({
    meta: [
      { title: cartaoConteudo.seo.titulo },
      { name: 'description', content: cartaoConteudo.seo.descricao },
    ],
  }),
  component: Pagina,
})

function Pagina() {
  return <CartaoTemplate {...cartaoConteudo} />
}
