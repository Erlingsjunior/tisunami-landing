import { createFileRoute } from '@tanstack/react-router'
import { botaiConteudoEn, botaiSeoEn } from '@/content/botai.en'
import { cabecaDaPagina } from '@/lib/seo'
import { BotaiTemplate } from '@/templates/BotaiTemplate/BotaiTemplate'

// A mesma página do BotAí, em inglês: a rota só entrega o conteúdo traduzido.
// O "_" depois de "en" deixa a página fora da home /en (não fica aninhada nela).
export const Route = createFileRoute('/en_/botai')({
  component: Pagina,
  head: () => cabecaDaPagina('en', 'botai', botaiSeoEn),
})

function Pagina() {
  return <BotaiTemplate {...botaiConteudoEn} />
}
