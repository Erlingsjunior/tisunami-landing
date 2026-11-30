import type { Meta, StoryObj } from '@storybook/react-vite'
import { painelConteudo } from '@/content/painel'
import { PainelTemplate } from './PainelTemplate'

const meta = {
  title: 'Templates/Painel',
  component: PainelTemplate,
  args: painelConteudo,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PainelTemplate>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
