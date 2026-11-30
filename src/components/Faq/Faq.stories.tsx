import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { Faq } from './Faq'

const meta = {
  title: 'Componentes/Faq',
  component: Faq,
  args: homeConteudo.faq,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Faq>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
