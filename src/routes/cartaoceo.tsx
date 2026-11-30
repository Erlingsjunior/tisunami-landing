import { createFileRoute } from '@tanstack/react-router'
import { cartaoCeoConteudo } from '@/content/cartao'
import { SITE } from '@/content/idiomas'
import { CartaoTemplate } from '@/templates/CartaoTemplate/CartaoTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
// O cartão do diretor é fixo no código, em src/content/cartao.ts.
export const Route = createFileRoute('/cartaoceo')({
  head: () => ({
    meta: [
      { title: cartaoCeoConteudo.seo.titulo },
      { name: 'description', content: cartaoCeoConteudo.seo.descricao },
    ],
    links: [{ rel: 'canonical', href: `${SITE}/cartaoceo` }],
  }),
  component: Pagina,
})

function Pagina() {
  return <CartaoTemplate {...cartaoCeoConteudo} />
}
