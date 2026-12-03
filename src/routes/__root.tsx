import { TanStackDevtools } from '@tanstack/react-devtools'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
// Chat antigo, com janela própria do site: guardado, trocado pelo chat do motor.
// import { ChatFlutuante } from '@/components/ChatFlutuante/ChatFlutuante'
// import { chatConteudo } from '@/content/chat'
import { ChatDoMotor } from '@/components/ChatDoMotor/ChatDoMotor'
import { useIdiomaDaPagina } from '@/hooks/useIdiomaDaPagina'
import { Provedores } from '@/lib/provedores'
import { dadosDaEmpresa } from '@/lib/seo'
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
        name: 'theme-color',
        content: '#020812',
      },
      // Quem é a empresa, em dados estruturados. Título, descrição e idiomas
      // de cada página ficam na própria rota.
      { 'script:ld+json': dadosDaEmpresa },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      // A marca na aba do navegador: o T.I dentro da onda.
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/icone-96.png', type: 'image/png', sizes: '96x96' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/manifest.webmanifest' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const idioma = useIdiomaDaPagina()
  return (
    <html lang={idioma}>
      <head>
        <HeadContent />
      </head>
      <body>
        <Provedores>
          {children}
          {/* <ChatFlutuante {...chatConteudo} /> */}
          <ChatDoMotor />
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
