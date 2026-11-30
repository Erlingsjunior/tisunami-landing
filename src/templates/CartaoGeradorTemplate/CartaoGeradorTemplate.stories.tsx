import type { Meta, StoryObj } from '@storybook/react-vite'
import { cartaoGeradorConteudo } from '@/content/cartaoGerador'
import { CartaoGeradorTemplate } from './CartaoGeradorTemplate'

const meta = {
  title: 'Templates/CartaoGerador',
  component: CartaoGeradorTemplate,
  args: cartaoGeradorConteudo,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CartaoGeradorTemplate>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
