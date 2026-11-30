import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Cabecalho } from './Cabecalho'

const meta = {
  title: 'Componentes/Cabecalho',
  component: Cabecalho,
  args: homeConteudo.cabecalho,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Cabecalho>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
