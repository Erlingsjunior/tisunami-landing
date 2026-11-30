import { createFileRoute } from '@tanstack/react-router'
import { painelConteudo } from '@/content/painel'
import { PainelTemplate } from '@/templates/PainelTemplate/PainelTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
// O painel é da direção: fica fora dos buscadores.
export const Route = createFileRoute('/painel')({
  head: () => ({
    meta: [
      { title: painelConteudo.seo.titulo },
      { name: 'description', content: painelConteudo.seo.descricao },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: Pagina,
})

function Pagina() {
  return <PainelTemplate {...painelConteudo} />
}
