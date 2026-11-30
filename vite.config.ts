import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

const config = defineConfig(({ command, isPreview }) => ({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    // Nitro so no build/preview: no `vite dev` o worker dele trava o SSR
    // (bug conhecido do nitro 3 beta: nitrojs/nitro#4638)
    (command === 'build' || isPreview) &&
      nitro({
        // Na Vercel, quem chega na raiz com o navegador em ingles ou espanhol
        // vai para /en ou /es. ?idioma=pt (o link PT do seletor) fica na raiz,
        // e o site guarda essa escolha num cookie e limpa o endereço.
        // Buscadores nao mandam Accept-Language: continuam vendo o portugues.
        vercel: {
          config: {
            version: 3,
            routes: ['en', 'es'].map((idioma) => ({
              src: '^/$',
              has: [
                {
                  type: 'header',
                  key: 'accept-language',
                  value: `^${idioma}.*`,
                },
              ],
              missing: [
                { type: 'query', key: 'idioma' },
                { type: 'cookie', key: 'idioma' },
              ],
              status: 307,
              headers: { Location: `/${idioma}` },
            })),
          },
        },
      }),
    tailwindcss(),
    tanstackStart({
      // Landing estatica: gera o HTML no build (SEO e preview de link)
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
      // Paginas que nao tem link saindo da home entram aqui para o build gerar
      pages: [{ path: '/cartaoceo' }, { path: '/cartao' }, { path: '/painel' }],
    }),
    viteReact(),
    // React Compiler: memoizacao automatica dos componentes
    babel({ presets: [reactCompilerPreset()] }),
  ],
}))

export default config
