import { createFileRoute } from '@tanstack/react-router'
import { maiaConteudo } from '@/content/maia'
import { MaiaTemplate } from '@/templates/MaiaTemplate/MaiaTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
// Área do time (com e-mail e senha): fica fora dos buscadores.
export const Route = createFileRoute('/maia')({
  head: () => ({
    meta: [
      { title: maiaConteudo.seo.titulo },
      { name: 'description', content: maiaConteudo.seo.descricao },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: Pagina,
})

function Pagina() {
  return <MaiaTemplate {...maiaConteudo} />
}
