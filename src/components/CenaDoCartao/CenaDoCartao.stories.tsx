import type { Meta, StoryObj } from '@storybook/react-vite'
import { paginaDoCartao } from '@/content/cartao'
import { CenaDoCartao } from './CenaDoCartao'

const meta = {
  title: 'Componentes/CenaDoCartao',
  component: CenaDoCartao,
  args: {
    ...paginaDoCartao,
    titulo: 'Cartão de visita',
    children: 'O cartão ou o gerador entra aqui.',
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CenaDoCartao>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}

export const ComAcao: Story = {
  args: { acao: { rotulo: 'Gerar outro cartão', aoClicar: () => {} } },
}
