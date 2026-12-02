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

/** Passe o mouse sobre as fatias: a ativa salta, a borda ondula e ondas saem do centro. */
export const Padrao: Story = {}
