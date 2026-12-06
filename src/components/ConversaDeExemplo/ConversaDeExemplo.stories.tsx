import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  especialistaConteudo,
  especialistaConteudoEn,
  especialistaConteudoEs,
} from '@/content/especialista'
import { ConversaDeExemplo } from './ConversaDeExemplo'

const meta = {
  title: 'Componentes/ConversaDeExemplo',
  component: ConversaDeExemplo,
  args: especialistaConteudo.conversa,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ConversaDeExemplo>

export default meta
type Story = StoryObj<typeof meta>

export const Portugues: Story = {}
export const Ingles: Story = { args: especialistaConteudoEn.conversa }
export const Espanhol: Story = { args: especialistaConteudoEs.conversa }
