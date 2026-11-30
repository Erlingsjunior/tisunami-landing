import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Hero } from './Hero'

const meta = {
  title: 'Componentes/Hero',
  component: Hero,
  args: homeConteudo.hero,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Hero>

export default meta
type Story = StoryObj<typeof meta>

/** Role a página: o scroll comanda a onda. */
export const Padrao: Story = {}
