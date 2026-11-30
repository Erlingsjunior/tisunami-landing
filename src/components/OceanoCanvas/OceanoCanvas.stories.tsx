import type { Meta, StoryObj } from '@storybook/react-vite'
import { OceanoCanvas } from './OceanoCanvas'

const meta = {
  title: 'Componentes/OceanoCanvas',
  component: OceanoCanvas,
  args: { progresso: 0 },
  argTypes: {
    progresso: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
  },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="relative h-dvh">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OceanoCanvas>

export default meta
type Story = StoryObj<typeof meta>

export const MarCalmo: Story = {}
export const OndaNoHorizonte: Story = { args: { progresso: 0.62 } }
export const OndaGigante: Story = { args: { progresso: 0.85 } }
