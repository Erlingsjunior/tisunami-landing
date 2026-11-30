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

/** Em tela larga, passe o mouse: a metade cresce e empurra a outra. */
export const Padrao: Story = {}
