import type { Meta, StoryObj } from '@storybook/react-vite'
import { cartaoCeoConteudo } from '@/content/cartao'
import { CartaoTemplate } from './CartaoTemplate'

const meta = {
  title: 'Templates/Cartao',
  component: CartaoTemplate,
  args: cartaoCeoConteudo,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CartaoTemplate>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
