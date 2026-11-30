import type { Meta, StoryObj } from '@storybook/react-vite'
import { cartaoGeradorConteudo } from '@/content/cartaoGerador'
import { GeradorDeCartao } from './GeradorDeCartao'

const meta = {
  title: 'Componentes/GeradorDeCartao',
  component: GeradorDeCartao,
  args: {
    ...cartaoGeradorConteudo.gerador,
    fase: 'codigo',
    letras: ['', '', '', '', '', ''],
    codigoErrado: false,
    ocupado: false,
    temCartao: false,
    registrarCaixa: () => () => {},
    aoDigitar: () => () => {},
    aoTeclar: () => () => {},
    aoColar: () => {},
    aoVoltar: () => {},
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof GeradorDeCartao>

export default meta
type Story = StoryObj<typeof meta>

export const Vazio: Story = {}

export const Digitando: Story = {
  args: { letras: ['M', 'M', 'G', '', '', ''] },
}

export const CodigoErrado: Story = {
  args: { letras: ['X', 'X', 'X', 'X', '0', '0'], codigoErrado: true },
}

export const Buscando: Story = {
  args: { letras: ['M', 'M', 'G', 'V', '2', '6'], ocupado: true },
}
