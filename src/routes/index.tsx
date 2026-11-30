import { createFileRoute } from '@tanstack/react-router'
import { homeConteudo } from '@/content/home'
import { HomeTemplate } from '@/templates/HomeTemplate/HomeTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
export const Route = createFileRoute('/')({ component: Pagina })

function Pagina() {
  return <HomeTemplate {...homeConteudo} />
}
