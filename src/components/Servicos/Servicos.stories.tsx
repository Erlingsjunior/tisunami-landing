import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Servicos } from './Servicos'

const meta = {
  title: 'Componentes/Servicos',
  component: Servicos,
  args: homeConteudo.servicos,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Servicos>

export default meta
type Story = StoryObj<typeof meta>

/** Em tela larga, role a página: o scroll vertical vira corrente horizontal. */
export const Padrao: Story = {}
