import type { Meta, StoryObj } from '@storybook/react-vite'
import { BotaoDeAgua } from './BotaoDeAgua'

const meta = {
  title: 'Componentes/BotaoDeAgua',
  component: BotaoDeAgua,
  args: { rotulo: 'Perguntar ao Especialista', href: '#teste' },
  decorators: [
    (Story) => (
      <div className="bg-abismo p-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BotaoDeAgua>

export default meta
type Story = StoryObj<typeof meta>

export const Cheio: Story = {}
export const Vidro: Story = {
  args: { variante: 'vidro', rotulo: 'Como funciona' },
}
export const Externo: Story = {
  args: {
    rotulo: 'Falar com a Acronsoft',
    href: 'https://acronsoft.com.br',
    externo: true,
  },
}
