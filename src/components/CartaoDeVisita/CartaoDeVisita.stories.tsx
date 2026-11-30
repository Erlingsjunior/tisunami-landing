import type { Meta, StoryObj } from '@storybook/react-vite'
import { cartaoCeoConteudo } from '@/content/cartao'
import { CartaoDeVisita } from './CartaoDeVisita'

const meta = {
  title: 'Componentes/CartaoDeVisita',
  component: CartaoDeVisita,
  args: cartaoCeoConteudo.cartao,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof CartaoDeVisita>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
