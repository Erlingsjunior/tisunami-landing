import { TanStackDevtools } from '@tanstack/react-devtools'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'

import { ChatFlutuante } from '@/components/ChatFlutuante/ChatFlutuante'
import { chatConteudo } from '@/content/chat'
import { Provedores } from '@/lib/provedores'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'T.I.Sunami — Consultoria de T.I. IA first',
      },
      {
        name: 'description',
        content:
          'Um tsunami de T.I. para a sua empresa: ativos de IA, transformação digital, design system e soluções web e mobile, com um time pequeno e extremamente veloz.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        <Provedores>
          {children}
          <ChatFlutuante {...chatConteudo} />
        </Provedores>
        <TanStackDevtools
          config={{
            // o canto direito é do chat de atendimento
            position: 'bottom-left',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
