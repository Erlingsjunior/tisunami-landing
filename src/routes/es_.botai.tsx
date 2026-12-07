import { createFileRoute } from '@tanstack/react-router'
import { botaiConteudoEs, botaiSeoEs } from '@/content/botai.es'
import { cabecaDaPagina } from '@/lib/seo'
import { BotaiTemplate } from '@/templates/BotaiTemplate/BotaiTemplate'

// A mesma página do BotAí, em espanhol: a rota só entrega o conteúdo traduzido.
// O "_" depois de "es" deixa a página fora da home /es (não fica aninhada nela).
export const Route = createFileRoute('/es_/botai')({
  component: Pagina,
  head: () => cabecaDaPagina('es', 'botai', botaiSeoEs),
})

function Pagina() {
  return <BotaiTemplate {...botaiConteudoEs} />
}
