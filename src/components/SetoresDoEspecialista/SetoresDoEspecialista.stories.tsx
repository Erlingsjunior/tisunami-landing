import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  especialistaConteudo,
  especialistaConteudoEn,
  especialistaConteudoEs,
} from '@/content/especialista'
import { SetoresDoEspecialista } from './SetoresDoEspecialista'

const meta = {
  title: 'Componentes/SetoresDoEspecialista',
  component: SetoresDoEspecialista,
  args: especialistaConteudo.setores,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SetoresDoEspecialista>

export default meta
type Story = StoryObj<typeof meta>

export const Portugues: Story = {}
export const Ingles: Story = { args: especialistaConteudoEn.setores }
export const Espanhol: Story = { args: especialistaConteudoEs.setores }
