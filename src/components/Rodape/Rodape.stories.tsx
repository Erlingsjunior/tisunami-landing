import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Rodape } from './Rodape'

const meta = {
  title: 'Componentes/Rodape',
  component: Rodape,
  args: homeConteudo.rodape,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Rodape>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
