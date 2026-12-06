import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  especialistaConteudo,
  especialistaConteudoEn,
  especialistaConteudoEs,
} from '@/content/especialista'
import { ParceiroAcronsoft } from './ParceiroAcronsoft'

const meta = {
  title: 'Componentes/ParceiroAcronsoft',
  component: ParceiroAcronsoft,
  args: especialistaConteudo.acronsoft,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ParceiroAcronsoft>

export default meta
type Story = StoryObj<typeof meta>

export const Portugues: Story = {}
export const Ingles: Story = { args: especialistaConteudoEn.acronsoft }
export const Espanhol: Story = { args: especialistaConteudoEs.acronsoft }
