import { createFileRoute } from '@tanstack/react-router'
import { homeConteudoEn } from '@/content/home.en'
import { cabecaDaHome } from '@/lib/seo'
import { HomeTemplate } from '@/templates/HomeTemplate/HomeTemplate'

// A mesma home, em outro idioma: a rota só entrega o conteúdo traduzido.
export const Route = createFileRoute('/en')({
  head: () =>
    cabecaDaHome(
      homeConteudoEn.idioma,
      homeConteudoEn.seo,
      homeConteudoEn.faq.itens,
    ),
  component: Home,
})

function Home() {
  return <HomeTemplate {...homeConteudoEn} />
}
