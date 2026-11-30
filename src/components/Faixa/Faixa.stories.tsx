import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Faixa } from './Faixa'

const meta = {
  title: 'Componentes/Faixa',
  component: Faixa,
  args: homeConteudo.faixa,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Faixa>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
