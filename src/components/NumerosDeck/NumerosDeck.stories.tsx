import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { NumerosDeck } from './NumerosDeck'

const meta = {
  title: 'Componentes/NumerosDeck',
  component: NumerosDeck,
  args: homeConteudo.numeros,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof NumerosDeck>

export default meta
type Story = StoryObj<typeof meta>

/** Gira sozinho. Arraste, clique no cartão ou use os botões. */
export const Padrao: Story = {}
