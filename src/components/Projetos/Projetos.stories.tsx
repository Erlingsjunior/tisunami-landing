import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Projetos } from './Projetos'

const meta = {
  title: 'Componentes/Projetos',
  component: Projetos,
  args: homeConteudo.projetos,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Projetos>

export default meta
type Story = StoryObj<typeof meta>

/** Passe o mouse sobre um painel: ele abre, os vizinhos cedem espaço e a queda d'água acompanha a divisa. */
export const Padrao: Story = {}
