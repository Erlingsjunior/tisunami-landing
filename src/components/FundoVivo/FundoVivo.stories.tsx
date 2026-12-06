import type { Meta, StoryObj } from '@storybook/react-vite'
import { FundoVivo } from './FundoVivo'

const meta = {
  title: 'Componentes/FundoVivo',
  component: FundoVivo,
  args: {},
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FundoVivo>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
