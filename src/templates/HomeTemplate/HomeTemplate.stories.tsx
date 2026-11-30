import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { HomeTemplate } from './HomeTemplate'

const meta = {
  title: 'Templates/Home',
  component: HomeTemplate,
  args: homeConteudo,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof HomeTemplate>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
