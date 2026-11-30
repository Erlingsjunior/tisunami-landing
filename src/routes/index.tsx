import { createFileRoute } from '@tanstack/react-router'
import { homeConteudo } from '@/content/home'
import { cabecaDaHome } from '@/lib/seo'
import { HomeTemplate } from '@/templates/HomeTemplate/HomeTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
export const Route = createFileRoute('/')({
  head: () =>
    cabecaDaHome(homeConteudo.idioma, homeConteudo.seo, homeConteudo.faq.itens),
  component: Home,
})

function Home() {
  return <HomeTemplate {...homeConteudo} />
}
