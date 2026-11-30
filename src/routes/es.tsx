import { createFileRoute } from '@tanstack/react-router'
import { homeConteudoEs } from '@/content/home.es'
import { cabecaDaHome } from '@/lib/seo'
import { HomeTemplate } from '@/templates/HomeTemplate/HomeTemplate'

// A mesma home, em outro idioma: a rota só entrega o conteúdo traduzido.
export const Route = createFileRoute('/es')({
  head: () =>
    cabecaDaHome(
      homeConteudoEs.idioma,
      homeConteudoEs.seo,
      homeConteudoEs.faq.itens,
    ),
  component: Home,
})

function Home() {
  return <HomeTemplate {...homeConteudoEs} />
}
