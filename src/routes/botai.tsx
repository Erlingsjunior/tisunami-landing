import { createFileRoute } from '@tanstack/react-router'
import { botaiConteudo, botaiSeo } from '@/content/botai'
import { cabecaDaPagina } from '@/lib/seo'
import { BotaiTemplate } from '@/templates/BotaiTemplate/BotaiTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
export const Route = createFileRoute('/botai')({
  component: Pagina,
  head: () => cabecaDaPagina('pt', 'botai', botaiSeo),
})

function Pagina() {
  return <BotaiTemplate {...botaiConteudo} />
}
