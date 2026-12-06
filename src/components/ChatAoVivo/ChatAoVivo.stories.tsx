import type { Meta, StoryObj } from '@storybook/react-vite'
import { especialistaConteudo } from '@/content/especialista'
import { ChatAoVivo } from './ChatAoVivo'

const meta = {
  title: 'Componentes/ChatAoVivo',
  component: ChatAoVivo,
  // Sem o motor do BotAí no ar: a janela mostra a frase gentil, nunca o erro cru.
  args: {
    ...especialistaConteudo.teste,
    endereco: 'about:blank',
    situacao: 'dormindo',
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ChatAoVivo>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
