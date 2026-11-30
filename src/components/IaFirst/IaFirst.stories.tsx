import type { Meta, StoryObj } from '@storybook/react-vite'
import { homeConteudo } from '@/content/home'
import { IaFirst } from './IaFirst'

const meta = {
  title: 'Componentes/IaFirst',
  component: IaFirst,
  args: homeConteudo.iaFirst,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof IaFirst>

export default meta
type Story = StoryObj<typeof meta>

/** Role a página: a corrente enche o trilho e acende cada estação. */
export const Padrao: Story = {}
