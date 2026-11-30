import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Contato } from './Contato'

const meta = {
  title: 'Componentes/Contato',
  component: Contato,
  args: homeConteudo.contato,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Contato>

export default meta
type Story = StoryObj<typeof meta>

/** No Storybook o envio não tem servidor: enviar mostra o estado de falha. */
export const Padrao: Story = {}
