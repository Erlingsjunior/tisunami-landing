import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  vitrineDeNegociosConteudo,
  vitrineDeNegociosConteudoEn,
  vitrineDeNegociosConteudoEs,
} from '@/content/vitrineDeNegocios'
import { VitrineDeNegocios } from './VitrineDeNegocios'

const meta = {
  title: 'Componentes/VitrineDeNegocios',
  component: VitrineDeNegocios,
  args: vitrineDeNegociosConteudo,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof VitrineDeNegocios>

export default meta
type Story = StoryObj<typeof meta>

/** A conversa acontece sozinha e passa de negócio em negócio. Mouse em cima pausa. */
export const Padrao: Story = {}
export const Ingles: Story = { args: vitrineDeNegociosConteudoEn }
export const Espanhol: Story = { args: vitrineDeNegociosConteudoEs }
