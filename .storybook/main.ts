import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: {
        // Config própria: o vite.config.ts da raiz carrega TanStack Start e Nitro,
        // que não fazem sentido (e atrapalham) dentro do Storybook.
        viteConfigPath: fileURLToPath(
          new URL('./vite.config.ts', import.meta.url),
        ),
      },
    },
  },
}

export default config
