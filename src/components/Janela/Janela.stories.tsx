import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Janela } from './Janela'

const meta = {
  title: 'Componentes/Janela',
  component: Janela,
  args: { ...homeConteudo.janelaIaFirst, aberta: true, aoFechar: () => {} },
} satisfies Meta<typeof Janela>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
