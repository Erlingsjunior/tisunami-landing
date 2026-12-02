import { createFileRoute } from '@tanstack/react-router'
import { botaiConteudo } from '@/content/botai'
import { BotaiTemplate } from '@/templates/BotaiTemplate/BotaiTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
export const Route = createFileRoute('/botai')({
  component: Pagina,
  head: () => ({
    meta: [
      {
        title: 'BotAí — Assistente virtual de WhatsApp em minutos · T.I.Sunami',
      },
      {
        name: 'description',
        content:
          'Converse com o Dave e crie, em poucos minutos, um assistente de WhatsApp que atende, tira dúvidas, informa preços e agenda. 7 dias grátis. Um produto T.I.Sunami.',
      },
    ],
  }),
})

function Pagina() {
  return <BotaiTemplate {...botaiConteudo} />
}
