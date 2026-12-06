import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  especialistaConteudo,
  especialistaConteudoEn,
  especialistaConteudoEs,
} from '@/content/especialista'
import { ProdutoAbertura } from './ProdutoAbertura'

const meta = {
  title: 'Componentes/ProdutoAbertura',
  component: ProdutoAbertura,
  args: especialistaConteudo.abertura,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProdutoAbertura>

export default meta
type Story = StoryObj<typeof meta>

export const Portugues: Story = {}
export const Ingles: Story = { args: especialistaConteudoEn.abertura }
export const Espanhol: Story = { args: especialistaConteudoEs.abertura }
