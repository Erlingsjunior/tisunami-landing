import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { CartaoNumero } from './CartaoNumero'

const meta = {
  title: 'Componentes/CartaoNumero',
  component: CartaoNumero,
  args: { ...homeConteudo.numeros.itens[1], posicao: '2 / 5' },
  decorators: [
    (Story) => (
      <div className="aspect-[4/5] w-[min(86vw,47.5rem)] sm:aspect-[16/10]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CartaoNumero>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
