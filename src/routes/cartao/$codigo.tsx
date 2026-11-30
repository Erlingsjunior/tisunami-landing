import { createFileRoute, redirect } from '@tanstack/react-router'
import { abrirCartaoDaEquipe } from '@/services/cartaoDaEquipe'
import { CartaoTemplate } from '@/templates/CartaoTemplate/CartaoTemplate'
import { montarPaginaDoCartao } from '@/utils/cartaoDaEquipe'

// O cartão de uma pessoa do time: é o que abre para quem aponta a câmera no
// QR code. O código do endereço é assinado pelo servidor; se não conferir, a
// visita segue para a home.
export const Route = createFileRoute('/cartao/$codigo')({
  loader: async ({ params }) => {
    const dados = await abrirCartaoDaEquipe({ data: { codigo: params.codigo } })
    if (!dados) throw redirect({ to: '/' })
    return { ...dados, codigo: params.codigo }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const { seo } = montarPaginaDoCartao(loaderData)
    return {
      meta: [
        { title: seo.titulo },
        { name: 'description', content: seo.descricao },
        { name: 'robots', content: 'noindex' },
      ],
    }
  },
  component: Pagina,
})

function Pagina() {
  return <CartaoTemplate {...montarPaginaDoCartao(Route.useLoaderData())} />
}
